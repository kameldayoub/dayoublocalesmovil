import { useEffect } from 'react';
import * as Updates from 'expo-updates';

// Al abrir la app busca una actualización; si hay una, la descarga y se reinicia sola.
export default function useActualizaciones() {
  useEffect(() => {
    if (__DEV__ || !Updates.isEnabled) return;

    (async () => {
      try {
        const resultado = await Updates.checkForUpdateAsync();
        if (resultado.isAvailable) {
          await Updates.fetchUpdateAsync();
          await Updates.reloadAsync();
        }
      } catch (e) {
        // Sin internet o sin actualización: se sigue con la versión instalada
      }
    })();
  }, []);
}
