# Vista on Android

## Setup

1. Build: `./gradlew :app:assembleRelease` → `app/build/outputs/apk/release/app-release.apk`
   - To sign with your own key, copy `keystore.properties.example` to `keystore.properties` and fill it in. Without it the build is signed with the local debug key, which is fine for your own phone but not for distribution.
2. Install [Shizuku](https://play.google.com/store/apps/details?id=moe.shizuku.privileged.api) on the phone and start it via wireless debugging (needed again after every reboot).
3. On Xiaomi / HyperOS: Developer options → **USB debugging (Security settings)** must be on, otherwise windows can't receive touches.

Requirements: Android 13+, a phone with ARCore support, and any VR headset that fits the phone.

## Limitations

- Protected content (Netflix, most banking apps) shows up black in windows.
- If the phone gets hot, the camera shuts off first, then VR closes itself (43 °C / 47 °C).
- A phone camera isn't as sharp as a dedicated headset's sensors; expect some blur and color shifts near the edges.
