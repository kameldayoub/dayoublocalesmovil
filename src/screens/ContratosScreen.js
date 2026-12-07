import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Linking,
} from 'react-native';
import PlanoLocales from '../components/PlanoLocales';
import { API_URL } from '../config';
import { formatearIsoADdmmaaaa } from '../utils/fechas';

function nombreCompleto(c) {
  return `${c.apellido} ${c.nombre}`.toUpperCase();
}

function TarjetaContrato({ titulo, filas, urlPdf }) {
  return (
    <View className="w-full p-5 bg-crema border-[1.5px] border-beige rounded-lg mb-4">
      <Text className="font-titulo text-base text-marron uppercase tracking-wider mb-3">
        {titulo}
      </Text>

      <View className="mb-4">
        {filas.map(([etiqueta, valor]) => (
          <View key={etiqueta} className="mb-2">
            <Text className="font-ui-semibold text-xs uppercase tracking-wider text-marron">
              {etiqueta}
            </Text>
            <Text className="font-cuerpo text-base text-negro">
              {valor || '-'}
            </Text>
          </View>
        ))}
      </View>

      {urlPdf ? (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => Linking.openURL(urlPdf)}
          className="self-start bg-bordo rounded-lg px-6 py-3"
        >
          <Text className="font-ui-semibold text-xs uppercase tracking-widest text-blanco">
            Ver PDF
          </Text>
        </TouchableOpacity>
      ) : (
        <Text className="font-cuerpo-italic text-sm text-marron">
          No se pudo generar el link del PDF.
        </Text>
      )}
    </View>
  );
}

export default function ContratosScreen({ claveSesion, setClaveSesion }) {
  const [inputClave, setInputClave] = useState('');
  const [errorAcceso, setErrorAcceso] = useState('');
  const [verificando, setVerificando] = useState(false);

  const [seleccion, setSeleccion] = useState(null);
  const [consultando, setConsultando] = useState(false);
  const [errorConsulta, setErrorConsulta] = useState('');
  const [resultado, setResultado] = useState(null);

  async function pedir(path, claveAUsar) {
    const respuesta = await fetch(`${API_URL}${path}`, {
      headers: { 'x-admin-key': claveAUsar },
    });
    const data = await respuesta.json().catch(() => ({}));
    if (respuesta.status === 401) {
      setClaveSesion('');
      setResultado(null);
      setSeleccion(null);
      setErrorAcceso('Clave incorrecta.');
      throw new Error('Clave incorrecta.');
    }
    if (!respuesta.ok) {
      throw new Error(data.error || 'No se pudo consultar.');
    }
    return data;
  }

  async function ingresar() {
    const claveLimpia = inputClave.trim();
    if (!claveLimpia) return;

    setVerificando(true);
    setErrorAcceso('');
    try {
      await pedir('/api/contratos/verificar', claveLimpia);
      setClaveSesion(claveLimpia);
      setInputClave('');
    } catch (error) {
      if (error.message !== 'Clave incorrecta.') {
        setErrorAcceso(error.message);
      }
    } finally {
      setVerificando(false);
    }
  }

  async function consultarLocal(item) {
    setSeleccion(item);
    setConsultando(true);
    setErrorConsulta('');
    setResultado(null);
    try {
      const data = await pedir(
        `/api/contratos/local/${encodeURIComponent(item.local)}`,
        claveSesion
      );
      setResultado(data);
    } catch (error) {
      if (error.message !== 'Clave incorrecta.') {
        setErrorConsulta(error.message);
      }
    } finally {
      setConsultando(false);
    }
  }

  return (
    <ScrollView
  className="flex-1 bg-beige"
  contentContainerStyle={{ padding: 16, paddingBottom: 32, gap: 16 }}
>
  {/* Título de sección */}
  <View className="items-center pt-1">
    <Text className="font-titulo-bold text-xl text-bordo uppercase tracking-[3px]">
      Contratos por Local
    </Text>
    <View className="h-[2px] w-16 bg-terracota mt-1.5 rounded-full" />
  </View>

  {/* Tarjeta de Clave de acceso */}
  <View className="bg-blanco rounded-xl border border-marron/25 p-4 shadow-sm">
    <Text className="font-ui-semibold text-xs text-marron uppercase tracking-wider mb-2">
      Clave de acceso
    </Text>
    <TextInput
      value={claveSesion}
      onChangeText={setClaveSesion}
      placeholder="Ingresá la clave..."
      secureTextEntry
      className="bg-beige/60 border border-marron/30 rounded-lg px-3.5 py-3 font-ui text-negro"
    />
  </View>

  {/* Bloque del Plano Horizontal con marco bordó */}
  <View className="bg-blanco rounded-xl border-2 border-bordo overflow-hidden shadow-sm">
    <View className="bg-bordo px-4 py-2">
      <Text className="font-ui-semibold text-xs text-blanco uppercase tracking-wider">
        Seleccioná un local en el plano
      </Text>
    </View>
    <View className="p-2.5">
      {/* Tu componente <PlanoLocales ... /> actual */}
    </View>
  </View>

  {/* Tarjeta de detalle del local seleccionado y descarga de PDF */}
  <View className="bg-blanco rounded-xl border border-marron/25 p-4 shadow-sm gap-3">
    {/* Acá va tu estado del local seleccionado + botón de descarga con:
        className="bg-terracota rounded-lg py-3.5 items-center active:opacity-85" */}
  </View>
</ScrollView>
  );
}