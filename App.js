import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Cinzel_600SemiBold, Cinzel_700Bold } from '@expo-google-fonts/cinzel';
import { Lora_400Regular, Lora_400Regular_Italic } from '@expo-google-fonts/lora';
import { Montserrat_500Medium, Montserrat_600SemiBold } from '@expo-google-fonts/montserrat';

import { AuthProvider } from './src/auth';
import useActualizaciones from './src/useActualizaciones';
import RegistrarNotificaciones from './src/components/RegistrarNotificaciones';
import Header from './src/components/Header';
import BarraTabs from './src/components/BarraTabs';
import LocalesScreen from './src/screens/LocalesScreen';
import ComodatoScreen from './src/screens/ComodatoScreen';
import DesalojoScreen from './src/screens/DesalojoScreen';
import { colores } from './src/theme';

const PANTALLAS = {
  locales: LocalesScreen,
  comodato: ComodatoScreen,
  desalojo: DesalojoScreen
};

export default function App() {
  const [tab, setTab] = useState('locales');
  useActualizaciones();
  const [fuentesListas] = useFonts({
    Cinzel_600SemiBold,
    Cinzel_700Bold,
    Lora_400Regular,
    Lora_400Regular_Italic,
    Montserrat_500Medium,
    Montserrat_600SemiBold
  });

  if (!fuentesListas) {
    return (
      <View style={[estilos.raiz, { justifyContent: 'center', backgroundColor: colores.terracota }]}>
        <ActivityIndicator color={colores.claro} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RegistrarNotificaciones />
        <View style={estilos.raiz}>
          <StatusBar style="light" />
          <Header />
          <View style={{ flex: 1 }}>
            {/* Las tres pantallas quedan montadas para no perder lo que se escribió al cambiar de pestaña */}
            {Object.entries(PANTALLAS).map(([id, Pantalla]) => (
              <View key={id} style={{ flex: 1, display: id === tab ? 'flex' : 'none' }}>
                <Pantalla />
              </View>
            ))}
          </View>
          <BarraTabs actual={tab} onCambiar={setTab} />
        </View>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: colores.beige }
});
