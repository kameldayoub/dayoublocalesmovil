import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const nombreUnico = (nombre) => `${Date.now()}_${nombre}`;

export async function guardarPdf(bytes, nombre) {
  const archivo = new File(Paths.cache, nombreUnico(nombre));
  await archivo.write(bytes);
  return archivo;
}

export async function descargarPdf(url, nombre) {
  return File.downloadFileAsync(url, new File(Paths.cache, nombreUnico(nombre)));
}

export async function compartirPdf(archivo) {
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(archivo.uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Compartir contrato',
      UTI: 'com.adobe.pdf'
    });
  }
}

// Intenta abrirlo con un visor de PDF; si no hay, ofrece compartirlo
export async function abrirPdf(archivo) {
  try {
    if (await archivo.canPreview()) {
      await archivo.preview({ title: 'Contrato' });
      return;
    }
  } catch (e) {}
  await compartirPdf(archivo);
}
