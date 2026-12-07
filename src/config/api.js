import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

// Reemplazá con la URL real de tu deploy en Vercel
export const API_BASE_URL = 'https://tu-proyecto.vercel.app';

// Ajustá estas rutas si en tu carpeta routes/ tienen otro prefijo
export const ENDPOINTS = {
  COMODATO: '/api/comodato',
  DESALOJO: '/api/desalojo',
  CONTRATOS: '/api/contratos',
};

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo PDF.'));
    reader.onloadend = () => {
      const base64Data = reader.result.split(',')[1];
      resolve(base64Data);
    };
    reader.readAsDataURL(blob);
  });
}

export async function descargarYCompartirPdf(endpoint, payload, nombreArchivo) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/pdf',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let mensaje = `Error del servidor (${response.status})`;
    try {
      const data = await response.json();
      mensaje = data.error || data.message || mensaje;
    } catch {
      const text = await response.text();
      if (text) mensaje = text;
    }
    throw new Error(mensaje);
  }

  const blob = await response.blob();
  const base64 = await blobToBase64(blob);
  const fileUri = `${FileSystem.cacheDirectory}${nombreArchivo}`;

  await FileSystem.writeAsStringAsync(fileUri, base64, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const puedeCompartir = await Sharing.isAvailableAsync();
  if (!puedeCompartir) {
    throw new Error('El dispositivo no soporta abrir o compartir archivos PDF.');
  }

  await Sharing.shareAsync(fileUri, {
    mimeType: 'application/pdf',
    dialogTitle: 'Guardar o compartir contrato PDF',
  });

  return fileUri;
}

export async function obtenerContratos(adminKey) {
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.CONTRATOS}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey,
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('UNAUTHORIZED');
  }

  if (!response.ok) {
    throw new Error(`Error al consultar contratos (${response.status})`);
  }

  return response.json();
}