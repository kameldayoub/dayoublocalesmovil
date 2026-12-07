# Dayoub Locales — app Android (Expo / React Native)

## 1. Crear el proyecto base
```
npx create-expo-app@latest dayoub-app --template blank
cd dayoub-app
npx expo install expo-font @expo-google-fonts/cinzel @expo-google-fonts/lora @expo-google-fonts/montserrat expo-file-system expo-sharing expo-secure-store react-native-safe-area-context @react-native-community/datetimepicker
```
(`npx expo install` elige las versiones compatibles con tu versión de Expo.)

## 2. Copiar estos archivos
Copiá `App.js`, la carpeta `src/` y la carpeta `assets/` dentro de `dayoub-app`, reemplazando lo que haya.

## 3. app.json
Cambiá estas partes (el resto dejalo como está):
```json
"name": "Dayoub Locales",
"android": {
  "package": "com.dayoub.locales",
  "adaptiveIcon": { "foregroundImage": "./assets/adaptive-icon.png", "backgroundColor": "#8A4939" }
}
```

## 4. Servidor
La dirección está en `src/config.js` (por defecto https://dayoublocales.vercel.app).

## 5. Probar
```
npx expo start
```
Abrí la app **Expo Go** en tu Android y escaneá el QR (o apretá `a` con un emulador).

## 6. Generar el APK para instalar
```
npx eas-cli build -p android --profile preview
```
(pide una cuenta gratuita de Expo; la primera vez ejecuta `eas build:configure`).
