# Hera Mobile Development Build

Hera Mobile uses an Expo development build, not Expo Go. This keeps native modules such as local authentication, notifications, audio, secure storage, and future app-store behavior aligned with the actual Hera app shell.

## Install

```sh
cd mobile
npm install
```

## Start Metro for the Dev Client

```sh
npx expo start --dev-client
```

The same command is available as:

```sh
npm run start
```

## Create or Rebuild the Native Dev App

```sh
npm run ios
npm run android
```

Rebuild the native app after adding or changing native modules, config plugins, app icons, splash settings, permissions, or bundle identifiers.
