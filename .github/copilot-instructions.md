# Copilot Instructions for stacks-wallet

## Arquitectura y componentes principales
- **App Expo/React Native**: El código principal está en `app/` (pantallas y rutas) y `src/` (lógica de negocio, providers, utilidades).
- **Providers contextuales**: `src/providers/AppProviders.tsx` define providers para red, seguridad, billetera, transacciones y contratos. Usa hooks como `useWallet`, `useSecurity`, `useNetwork`, etc.
- **Smart contracts Clarity**: Los contratos están en `clarity/contracts/` y se gestionan desde la app vía funciones en `src/lib/contracts.ts`.
- **Flujo de autenticación**: El acceso a la billetera requiere PIN (6 dígitos) y puede habilitar biometría. El estado de seguridad se maneja en SecureStore.
- **Marketplace y NFTs**: Pantallas y lógica para listar, comprar y transferir NFTs, usando contratos Clarity y funciones en `src/lib/nft.ts` y `src/lib/contracts.ts`.

## Workflows de desarrollo
- **Iniciar app**: `yarn start` o `npm start` (alias de `expo start`).
- **iOS/Android**: `yarn ios` / `yarn android` (requiere emulador o dispositivo).
- **Lint**: `yarn lint` (usa ESLint).
- **Tests**: `yarn test` (usa Jest, aunque no hay tests por defecto).
- **Contratos Clarity**: Usar Clarinet (`clarity/Clarinet.toml`) para testear y desplegar contratos.

## Convenciones y patrones
- **PIN de 6 dígitos**: Validación estricta en lógica de seguridad.
- **Providers anidados**: Siempre envolver la app en `AppProviders` para acceso a contexto global.
- **Rutas Expo Router**: Las pantallas se definen en `app/` y subcarpetas, usando convenciones de nombre de archivo para rutas.
- **Estilos**: Usa Tailwind CSS vía `nativewind` (`global.css`, `tailwind.config.js`).
- **Variables de entorno**: Prefijo `EXPO_PUBLIC_` para exponer variables a la app.

## Integraciones y dependencias clave
- **@stacks/***: Para interacción con la blockchain Stacks.
- **expo-secure-store**: Almacenamiento seguro de datos sensibles (PIN, llaves, etc).
- **expo-local-authentication**: Biometría.
- **nativewind**: Tailwind para React Native.
- **Clarinet**: Para contratos Clarity.

## Ejemplos de patrones importantes
- **Crear billetera**: Usa `useWallet().createWallet({ pin, ... })`.
- **Enviar STX**: Usa `useWallet().sendStx({ recipient, amountUstx })`.
- **Listar NFT**: Usa `useContracts().listNft({ ... })`.
- **Cambiar red**: Usa `useNetwork().switchNetwork('testnet' | 'mainnet')`.

## Notas adicionales
- No comitear `.expo/` ni datos locales.
- Los contratos Clarity deben mantenerse sincronizados con la lógica de la app.
- El onboarding y desbloqueo están en `app/onboarding.tsx` y `app/unlock.tsx`.

Para dudas sobre patrones, revisar `src/providers/AppProviders.tsx` y los hooks asociados.