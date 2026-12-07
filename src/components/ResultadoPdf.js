import React, { useState } from 'react';
import { View } from 'react-native';
import { Boton, Mensaje } from './ui';
import { abrirPdf, compartirPdf } from '../pdf';

// Se muestra después de generar el PDF
export default function ResultadoPdf({ resultado }) {
  const [error, setError] = useState('');
  if (!resultado) return null;

  const ejecutar = (accion) => async () => {
    setError('');
    try {
      await accion(resultado.archivo);
    } catch (e) {
      setError('No se pudo abrir el archivo.');
    }
  };

  return (
    <View>
      <Mensaje tipo="ok">PDF generado: {resultado.nombreArchivo}</Mensaje>
      {!resultado.guardado && (
        <Mensaje>No se pudo guardar en la base de datos. Avisá para revisarlo.</Mensaje>
      )}
      <Boton texto="Abrir PDF" onPress={ejecutar(abrirPdf)} style={{ marginTop: 14 }} />
      <Boton texto="Compartir" onPress={ejecutar(compartirPdf)} secundario style={{ marginTop: 10 }} />
      <Mensaje>{error}</Mensaje>
    </View>
  );
}
