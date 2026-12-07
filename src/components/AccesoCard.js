import React, { useState } from 'react';
import { Tarjeta, Campo, Boton, Mensaje } from './ui';
import { useAuth } from '../auth';
import { verificarClave } from '../api';

export default function AccesoCard() {
  const { guardar } = useAuth();
  const [texto, setTexto] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function ingresar() {
    if (!texto) return;
    setError('');
    setCargando(true);
    try {
      await verificarClave(texto);
      await guardar(texto);
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <Tarjeta>
      <Campo
        label="Clave de acceso:"
        value={texto}
        onChangeText={setTexto}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        onSubmitEditing={ingresar}
      />
      <Boton texto="Ingresar" onPress={ingresar} cargando={cargando} />
      <Mensaje>{error}</Mensaje>
    </Tarjeta>
  );
}
