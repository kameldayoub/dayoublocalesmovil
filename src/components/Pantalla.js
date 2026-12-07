import React from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { Titulo } from './ui';
import AccesoCard from './AccesoCard';
import { useAuth } from '../auth';
import { colores } from '../theme';

// Pantalla con título. Si todavía no se ingresó la clave, muestra el acceso.
export default function Pantalla({ titulo, children }) {
  const { clave, listo } = useAuth();

  if (!listo) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator color={colores.bordo} size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 18, paddingBottom: 32 }}
      keyboardShouldPersistTaps="handled"
    >
      <Titulo>{clave ? titulo : 'Bienvenido a Dayoub Locales'}</Titulo>
      {clave ? children : <AccesoCard />}
    </ScrollView>
  );
}
