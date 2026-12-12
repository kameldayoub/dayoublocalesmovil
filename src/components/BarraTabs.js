import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores, fuentes } from '../theme';

const DURACION_MS = 140;

export const TABS = [
  { id: 'locales', texto: 'LOCALES' },
  { id: 'comodato', texto: 'Nuevo Comodato' },
  { id: 'desalojo', texto: 'Nuevo Desalojo' }
];

export default function BarraTabs({ actual, onCambiar }) {
  const insets = useSafeAreaInsets();
  const [anchoFila, setAnchoFila] = useState(0);
  const indice = Math.max(0, TABS.findIndex((t) => t.id === actual));
  const posX = useRef(new Animated.Value(0)).current;

  const anchoTab = anchoFila > 0 ? anchoFila / TABS.length : 0;

  useEffect(() => {
    if (!anchoTab) return;
    Animated.timing(posX, {
      toValue: indice * anchoTab,
      duration: DURACION_MS,
      useNativeDriver: true
    }).start();
  }, [indice, anchoTab]);

  const compensarX = Animated.multiply(posX, -1);

  return (
    <View style={[estilos.barra, { paddingBottom: insets.bottom + 8 }]}>
      <View
        style={estilos.fila}
        onLayout={(e) => setAnchoFila(e.nativeEvent.layout.width)}
      >
        {TABS.map((tab) => (
          <Pressable
            key={tab.id}
            onPress={() => onCambiar(tab.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab.id === actual }}
            style={estilos.tab}
          >
            <Text style={estilos.texto}>{tab.texto}</Text>
          </Pressable>
        ))}

        {anchoTab > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              estilos.mascaraBordo,
              {
                width: anchoTab,
                transform: [{ translateX: posX }]
              }
            ]}
          >
            <Animated.View
              style={[
                estilos.filaClaros,
                {
                  width: anchoFila,
                  transform: [{ translateX: compensarX }]
                }
              ]}
            >
              {TABS.map((tab) => (
                <View key={tab.id} style={estilos.tabFantasma}>
                  <Text style={[estilos.texto, { color: colores.claro }]}>
                    {tab.texto}
                  </Text>
                </View>
              ))}
            </Animated.View>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    paddingTop: 8,
    paddingHorizontal: 4,
    backgroundColor: colores.oscuro,
    borderTopWidth: 1,
    borderTopColor: colores.beige
  },
  fila: {
    flex: 1,
    flexDirection: 'row',
    position: 'relative'
  },
  tab: {
    flex: 1,
    minHeight: 64,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: 16
  },
  tabActiva: { backgroundColor: colores.bordo },
  mascaraBordo: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6C9A5',
    backgroundColor: colores.bordo,
    overflow: 'hidden'
  },
  filaClaros: {
    flexDirection: 'row',
    height: '100%'
  },
  tabFantasma: {
    flex: 1,
    minHeight: 64,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10
  },
  texto: {
    fontFamily: fuentes.titulo,
    fontSize: 14,
    lineHeight: 19,
    textAlign: 'center',
    color: colores.claro
  }
});