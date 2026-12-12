import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colores, fuentes } from '../theme';
import { PLANTAS } from '../data/locales';

const ASPECTO = 700 / 220;

// Línea punteada vertical en el medio del Local 2 (que son dos locales juntos)
function LineaPunteada() {
  return (
    <View pointerEvents="none" style={estilos.punteada}>
      {Array.from({ length: 2 }).map((_, i) => (
        <View key={i} style={estilos.punto} />
      ))}
    </View>
  );
}

// Estados fijos, iguales a los de la web
export const ESTADOS_FIJOS = {
  'Local 8': 'disponible',
  'Local 2': 'disponible',
  'Local 9': 'disponible',
  'Local 4': 'disponible',
  'Departamento 1': 'disponible',
  'Departamento 2': 'disponible',
  'Departamento 3': 'disponible',
  'Departamento 4': 'disponible'
};

// Color base muy suave + sombreado interno (en Android 9 o anterior solo se ve el color base)
const ASPECTO_ESTADO = {
  disponible: { backgroundColor: '#F3F0DA', boxShadow: 'inset 0 0 18px rgba(89,173,46,0.38)' },
  ocupado: { backgroundColor: '#F5E5DC', boxShadow: 'inset 0 0 18px rgba(122,48,60,0.38)' },
  mantenimiento: { backgroundColor: '#F8EFDF', boxShadow: 'inset 0 0 18px rgba(184,126,52,0.40)' }
};

function Rayas() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {Array.from({ length: 12 }).map((_, i) => (
        <View key={i} style={[estilos.raya, { left: i * 18 - 60 }]} />
      ))}
    </View>
  );
}

function BotonLocal({ local, estado, activo, radioEsquina, onPress }) {
  const cerrado = local.clausurado;
  const [presionado, setPresionado] = useState(false);
  return (
    <Pressable
      disabled={cerrado}
      onPress={onPress}
      onPressIn={() => setPresionado(true)}
      onPressOut={() => setPresionado(false)}
      accessibilityRole="radio"
      accessibilityState={{ selected: activo, disabled: cerrado }}
      style={[
        estilos.local,
        local.doble && { flex: 2 },
        local.esquina && { borderBottomRightRadius: radioEsquina },
        ASPECTO_ESTADO[estado],
        activo && estilos.localActivo
      ]}
    >
      {estado === 'mantenimiento' && !activo && <Rayas />}
      {local.doble && <LineaPunteada />}
      <Text style={[estilos.localTexto, activo && { color: colores.claro }]}>{local.etiqueta || local.id}</Text>
      {cerrado && <Text style={estilos.cerradoTexto}>Clausurado</Text>}
      {presionado && !activo && <View pointerEvents="none" style={estilos.filtro} />}
    </Pressable>
  );
}

function Leyenda() {
  return (
    <View style={estilos.leyenda}>
      {[['disponible', 'Disponible', '#59AD2E'], ['ocupado', 'Ocupado', '#963F49'], ['mantenimiento', 'En mantenimiento', '#C38A42']].map(([id, texto, color]) => (
        <View key={id} style={estilos.leyendaItem}>
          <View style={[estilos.muestra, { backgroundColor: color }]} />
          <Text style={estilos.leyendaTexto}>{texto}</Text>
        </View>
      ))}
    </View>
  );
}

// Plano con pestañas de plantas. onChange(local, planta)
export default function Plano({ valor, onChange, estados = ESTADOS_FIJOS }) {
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
              estado={local.clausurado ? 'mantenimiento' : estados[local.id]}
              activo={valor === local.id}
              radioEsquina={ancho * 0.1}
              onPress={() => onChange(local.id, planta)}
            />
          ))}
        </View>
      </View>
      <Leyenda />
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
    marginLeft: -2,
    overflow: 'hidden'
  },
  localActivo: {
    backgroundColor: '#6E2935',
    borderColor: '#662631',
    boxShadow: 'inset 0 0 0 3px #662631, inset 0 0 0 5px #E6C9A5',
    zIndex: 3
  },
  filtro: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(184,95,66,0.18)' },
  raya: { position: 'absolute', top: -60, width: 7, height: 260, backgroundColor: 'rgba(190,143,91,0.12)', transform: [{ rotate: '45deg' }] },
  leyenda: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 12 },
  leyendaItem: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, backgroundColor: colores.campo },
  muestra: { width: 11, height: 11, borderRadius: 6 },
  leyendaTexto: { fontFamily: fuentes.uiMedio, fontSize: 10, color: colores.marron },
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
    paddingVertical: 4,
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  punto: { width: 2, height: 6, backgroundColor: colores.beige }
});
