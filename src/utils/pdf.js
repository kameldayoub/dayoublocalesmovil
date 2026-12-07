import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export async function guardarYCompartirPdf(respuesta, nombreFallback = 'Documento.pdf') {
  const disposicion = respuesta.headers.get('Content-Disposition') || '';
  const matchNombre = disposicion.match(/filename="(.+)"/);
  const nombreRaw = matchNombre ? matchNombre[1] : nombreFallback;
  const nombreArchivo = nombreRaw.replace(/[^\w.-]/g, '_');

  const blob = await respuesta.blob();
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const resultado = String(reader.result || '');
      resolve(resultado.split(',')[1] || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  let uri;
  if (FileSystem.File && FileSystem.Paths) {
    const archivo = new FileSystem.File(FileSystem.Paths.cache, nombreArchivo);
    archivo.write(base64, { encoding: 'base64' });
    uri = archivo.uri;
  } else {
    uri = `${FileSystem.cacheDirectory}${nombreArchivo}`;
    await FileSystem.writeAsStringAsync(uri, base64, {
      encoding: FileSystem.EncodingType?.Base64 || 'base64',
    });
  }

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle: nombreArchivo,
      UTI: 'com.adobe.pdf',
    });
  }
}