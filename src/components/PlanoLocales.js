import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const PLANTAS = [
  {
    piso: '1',
    titulo: 'Planta 1',
    tipo: 'comercial',
    locales: [
      { label: 'Local 8', value: 'Local 8', variante: 'normal' },
      { label: 'Local 2', value: 'Local 2', variante: 'doble' },
      { label: 'Local 9', value: 'Local 9', variante: 'normal' },
      { label: 'Local 4', value: 'Local 4', variante: 'esquina' },
    ],
  },
  {
    piso: '2',
    titulo: 'Planta 2',
    tipo: 'residencial',
    locales: [
      { label: 'Local 1', value: 'Local 1', variante: 'normal' },
      { label: 'Local 2', value: 'Local 2', variante: 'normal' },
      { label: 'Local 3', value: 'Local 3', variante: 'normal' },
      { label: 'Local 4', value: 'Local 4', variante: 'normal' },
      { label: 'Local 5', value: 'Local 5', variante: 'normal', clausurado: true },
    ],
  },
  {
    piso: '3',
    titulo: 'Planta 3',
    tipo: 'residencial',
    locales: [
      { label: 'Local 1', value: 'Local 1', variante: 'normal', clausurado: true },
      { label: 'Local 2', value: 'Local 2', variante: 'normal', clausurado: true },
      { label: 'Local 3', value: 'Local 3', variante: 'normal', clausurado: true },
      { label: 'Local 4', value: 'Local 4', variante: 'normal', clausurado: true },
      { label: 'Local 5', value: 'Local 5', variante: 'normal', clausurado: true },
    ],
  },
];

export default function PlanoLocales({ localSeleccionado, onSelect, mostrarError }) {
  const [pisoActivo, setPisoActivo] = useState('1');
  const plantaActual = PLANTAS.find((p) => p.piso === pisoActivo);

  return (
    <View className="mb-6">
      <Text className="font-titulo text-lg text-marron uppercase tracking-wider pb-2 mb-3 border-b border-terracota/35">
        Elegir Local
      </Text>

      <Text className="font-cuerpo text-sm text-marron mb-3">
        Elegí la planta y tocá una unidad del plano para seleccionarla:
      </Text>

      {/* Tabs de plantas */}
      <View className="flex-row gap-1.5 w-full">
        {PLANTAS.map((planta) => {
          const activa = planta.piso === pisoActivo;
          return (
            <TouchableOpacity
              key={planta.piso}
              onPress={() => setPisoActivo(planta.piso)}
              className={`flex-1 py-2.5 px-1 items-center rounded-t-lg border-2 border-b-0 ${
                activa
                  ? 'bg-bordo border-bordo'
                  : 'bg-tab-inactiva border-beige'
              }`}
            >
              <Text
                className={`font-ui-semibold text-[11px] uppercase tracking-wider ${
                  activa ? 'text-blanco' : 'text-marron'
                }`}
              >
                {planta.titulo}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Cinta horizontal del plano (aspect 700/180) */}
      <View className="flex-row w-full aspect-[700/180] min-h-[86px] shadow">
        {plantaActual.locales.map((item, idx) => {
          const seleccionado =
            !item.clausurado &&
            localSeleccionado?.local === item.value &&
            localSeleccionado?.piso === plantaActual.piso;

          const esDoble = item.variante === 'doble';
          const esEsquina = item.variante === 'esquina';

          return (
            <TouchableOpacity
              key={`${plantaActual.piso}-${item.value}-${idx}`}
              disabled={item.clausurado}
              onPress={() =>
                onSelect({
                  local: item.value,
                  piso: plantaActual.piso,
                  tipo: plantaActual.tipo,
                })
              }
              className={[
                'relative items-center justify-center p-1 border-2',
                esDoble ? 'flex-[2]' : 'flex-1',
                idx > 0 ? '-ml-[2px]' : '',
                esEsquina ? 'rounded-br-[34px]' : '',
                item.clausurado
                  ? 'bg-clausurado border-beige'
                  : seleccionado
                  ? 'bg-terracota border-bordo z-10'
                  : 'bg-crema border-beige',
              ].join(' ')}
            >
              {/* Línea punteada central de Local 2 */}
              {esDoble && (
                <View
                  pointerEvents="none"
                  className={`absolute top-0 bottom-0 left-1/2 border-l-2 border-dashed ${
                    seleccionado ? 'border-blanco/80' : 'border-beige'
                  }`}
                />
              )}

              {/* Etiqueta que tapa la línea punteada detrás del texto */}
              <View
                className={`px-1 py-0.5 rounded-sm items-center ${
                  item.clausurado
                    ? 'bg-clausurado'
                    : seleccionado
                    ? 'bg-terracota'
                    : 'bg-crema'
                }`}
              >
                <Text
                  className={`font-ui-semibold text-[11px] uppercase text-center ${
                    item.clausurado
                      ? 'text-negro/50'
                      : seleccionado
                      ? 'text-blanco'
                      : 'text-negro'
                  }`}
                >
                  {item.label}
                </Text>
                {item.clausurado && (
                  <Text className="font-ui-medium text-[8px] uppercase text-negro/50 mt-0.5 text-center">
                    Clausurado
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text className="font-cuerpo text-sm text-marron mt-3">
        Seleccionado:{' '}
        <Text className="font-ui-semibold text-negro">
          {localSeleccionado?.local
            ? `${localSeleccionado.local} (Planta ${localSeleccionado.piso})`
            : 'Ninguno'}
        </Text>
      </Text>

      {mostrarError && (
        <Text className="font-ui-semibold text-xs text-bordo mt-1.5">
          Por favor, seleccioná una unidad del plano antes de continuar.
        </Text>
      )}
    </View>
  );
}