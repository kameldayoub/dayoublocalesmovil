import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores } from '../theme';

export default function Header() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[estilos.cabecera, { paddingTop: insets.top + 8 }]}>
      <Image source={require('../../assets/DayoubLogoTexto.png')} style={estilos.logo} resizeMode="contain" />
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecera: {
    backgroundColor: colores.oscuro,
    borderBottomWidth: 1,
    borderBottomColor: colores.beige,
    alignItems: 'center',
    paddingBottom: 12,
    shadowColor: colores.negro,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6
  },
  logo: { height: 58, width: 210 }
});
