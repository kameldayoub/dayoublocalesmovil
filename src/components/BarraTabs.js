import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores, fuentes } from '../theme';

export const TABS = [
  { id: 'locales', texto: 'LOCALES' },
  { id: 'comodato', texto: 'Nuevo Comodato' },
  { id: 'desalojo', texto: 'Nuevo Desalojo' }
];

export default function BarraTabs({ actual, onCambiar }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[estilos.barra, { paddingBottom: insets.bottom + 8 }]}>
      {TABS.map((tab) => {
        const activa = tab.id === actual;
        return (
          <Pressable
            key={tab.id}
            onPress={() => onCambiar(tab.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: activa }}
            style={[estilos.tab, activa && estilos.tabActiva]}
          >
            <Text style={[estilos.texto, activa && { color: colores.claro }]}>{tab.texto}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    gap: 4,
    paddingTop: 8,
    paddingHorizontal: 4,
    backgroundColor: colores.terracota,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24
  },
  tab: {
    flex: 1,
    minHeight: 58,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: colores.claro
  },
  tabActiva: { backgroundColor: colores.bordo },
  texto: { fontFamily: fuentes.uiMedio, fontSize: 14, lineHeight: 19, color: colores.negro }
});
