import useNotificaciones from '../notificaciones';

// Va dentro de <AuthProvider> para poder leer la clave.
export default function RegistrarNotificaciones() {
  useNotificaciones();
  return null;
}
