# OycZERO 0013

Build `20261201T080509Z-ga54ace9140e8` from clean source commit
`a54ace9140e8872f4c2f3e78dc3fdb2a1a643a40`.

OycZERO 0013 completes the shared persistent configuration model and repairs
owner-mode MLauncher startup while preserving the immutable Buildroot host,
DATA-resident applications and signed A/B updates.

## Highlights

- Extends [OycZERO Config](https://oycze.github.io/OyczERO/OycZERO-Config/)
  to provisioning schema 3 with the persistent F2 Setup choices for Wi-Fi
  country, console login, SSH/ADB startup, status bar, network policy, USB role,
  EXT/Grove power and HDMI mode, resolution and font size.
- Keeps password-required console login as the default. Automatic login and
  Shell, MLauncher or WiFiT3 startup remain explicit owner choices.
- Fixes MLauncher after owner credential restoration by keeping the volatile
  account database traversable and exposing only `/run/dbus/system_bus_socket`
  inside application namespaces.
- Keeps persistent credential state private, runs MLauncher as Debian user
  `pi`, and preserves read-only root plus writable DATA boundaries.
- Retains Debian runtime `1.1.9`, APPLaunch/Store `0.6.111` and WiFiT3 `0.7.2`.

## Artifacts

- `oyczero-v0013-install.img.xz`: complete universal fresh-install/recovery
  image for Raspberry Pi Imager and input for OycZERO Config. It replaces the
  card layout and DATA.
- `oyczero-20261201T080509Z-ga54ace9140e8-update.oyu`: signed A/B update for an
  existing OycZERO installation. It preserves DATA.
- `debian-runtime-1.1.9-arm64.oyp`: signed offline Debian application runtime.
- `applaunch_0.6.111-oyczero.2_arm64.deb` and
  `oyczero-m5market_0.6.111-oyczero.2_arm64.deb`: locked native launcher suite.
- `wifit3-0.7.2-arm64.oyp`: signed optional terminal package.

## Standard installation

Write `oyczero-v0013-install.img.xz` with Raspberry Pi Imager through
**Use custom** and allow all ten graphical stages to finish. Do not remove
power during card preparation or package installation.

## Customized installation

1. Open [OycZERO Config](https://oycze.github.io/OyczERO/OycZERO-Config/).
2. Download the reviewed v0013 image from the page and select that local file.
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

- Full Stage 3 on the exact clean image: 1,779 passed, 15 later-stage
  requirements deselected.
- The disposable ten-step installation integration passed.
- XZ integrity passed and streaming decompression reproduced the archived raw
  image byte-for-byte by size and SHA-256.
- The production updater verified Ed25519, sequence 13, layout `ab-v3` and all
  368 payload hashes.
- The Web Image Builder passed 81 unit/integration tests, type checking,
  production build, Chromium smoke and exact accepted-image streaming.
- The exact signed updater passed slot write/readback, trial boot and automatic
  commit while preserving reviewed DATA hashes.
- The exact full image completed all ten stages on CardputerZero hardware,
  erased both provisioning records and repeated visible password-login-to-
  MLauncher autostart after a controlled reboot.
- The accepted MLauncher process runs as UID 1000 (`pi`) and reports both
  `system bus connected` and `bluez object manager ready`.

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
