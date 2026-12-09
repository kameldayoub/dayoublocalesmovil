import React, { useState } from 'react';
import { Text } from 'react-native';
import Pantalla from '../components/Pantalla';
import Plano from '../components/Plano';
import CamposPersona, { PERSONA_VACIA, datosPersona, validarPersona } from '../components/CamposPersona';
import CampoFecha from '../components/CampoFecha';
import ResultadoPdf from '../components/ResultadoPdf';
import { Boton, Mensaje, Seccion, Tarjeta } from '../components/ui';
import { useAuth } from '../auth';
import { generarPdf } from '../api';
import { guardarPdf } from '../pdf';
import { colores, fuentes } from '../theme';

export default function DesalojoScreen() {
  const { clave, salir } = useAuth();
  const [local, setLocal] = useState('');
  const [fechaDesocupacion, setFechaDesocupacion] = useState('');
  const [persona, setPersona] = useState(PERSONA_VACIA);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState(null);

  async function generar() {
    setError('');
    setResultado(null);

    if (!local) return setError('Seleccioná un local o departamento del plano antes de continuar.');
    const faltante = validarPersona(persona);
    if (faltante) return setError(faltante);

    setCargando(true);
    try {
      const datos = { local, ...datosPersona(persona), ...(fechaDesocupacion ? { fecha_desocupacion: fechaDesocupacion } : {}) };
      const { bytes, nombreArchivo, guardado } = await generarPdf('/api/desalojo/generar', datos, clave);
      const archivo = await guardarPdf(bytes, nombreArchivo);
      setResultado({ archivo, nombreArchivo, guardado });
    } catch (e) {
      if (e.message === 'Clave incorrecta.') salir();
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <Pantalla titulo="Crear Un Nuevo Contrato de Desalojo">
      <Tarjeta>
        <Seccion>Elegir Local o Departamento</Seccion>
        <Text style={{ fontFamily: fuentes.cuerpo, color: colores.marron, marginBottom: 12 }}>
          Elegí la planta y tocá una unidad del plano para seleccionarla:
        </Text>
        <Plano valor={local} onChange={(id) => setLocal(id)} />
        <Text style={{ fontFamily: fuentes.cuerpo, color: colores.negro, marginTop: 12, marginBottom: 8 }}>
          Seleccionado: <Text style={{ fontFamily: fuentes.ui }}>{local || 'Ninguno'}</Text>
        </Text>

        <CamposPersona datos={persona} setDatos={setPersona} />

        <Seccion>Fecha límite de desocupación (opcional)</Seccion>
        <CampoFecha label="Debe desocupar antes del:" valor={fechaDesocupacion} onChange={setFechaDesocupacion} />

        <Boton texto="Generar Desalojo" onPress={generar} cargando={cargando} />
        <Mensaje>{error}</Mensaje>
        <ResultadoPdf resultado={resultado} />
      </Tarjeta>
    </Pantalla>
  );
}
