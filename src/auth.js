import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

const Contexto = createContext(null);
const NOMBRE = 'claveAcceso';

export function AuthProvider({ children }) {
  const [clave, setClave] = useState(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    SecureStore.getItemAsync(NOMBRE)
      .then((valor) => {
        if (valor) setClave(valor);
      })
      .catch(() => {})
      .finally(() => setListo(true));
  }, []);

  const guardar = async (nueva) => {
    await SecureStore.setItemAsync(NOMBRE, nueva);
    setClave(nueva);
  };

  const salir = async () => {
    try {
      await SecureStore.deleteItemAsync(NOMBRE);
    } catch (e) {}
    setClave(null);
  };

  return <Contexto.Provider value={{ clave, listo, guardar, salir }}>{children}</Contexto.Provider>;
}

export const useAuth = () => useContext(Contexto);
