# OycZERO 0014

Build `20261201T155058Z-g56cf1304b491` from clean source commit
`56cf1304b491324730eab8d09f6ef7a7a1fa0752`.

OycZERO 0014 repairs persistent application-home ownership while preserving
the immutable Buildroot host, DATA-resident Debian applications and signed A/B
updates introduced by earlier releases.

## Highlights

- Repairs the exact persistent XDG directories used by applications running as
  Debian user `pi`: `.config`, `.cache`, `.local`, `.local/state` and
  `.local/share`.
- Handles existing MLauncher homes that contain root-owned directories without
  recursively changing unrelated application data.
- Performs the bounded repair before an already-current native MLauncher starts
  and does not download or reinstall Debian packages.
- Retains provisioning schema 3 and parity between F2 Setup and
  [OycZERO Config](https://oycze.github.io/OyczERO/OycZERO-Config/).
- Retains Debian runtime `1.1.9`, APPLaunch/Store `0.6.111` and WiFiT3 `0.7.2`.

## Artifacts

- `oyczero-v0014-install.img.xz`: complete universal fresh-install/recovery
  image for Raspberry Pi Imager and input for OycZERO Config. It replaces the
  card layout and DATA.
- `oyczero-20261201T155058Z-g56cf1304b491-update.oyu`: signed A/B update for an
  existing OycZERO installation. It preserves DATA.
- `debian-runtime-1.1.9-arm64.oyp`: signed offline Debian application runtime.
- `applaunch_0.6.111-oyczero.2_arm64.deb` and
  `oyczero-m5market_0.6.111-oyczero.2_arm64.deb`: locked native launcher suite.
- `wifit3-0.7.2-arm64.oyp`: signed optional terminal package.

## Standard installation

Write `oyczero-v0014-install.img.xz` with Raspberry Pi Imager through
**Use custom** and allow all ten graphical stages to finish. Do not remove
power during card preparation or package installation.

## Customized installation

1. Open [OycZERO Config](https://oycze.github.io/OyczERO/OycZERO-Config/).
2. Download the reviewed v0014 image from the page and select that local file.
3. Verify the embedded release identity, choose the required settings and save
   the generated `.img`.
4. Write and verify the generated image with Raspberry Pi Imager.

All processing stays in the browser. A customized image intentionally contains
the entered password and Wi-Fi credentials until its first successful boot.
Keep it private and delete it when no longer needed. The page does not write an
SD card directly and cannot infer its capacity.

## Update an installed system

```sh
oyczero update check
oyczero update install latest
oyczero update status
```

The updater verifies the signature and every payload hash, writes only the
inactive slot and commits it after a successful trial boot. DATA is preserved.

## Validation

- Stage 0 reports 421 selected tests passed and Stage 3 passes on the exact
  clean image.
- Two isolated Buildroot volumes reproduce the public installer byte for byte.
- The exact offline ARM64 ten-step installation integration passes.
- XZ integrity passes and streaming decompression reproduces the archived raw
  image by size and SHA-256.
- The production updater verifies Ed25519, sequence 14, layout `ab-v3` and all
  368 payload hashes.
- The exact signed updater passes slot write/readback, trial boot, automatic
  commit and DATA preservation on CardputerZero hardware.
- The exact full image completes all ten stages on a clean SD card with zero
  installer error matches.
- MLauncher and Market run as UID 1000 (`pi`); CyberCam 0.5.3 installs from the
  Store, launches and remains installed after a controlled reboot.
- Password login starts MLauncher automatically after reboot and the repaired
  XDG directories remain owned by UID/GID 1000.
- OycZERO Config passes 81 tests, type checking, production build, responsive
  capture, browser smoke and exact-image streaming.

## Known limitations

- Full installation replaces DATA. Use the signed `.oyu` update to preserve an
  existing DATA partition.
- OycZERO Config requires a current desktop Chromium-family browser and local
  storage space for both the compressed source and generated raw image.
- A generated customized image contains entered secrets until first boot.
- WiFiT3 requires a supported external USB wireless adapter. Internal `wlan0`
  is deliberately protected from takeover.
- HDMI hot-plug discovery is unavailable with the legacy framebuffer backend;
  connect and power the display before boot.
