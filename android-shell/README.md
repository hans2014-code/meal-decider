# Android app

This folder turns the Meal decider website into an Android app. The app is a thin shell that opens
`https://hans2014-code.github.io/meal-decider/`, so every change to the website reaches the app without reinstalling it.

- **Build:** the "Build Android app" GitHub Action makes `meal-decider.apk` and attaches it to the `android` release.
- **`res/`:** the app icon and opening screen, made from `icons/`.
- **`www/`:** the page shown when the phone is offline the very first time.
- **`debug.keystore`:** a test signing key with the standard public password (`android`). It only keeps test builds
  installable over each other. It is not secret and must never be used for a Google Play release, which needs a private key.
