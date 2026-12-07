import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Etiqueta } from './ui';
import { colores, fuentes, radio } from '../theme';
import { aISO, formatearFecha } from '../utils/plazo';

// Campo de fecha: abre el calendario de Android. El valor se guarda como AAAA-MM-DD.
export default function CampoFecha({ label, valor, onChange }) {
  const abrir = () => {
    let inicial = new Date();
    if (valor) {
      const [a, m, d] = valor.split('-').map(Number);
      inicial = new Date(a, m - 1, d);
    }
    DateTimePickerAndroid.open({
      value: inicial,
      mode: 'date',
      onChange: (evento, fecha) => {
        if (evento.type === 'set' && fecha) onChange(aISO(fecha));
      }
    });
  };

  return (
    <View style={estilos.campo}>
      <Etiqueta>{label}</Etiqueta>
      <Pressable onPress={abrir} style={estilos.input}>
        <Text style={[estilos.texto, !valor && { color: '#9a8672' }]}>
          {valor ? formatearFecha(valor) : 'Elegir fecha'}
        </Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  campo: { marginBottom: 16 },
  input: {
    backgroundColor: colores.campo,
    borderWidth: 1.5,
    borderColor: colores.beige,
    borderRadius: radio,
    paddingHorizontal: 14,
    paddingVertical: 13
  },
  texto: { fontFamily: fuentes.cuerpo, fontSize: 16, color: colores.negro }
});
