# Vista · Spatial Android

Clone the repository and open [docs/index.html](docs/index.html) in your browser. No build, camera or headset is needed for the preview.

![Vista browser preview](assets/vista.jpg)

<p align="center">
  <img src="assets/vista-focus.jpg" width="74%" alt="Focus timer floating over Red Valley">
  <img src="assets/vista-mobile.jpg" width="21%" alt="Mobile workspace with the High Country environment">
</p>

## Workspace

- **Gallery** — Browse four landscapes and expand a photo into cinema mode.
- **Notes** — Keep a temporary note while switching between apps.
- **Focus** — Start, pause or reset a 25-minute timer.
- **Environments** — Switch between Alpine Lake, High Country and Red Valley without losing your place.

Drag the title bar or focus it and use the arrow keys. Press Escape to leave cinema mode or return to the start screen.

## Android

The native launcher offers headset and handheld modes, gaze selection, hand tracking, room scanning and session recording. See the [Android setup guide](ANDROID.md) for device requirements and permissions.

## Verification

With Chrome and Node installed, run `npm install --prefix tests --no-save playwright` then `node tests/preview.cjs` from the repository root. The smoke test exercises desktop and mobile layouts. Verify headset tracking and camera permissions separately on an Android device.

## License

[GPL-3.0](LICENSE) · [Credits and third-party notices](CREDITS.md)
