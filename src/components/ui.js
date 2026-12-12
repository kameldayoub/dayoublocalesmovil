import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colores, fuentes, radio, sombra } from '../theme';

export function Titulo({ children }) {
  return (
    <View style={estilos.tituloCaja}>
      <Text style={estilos.titulo}>{children}</Text>
      <View style={estilos.tituloLinea} />
    </View>
  );
}

export function Tarjeta({ children, style }) {
  return <View style={[estilos.tarjeta, style]}>{children}</View>;
}

export function Seccion({ children }) {
  return <Text style={estilos.seccion}>{children}</Text>;
}

export function Etiqueta({ children }) {
  return <Text style={estilos.etiqueta}>{children}</Text>;
}

export function Mensaje({ tipo = 'error', children }) {
  if (!children) return null;
  return (
    <View style={[estilos.mensaje, tipo === 'ok' ? estilos.mensajeOk : estilos.mensajeError]}>
      <Text style={[estilos.mensajeTexto, { color: tipo === 'ok' ? '#2F6B3D' : colores.error }]}>{children}</Text>
    </View>
  );
}

export function Boton({ texto, onPress, cargando, deshabilitado, secundario, style }) {
  const [presionado, setPresionado] = useState(false);
  const inactivo = cargando || deshabilitado;

  // El color de fondo va en la View de afuera (estilo fijo, sin funciones) para que siempre se vea.
  const fondoPresionado = secundario ? '#ECDCC7' : colores.terracota;

  return (
    <View
      style={[
        estilos.boton,
        secundario && estilos.botonSecundario,
        presionado && !inactivo && { backgroundColor: fondoPresionado },
        inactivo && { opacity: 0.6 },
        style
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => setPresionado(true)}
        onPressOut={() => setPresionado(false)}
        disabled={inactivo}
        android_ripple={{ color: 'rgba(240,225,201,0.25)' }}
        style={estilos.botonToque}
      >
        {cargando ? (
          <ActivityIndicator color={secundario ? colores.bordo : colores.claro} />
        ) : (
          <Text style={[estilos.botonTexto, secundario && { color: colores.marron }]}>{texto}</Text>
        )}
      </Pressable>
    </View>
  );
}

export function Campo({ label, ...props }) {
  return (
    <View style={estilos.campo}>
      <Etiqueta>{label}</Etiqueta>
      <TextInput
        placeholderTextColor="#9a8672"
        {...props}
        style={[estilos.input, props.multiline && { minHeight: 120, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

// Dos opciones lado a lado (Hombre / Mujer, Sí / No, etc.)
export function Opciones({ leyenda, opciones, valor, onChange }) {
  return (
    <View style={estilos.campo}>
      <Etiqueta>{leyenda}</Etiqueta>
      <View style={estilos.opciones}>
        {opciones.map((op) => {
          const activa = valor === op.valor;
          return (
            <Pressable
              key={op.valor}
              onPress={() => onChange(op.valor)}
              style={[estilos.opcion, activa && estilos.opcionActiva]}
            >
              <Text style={[estilos.opcionTexto, activa && { color: colores.claro }]}>{op.texto}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tituloCaja: { alignItems: 'center', marginTop: 24, marginBottom: 20 },
  titulo: {
    fontFamily: fuentes.tituloFuerte,
    fontSize: 24,
    color: colores.negro,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1.4
  },
  tituloLinea: { width: 70, height: 2, backgroundColor: colores.bordo, marginTop: 14 },
  tarjeta: {
    backgroundColor: colores.superficie,
    borderRadius: 17,
    borderTopWidth: 3,
    borderTopColor: colores.bordo,
    borderWidth: 1,
    borderColor: 'rgba(73,46,39,0.25)',
    padding: 20,
    ...sombra
  },
  seccion: {
    fontFamily: fuentes.titulo,
    fontSize: 17,
    color: colores.marron,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    paddingBottom: 8,
    marginTop: 8,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(138,73,57,0.35)'
  },
  etiqueta: {
    fontFamily: fuentes.ui,
    fontSize: 12,
    color: colores.marron,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 7
  },
  campo: { marginBottom: 16 },
  input: {
    fontFamily: fuentes.cuerpo,
    fontSize: 16,
    color: colores.negro,
    backgroundColor: colores.campo,
    borderWidth: 1.5,
    borderColor: colores.beige,
    borderRadius: radio,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  boton: {
    backgroundColor: colores.bordo,
    borderWidth: 1,
    borderColor: '#E6C9A5',
    borderRadius: radio,
    marginTop: 4,
    ...sombra
  },
  botonToque: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radio
  },
  botonSecundario: { backgroundColor: colores.campo, borderWidth: 1.5, borderColor: colores.beige },
  botonTexto: {
    fontFamily: fuentes.ui,
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colores.claro
  },
  opciones: { flexDirection: 'row', gap: 12 },
  opcion: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    backgroundColor: colores.campo,
    borderWidth: 1.5,
    borderColor: colores.beige,
    borderRadius: radio
  },
  opcionActiva: { backgroundColor: colores.bordo, borderColor: colores.bordo },
  opcionTexto: {
    fontFamily: fuentes.ui,
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colores.negro
  },
  mensaje: { borderWidth: 1.5, borderRadius: radio, padding: 12, marginTop: 14 },
  mensajeOk: { backgroundColor: 'rgba(63,125,78,0.12)', borderColor: 'rgba(63,125,78,0.5)' },
  mensajeError: { backgroundColor: 'rgba(163,38,42,0.08)', borderColor: 'rgba(163,38,42,0.45)' },
  mensajeTexto: { fontFamily: fuentes.ui, fontSize: 13 }
});