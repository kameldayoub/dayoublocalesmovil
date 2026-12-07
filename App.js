import './global.css';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  BackHandler,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Cinzel_600SemiBold,
  Cinzel_700Bold,
} from '@expo-google-fonts/cinzel';
import {
  Lora_400Regular,
  Lora_400Regular_Italic,
  Lora_500Medium,
} from '@expo-google-fonts/lora';
import {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';

import ContratosScreen from './src/screens/ContratosScreen';
import ComodatoScreen from './src/screens/ComodatoScreen';
import DesalojoScreen from './src/screens/DesalojoScreen';

const USAR_IMAGEN_LOGO = true;

const TABS = [
  {
    id: 'contratos',
    label: 'Contratos',
    icon: 'document-text-outline',
    iconActive: 'document-text',
  },
  {
    id: 'comodato',
    label: 'Nuevo\nComodato',
    icon: 'create-outline',
    iconActive: 'create',
  },
  {
    id: 'desalojo',
    label: 'Nuevo\nDesalojo',
    icon: 'exit-outline',
    iconActive: 'exit',
  },
];

function MainApp() {
  const insets = useSafeAreaInsets();
  const [pantalla, setPantalla] = useState('contratos');
  const [claveSesion, setClaveSesion] = useState('');

  const [fontsLoaded] = useFonts({
    Cinzel_600SemiBold,
    Cinzel_700Bold,
    Lora_400Regular,
    Lora_400Regular_Italic,
    Lora_500Medium,
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (pantalla !== 'contratos') {
        setPantalla('contratos');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [pantalla]);

  if (!fontsLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-beige">
        <ActivityIndicator size="large" color="#7a303c" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-beige">
      <StatusBar barStyle="light-content" backgroundColor="#8a4939" />

      {/* 1. HEADER SUPERIOR CON BORDES INFERIORES CURVOS */}
      <View
        className="bg-terracota border-b-[3px] border-x border-bordo rounded-b-3xl shadow-md"
        style={{ paddingTop: insets.top }}
      >
        <View className="h-24 items-center justify-center px-4">
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setPantalla('contratos')}
          >
            {USAR_IMAGEN_LOGO ? (
              <Image
                source={require('./assets/DayoubLogoTexto.png')}
                className="h-16 w-60"
                resizeMode="contain"
              />
            ) : (
              <Text className="font-titulo-bold text-3xl tracking-[6px] text-blanco uppercase">
                DAYOUB
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* 2. CONTENIDO PRINCIPAL */}
      <View className="flex-1">
        {pantalla === 'contratos' && (
          <ContratosScreen
            claveSesion={claveSesion}
            setClaveSesion={setClaveSesion}
          />
        )}
        {pantalla === 'comodato' && <ComodatoScreen />}
        {pantalla === 'desalojo' && <DesalojoScreen />}
      </View>

      {/* ALTERNATIVA: NAV BAR FLOTANTE CON 4 BORDES CURVOS */}
      <View
        className="px-4 pt-2 bg-beige"
        style={{ paddingBottom: Math.max(insets.bottom, 12) }}
      >
        <View className="h-24 flex-row bg-blanco border-2 border-bordo rounded-3xl overflow-hidden shadow-lg">
          {TABS.map((tab, idx) => {
            const activa = pantalla === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                activeOpacity={0.85}
                onPress={() => setPantalla(tab.id)}
                className={[
                  'flex-1 h-full px-2 items-center justify-center gap-1.5',
                  idx < TABS.length - 1 ? 'border-r border-marron/25' : '',
                  activa ? 'bg-bordo' : 'bg-blanco',
                ].join(' ')}
              >
                <Ionicons
                  name={activa ? tab.iconActive : tab.icon}
                  size={24}
                  color={activa ? '#ffffff' : '#7a303c'}
                />
                <Text
                  className={`font-ui-semibold text-xs uppercase tracking-wider text-center leading-4 ${activa ? 'text-blanco' : 'text-negro'
                    }`}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}