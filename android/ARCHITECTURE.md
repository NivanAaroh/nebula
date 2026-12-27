# Homelauncher Nebula

## Decision
Native Java launcher (Home.java) for HOME, drawer and search, so it starts fast and works offline.
The existing web app is reused unchanged in a WebView (Main.java). Kotlin, Compose, Capacitor,
React Native and Flutter were not used: the build environment has only the Android 6 SDK tools
and no Gradle. A move to Kotlin and Gradle is the next step for App Bundles and newer APIs.

## Parts
Home.java launcher | Main.java Nebula web | Open.java launch links | Search.java + Widget.java search widget | Status.java device status

## Build
KEYSTORE=... KSPASS=... ./build.sh. Keep the keystore private and backed up; updates need the same key.

## Not yet done
Widget hosting, notification badges, Android app shortcuts, dynamic colour, drag-and-drop on the native
home, drawer categories and A-Z index, custom wallpaper picker inside the app, search history and
suggestions on the native screen, App Bundle, iOS app, on-device testing.

## iOS
iOS does not allow replacing the Home Screen. Possible: PWA today; later a native dashboard with
widgets and Shortcuts. It cannot list installed apps.

## Permissions
INTERNET and network state (web app), location and media (optional weather and storage card),
usage access (optional, app sizes), alarm, Do Not Disturb, NFC and Wi-Fi state (existing features),
REQUEST_DELETE_PACKAGES (Uninstall action).
