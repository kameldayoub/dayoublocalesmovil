import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, fuentes } from '../theme';
import { PLANTAS } from '../data/locales';

const ASPECTO = 700 / 220;

// Línea punteada vertical en el medio del Local 2 (que son dos locales juntos)
function LineaPunteada() {
  return (
    <View pointerEvents="none" style={estilos.punteada}>
      {Array.from({ length: 9 }).map((_, i) => (
        <View key={i} style={estilos.punto} />
      ))}
    </View>
  );
}

function BotonLocal({ local, activo, radioEsquina, onPress }) {
  const cerrado = local.clausurado;
  return (
    <Pressable
      disabled={cerrado}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: activo, disabled: cerrado }}
      style={[
        estilos.local,
        local.doble && { flex: 2 },
        local.esquina && { borderBottomRightRadius: radioEsquina },
        activo && estilos.localActivo,
        cerrado && estilos.localCerrado
      ]}
    >
      {local.doble && !cerrado && <LineaPunteada />}
      <Text
        style={[
          estilos.localTexto,
          local.doble && !cerrado && {
            backgroundColor: activo ? colores.terracota : colores.campo,
            paddingHorizontal: 6,
            paddingVertical: 2,
            borderRadius: 3,
            overflow: 'hidden'
          },
          activo && { color: colores.claro },
          cerrado && { color: 'rgba(48,38,34,0.5)' }
        ]}
      >
        {local.etiqueta || local.id}
      </Text>
      {cerrado && <Text style={estilos.cerradoTexto}>Clausurado</Text>}
    </Pressable>
  );
}

// Plano con pestañas de plantas. onChange(local, planta)
export default function Plano({ valor, onChange }) {
  const [piso, setPiso] = useState(1);
  const [ancho, setAncho] = useState(300);
  const planta = PLANTAS.find((p) => p.piso === piso);

  return (
    <View>
      <View style={estilos.pestanas}>
        {PLANTAS.map((p) => {
          const activa = p.piso === piso;
          return (
            <Pressable key={p.piso} onPress={() => setPiso(p.piso)} style={[estilos.pestana, activa && estilos.pestanaActiva]}>
              <Text style={[estilos.pestanaTexto, activa && { color: colores.claro }]}>{p.nombre}</Text>
            </Pressable>
          );
        })}
      </View>

      <View
        style={estilos.plano}
        onLayout={(e) => setAncho(e.nativeEvent.layout.width)}
      >
        <View style={[estilos.fila, { height: ancho / ASPECTO }]}>
          {planta.locales.map((local, i) => (
            <BotonLocal
              key={local.id}
              local={local}
              activo={valor === local.id}
              radioEsquina={ancho * 0.1}
              onPress={() => onChange(local.id, planta)}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  pestanas: { flexDirection: 'row', gap: 6 },
  pestana: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 11,
    backgroundColor: '#ECDCC7',
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: colores.beige,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  },
  pestanaActiva: { backgroundColor: colores.bordo, borderColor: colores.bordo },
  pestanaTexto: {
    fontFamily: fuentes.ui,
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colores.marron
  },
  plano: {
    shadowColor: colores.negro,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 3
  },
  fila: { flexDirection: 'row' },
  local: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
    backgroundColor: colores.campo,
    borderWidth: 2,
    borderColor: colores.beige,
    marginLeft: -2
  },
  localActivo: { backgroundColor: colores.terracota, borderColor: colores.bordo, zIndex: 3 },
  localCerrado: { backgroundColor: '#E6D6BD' },
  localTexto: {
    fontFamily: fuentes.ui,
    fontSize: 11,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: colores.negro
  },
  cerradoTexto: { fontFamily: fuentes.uiMedio, fontSize: 8, color: 'rgba(48,38,34,0.55)', marginTop: 2 },
  punteada: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    marginLeft: -1,
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  punto: { width: 2, height: 6, backgroundColor: colores.beige }
});
