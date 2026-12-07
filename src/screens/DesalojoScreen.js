import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import PlanoLocales from '../components/PlanoLocales';
import { API_URL } from '../config';
import { guardarYCompartirPdf } from '../utils/pdf';

const GENEROS = ['Hombre', 'Mujer'];

const INPUT_CLASS =
  'w-full font-cuerpo text-base text-negro bg-crema border-[1.5px] border-beige rounded-lg px-4 py-3 mb-4';
const LABEL_CLASS =
  'font-ui-semibold text-xs uppercase tracking-wider text-marron mb-1.5';
const H2_CLASS =
  'font-titulo text-lg text-marron uppercase tracking-wider pb-2 mb-4 mt-4 border-b border-terracota/35';

export default function DesalojoScreen() {
  const [seleccion, setSeleccion] = useState(null);
  const [errorLocal, setErrorLocal] = useState(false);

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [cuit, setCuit] = useState('');
  const [calleComodatario, setCalleComodatario] = useState('');
  const [numeroComodatario, setNumeroComodatario] = useState('');
  const [ciudadComodatario, setCiudadComodatario] = useState('');
  const [genero, setGenero] = useState('');

  const [calleInmueble, setCalleInmueble] = useState('');
  const [numeroInmueble, setNumeroInmueble] = useState('');
  const [cargando, setCargando] = useState(false);

  async function generarPdf() {
    if (!seleccion?.local) {
      setErrorLocal(true);
      Alert.alert('Falta el local', 'Seleccioná una unidad del plano.');
      return;
    }

    if (
      !nombre.trim() ||
      !apellido.trim() ||
      !cuit.trim() ||
      !calleComodatario.trim() ||
      !numeroComodatario.trim() ||
      !ciudadComodatario.trim() ||
      !genero ||
      !calleInmueble.trim() ||
      !numeroInmueble.trim()
    ) {
      Alert.alert('Datos incompletos', 'Completá todos los campos obligatorios.');
      return;
    }

    const datosDesalojo = {
      local: seleccion.local,
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      cuit: cuit.trim(),
      calle_comodatario: calleComodatario.trim(),
      numero_comodatario: numeroComodatario.trim(),
      ciudad_comodatario: ciudadComodatario.trim(),
      genero,
      calle_inmueble: calleInmueble.trim(),
      numero_inmueble: numeroInmueble.trim(),
    };

    setCargando(true);
    try {
      const respuesta = await fetch(`${API_URL}/api/desalojo/generar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosDesalojo),
      });

      if (!respuesta.ok) {
        const errorData = await respuesta.json().catch(() => ({}));
        throw new Error(errorData.error || 'No se pudo generar el PDF de desocupación.');
      }

      if (respuesta.headers.get('X-Guardado') === 'no') {
        Alert.alert(
          'Aviso',
          'El PDF se generó, pero no se pudo guardar en la base de datos. Avisá para revisarlo.'
        );
      }

      await guardarYCompartirPdf(respuesta, 'Comodato_Desocupacion.pdf');
    } catch (error) {
      Alert.alert('Error', error.message || 'Ocurrió un error al generar el PDF.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <ScrollView
      className="flex-1 bg-beige"
      contentContainerClassName="px-4 pt-7 pb-12"
      keyboardShouldPersistTaps="handled"
    >
      <View className="items-center mb-7">
        <Text className="font-titulo text-2xl text-negro text-center uppercase tracking-wider">
          Comodato de Desocupación
        </Text>
        <View className="w-[70px] h-0.5 bg-bordo my-3.5" />
        <Text className="font-cuerpo-italic text-sm text-marron text-center leading-6 px-3">
          Las fechas de entrega y firma quedarán en blanco para completar a mano.
        </Text>
      </View>

      <View className="bg-blanco border border-marron/25 border-t-4 border-t-bordo rounded-lg px-5 py-6 shadow-lg">
        <PlanoLocales
          localSeleccionado={seleccion}
          mostrarError={errorLocal}
          onSelect={(item) => {
            setSeleccion(item);
            setErrorLocal(false);
          }}
        />

        <Text className={H2_CLASS}>Datos del Comodatario</Text>

        <Text className={LABEL_CLASS}>Nombre:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: María de los Ángeles"
          placeholderTextColor="#492e2780"
          value={nombre}
          onChangeText={setNombre}
        />

        <Text className={LABEL_CLASS}>Apellido:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: Camacho"
          placeholderTextColor="#492e2780"
          value={apellido}
          onChangeText={setApellido}
        />

        <Text className={LABEL_CLASS}>CUIT:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: 27-32986616-0"
          placeholderTextColor="#492e2780"
          keyboardType="numbers-and-punctuation"
          value={cuit}
          onChangeText={setCuit}
        />

        <Text className={LABEL_CLASS}>Ciudad / Provincia:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: Neuquén"
          placeholderTextColor="#492e2780"
          value={ciudadComodatario}
          onChangeText={setCiudadComodatario}
        />

        <Text className={LABEL_CLASS}>Calle del domicilio:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: Figueroa"
          placeholderTextColor="#492e2780"
          value={calleComodatario}
          onChangeText={setCalleComodatario}
        />

        <Text className={LABEL_CLASS}>Número del domicilio:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: 2062"
          placeholderTextColor="#492e2780"
          keyboardType="number-pad"
          value={numeroComodatario}
          onChangeText={setNumeroComodatario}
        />

        <Text className={LABEL_CLASS}>Género:</Text>
        <View className="flex-row gap-3 mb-5">
          {GENEROS.map((g) => {
            const activo = genero === g;
            return (
              <TouchableOpacity
                key={g}
                onPress={() => setGenero(g)}
                className={`flex-1 py-3.5 rounded-lg border-[1.5px] items-center ${
                  activo
                    ? 'bg-bordo border-bordo'
                    : 'bg-crema border-beige'
                }`}
              >
                <Text
                  className={`font-ui-semibold text-sm uppercase tracking-wider ${
                    activo ? 'text-blanco' : 'text-negro'
                  }`}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text className={H2_CLASS}>Datos del Inmueble</Text>

        <Text className={LABEL_CLASS}>Calle del local:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: Figueroa"
          placeholderTextColor="#492e2780"
          value={calleInmueble}
          onChangeText={setCalleInmueble}
        />

        <Text className={LABEL_CLASS}>Número del local:</Text>
        <TextInput
          className={INPUT_CLASS}
          placeholder="Ej: 2006"
          placeholderTextColor="#492e2780"
          keyboardType="number-pad"
          value={numeroInmueble}
          onChangeText={setNumeroInmueble}
        />

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={cargando}
          onPress={generarPdf}
          className={`w-full bg-bordo py-4 rounded-lg items-center shadow-md mt-2 ${
            cargando ? 'opacity-70' : ''
          }`}
        >
          {cargando ? (
            <ActivityIndicator color="#f0e1c9" />
          ) : (
            <Text className="font-ui-semibold text-sm uppercase tracking-widest text-blanco">
              Generar Comodato
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}