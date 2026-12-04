DZ DRIVING — Prototype v3.1
Android Packaging Preparation Update

WHAT CHANGED IN v3.1
- Updated app/package version to 3.0.0.
- Added Android safe-area viewport handling and mobile WebView metadata.
- Added a GitHub Actions workflow for cloud APK builds from a phone, plus a repeatable Android debug-build script: npm run android:build.
- The build script syncs Capacitor assets and invokes the Android Gradle wrapper when a native Android project exists.
- Kept the existing v2.9 driving prototype and gameplay systems intact.

RUN THE WEB PROTOTYPE
1. Extract the ZIP.
2. Open DZ_DRIVING/index.html in a modern browser.
3. A network connection is needed for the CDN fallback when opened directly. For Android packaging, Three.js is copied locally by the build preparation script.

ANDROID BUILD WORKFLOW (requires a computer)
1. Install Node.js LTS, npm, Android Studio, Android SDK and a compatible JDK.
2. In this folder run: npm install
3. Generate the native Android project: npm run android:add
4. Build a debug APK: npm run android:build
5. Expected output: android/app/build/outputs/apk/debug/app-debug.apk
6. For later web asset changes run: npm run android:build (it syncs assets before Gradle build).

IMPORTANT BUILD LIMITATION
- The native android/ directory and a compiled APK are not included in this ZIP. Capacitor generates android/ during android:add. A computer with Android SDK/JDK and Gradle dependencies is required to compile the APK.
- This environment has not run Android Studio/Gradle, so no APK build is claimed.

PROJECT LIMITATIONS
- This remains an HTML/Three.js prototype, not a finished commercial game.
- City names select prototype scene palettes; this is not a real mapped Algerian street network and does not contain verified real street layouts.
- Vehicle models, collision response, physics, hospital, pedestrians and AI are simplified prototypes.
- Save data is local to the browser/device and is not cloud-synced.
- There is no online multiplayer backend, Google sign-in, server-side economy, or real-money payment integration. Do not enter bank-card details in this prototype.
- Graphics and performance still require testing on physical Android devices, including the Redmi Note 8T.

FEATURES RETAINED FROM v2.9
- Low-poly cockpit with dashboard, instrument panels, steering wheel, front seats and rear-view mirror.
- Third-person and cockpit camera views.
- Rain mode, wet-road grip change, turn signals and hazard lights.
- Minimap, traffic, traffic signals, pedestrians, police chase, fuel and missions.
- Dealership with four prototype classes, fictional in-game DZD purchases and local saves.
- Low, Medium and High graphics presets and live FPS readout.

PHONE-ONLY CLOUD BUILD
1. Create a GitHub repository and upload the contents of this DZ_DRIVING folder (not the outer ZIP).
2. In the repository, open Actions and enable workflows if prompted.
3. Open the workflow named Build DZ DRIVING Android APK and choose Run workflow.
4. When the run finishes successfully, open its run page, find Artifacts, and download DZ-DRIVING-debug-APK.
5. Extract the downloaded artifact ZIP and install app-debug.apk on your Android phone.
6. If the workflow fails, open the failed run and share the error log for troubleshooting.

This produces a debug/testing APK, not a Play Store release. GitHub account and Actions usage limits apply.
