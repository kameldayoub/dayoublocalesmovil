import { fetch } from 'expo/fetch';
import { API_URL } from './config';

async function pedir(ruta, clave, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: { 'x-admin-key': clave || '', ...(opciones.headers || {}) }
  });
  return respuesta;
}

async function errorDe(respuesta, mensajePorDefecto) {
  let mensaje = mensajePorDefecto;
  try {
    const datos = await respuesta.json();
    if (datos && datos.error) mensaje = datos.error;
  } catch (e) {}
  return new Error(mensaje);
}

export async function verificarClave(clave) {
  const respuesta = await pedir('/api/contratos/verificar', clave);
  if (respuesta.status === 401) throw new Error('Clave incorrecta.');
  if (!respuesta.ok) throw await errorDe(respuesta, 'No se pudo verificar la clave.');
  return true;
}

export async function contratosPorLocal(local, clave) {
  const respuesta = await pedir(`/api/contratos/local/${encodeURIComponent(local)}`, clave);
  if (respuesta.status === 401) {
    const e = new Error('Clave incorrecta.');
    e.sinAcceso = true;
    throw e;
  }
  if (!respuesta.ok) throw await errorDe(respuesta, 'No se pudieron consultar los contratos.');
  return respuesta.json();
}

// Pide el PDF al servidor (el mismo botón genera el PDF y lo guarda en la base)
export async function generarPdf(ruta, datos, clave) {
  const respuesta = await pedir(ruta, clave, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  if (!respuesta.ok) throw await errorDe(respuesta, 'No se pudo generar el PDF.');

  const disposicion = respuesta.headers.get('Content-Disposition') || '';
  const coincide = disposicion.match(/filename="(.+)"/);
  return {
    bytes: new Uint8Array(await respuesta.arrayBuffer()),
    nombreArchivo: coincide ? coincide[1] : 'Contrato.pdf',
    guardado: respuesta.headers.get('X-Guardado') !== 'no'
  };
}
