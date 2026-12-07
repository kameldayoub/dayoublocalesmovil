import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

export default function HomeScreen({ onNavigate }) {
  return (
    <ScrollView
      className="flex-1 bg-beige"
      contentContainerClassName="flex-grow justify-center px-5 py-10"
    >
      <Text className="font-titulo text-3xl text-negro text-center uppercase tracking-widest mb-2">
        Bienvenido a Dayoub Locales
      </Text>

      <Text className="font-cuerpo text-base text-marron text-center">
        ¿Desea crear un PDF de alguno de estos documentos?
      </Text>

      {/* Línea decorativa bordó (::after de .main-description) */}
      <View className="w-16 h-0.5 bg-bordo self-center my-5" />

      <View className="gap-4 mt-2">
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onNavigate('comodato')}
          className="bg-blanco border border-marron/25 border-t-4 border-t-bordo rounded-lg py-8 px-6 items-center justify-center shadow-md"
        >
          <Text className="font-ui-semibold text-sm uppercase tracking-widest text-negro text-center">
            Crear Comodato de un local
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onNavigate('desalojo')}
          className="bg-blanco border border-marron/25 border-t-4 border-t-bordo rounded-lg py-8 px-6 items-center justify-center shadow-md"
        >
          <Text className="font-ui-semibold text-sm uppercase tracking-widest text-negro text-center">
            Crear Desalojo de un local
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onNavigate('contratos')}
          className="bg-bordo border border-beige rounded-lg py-5 px-6 items-center justify-center shadow-md mt-2"
        >
          <Text className="font-ui-semibold text-sm uppercase tracking-widest text-blanco text-center">
            Ver Contratos Activos
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}