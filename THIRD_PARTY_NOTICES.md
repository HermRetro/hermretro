# Third-party notices

The MIT licence in `LICENSE` covers the hermretro backend, desktop page, skills and tooling.
Third-party materials keep their respective licences. The studio downloads engines separately
and verifies them against the catalog in `backend/system/official_engines.py`.

## ModRetro Chromatic Plugin engine 1.0.34

[HermRetro Engine](https://github.com/HermRetro/hermretro-engine) started from ModRetro's 1.0.34.
It retains the [original licence](https://github.com/HermRetro/hermretro-engine/blob/v0.0.1/engine/LICENSE)
and [third-party notices](https://github.com/HermRetro/hermretro-engine/blob/v0.0.1/engine/THIRD_PARTY_NOTICES.md).
The studio retains adapted guides, tooling, fixtures and contracts under the MIT licence
(Copyright (c) 2026 Eric Provencher). The licence terms are reproduced in [LICENSE](LICENSE).
The Linux capture binaries and the proprietary device CLI are excluded from the studio and engine packages.

The native tool descriptions and schemas in `backend/system/chromatic-1.0.35.json` and
the adapted authoring, pixel art, ROM debugging, setup and deployment guides also use ModRetro Chromatic
1.0.35 (MIT, Copyright (c) 2026 Eric Provencher, same license as the engine).

## ModRetro Chromatic CLI 1.2.1 (proprietary, not bundled)

hermretro does not contain ModRetro's closed-source Chromatic CLI executables, its streaming FPGA image or its
embedded Gowin USB driver installer. They are **not** MIT-licensed. Only when the user sets up hardware support,
and after they accept ModRetro's terms (https://modretro.com/eula), hermretro downloads the package for their
platform from ModRetro's official npm releases (`@modretro/chromatic-cli-*`), checks it against the SHA-256
pinned in `backend/toolchain/hardware/PROVENANCE.json`, and unpacks it unchanged
in hermretro's folder in the Hermes home on that machine (`~/.hermes/hermretro/.cache/`).

The [supplier notice](backend/toolchain/hardware/NOTICE.md), provenance record and SBOM describe
the separate hardware package. Its redistribution permission applies to the official ModRetro
Chromatic Plugin for Codex.

## GB Studio compiler

The separately installed engine packages include a command-line build of
[GB Studio](https://github.com/chrismaltby/gb-studio/tree/ccb891b2670134ba8237416772eea4ed09d34e1e)
and [GBVM](https://github.com/chrismaltby/gbvm/tree/bd6f41cc5e05cbe6601dcc7f8e2db89bed527fe3).
Their MIT licences are in `LICENSE` and `appData/engine/gbvm/LICENSE` under the compiler source directory.
`BUILD.json` records source hashes and changes to build metadata and save signatures.
`NOTICES.txt` carries the bundled libraries' notices. The Electron entry module retains
its licence in `shims/electron/LICENSE`. No Electron executable is included.

## Installed separately, not bundled

Toolchain setup downloads these from their official sources when the user asks for it:
the Binjgb runtime and music template from GB Studio, GBT Player and hUGEDriver from GBVM,
[QuickJS 0.31.0](https://www.npmjs.com/package/@jitl/quickjs-singlefile-cjs-release-sync/v/0.31.0)
and [hash-wasm 4.12.0](https://www.npmjs.com/package/hash-wasm/v/4.12.0) (licences in the compiler notices),
GBDK 4.5.0, PyBoy 2.7.0 (LGPL-3.0-only), Pillow, a managed Python and, optionally, the GB Studio desktop editor.

## Trademarks

ModRetro and Chromatic are trademarks of their owner. hermretro is an independent plugin and is not made
or endorsed by ModRetro, OpenAI or Nous Research.

The provider logos in `art/providers/` belong to their companies and are used only to name each provider in the
studio; the MIT licence does not cover them. Each one's source is beside its name in
`page/shared/art/providers/index.js`.
