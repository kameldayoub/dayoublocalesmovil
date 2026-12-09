import { useEffect } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { fetch } from 'expo/fetch';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config';
import { useAuth } from './auth';

// Cómo se muestra un aviso si llega con la app abierta
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false
  })
});

async function obtenerToken() {
  if (Platform.OS === 'android') {
    // El canal tiene que existir antes de pedir el permiso
    await Notifications.setNotificationChannelAsync('vencimientos', {
      name: 'Vencimientos',
      importance: Notifications.AndroidImportance.MAX
    });
  }

  let { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    ({ status } = await Notifications.requestPermissionsAsync());
  }
  if (status !== 'granted') return null;

  const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
  if (!projectId) return null;
  return (await Notifications.getExpoPushTokenAsync({ projectId })).data;
}

async function registrar(token, clave) {
  const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/rpc/registrar_dispositivo`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`
    },
    body: JSON.stringify({ p_token: token, p_clave: clave })
  });
  return respuesta.ok;
}

// Una vez que se ingresó la clave, registra este celular para recibir los avisos de vencimiento.
export default function useNotificaciones() {
  const { clave } = useAuth();

  useEffect(() => {
    if (!clave) return;
    (async () => {
      try {
        const token = await obtenerToken();
        if (token) await registrar(token, clave);
      } catch (e) {
        // Sin permiso, sin internet o en Expo Go: la app sigue funcionando igual
      }
    })();
  }, [clave]);
}
