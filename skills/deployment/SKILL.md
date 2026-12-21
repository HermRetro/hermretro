---
name: deployment
description: "Discover, stream and flash a Chromatic."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, hardware, flash, cartridge]
    related_skills: [hermretro:rom-debugging, hermretro:setup]
---

# Work with a physical Chromatic

Use the main conversation and public tools only. Never operate a device for a software playtest.
**Hardware is off by default.** For `HARDWARE_DISABLED` tell the user about **Chromatic hardware tools**
in Settings > Plugins > hermretro. Stop until enabled. Never bypass a refusal, use the CLI directly or
press Install on Chromatic for the user. See [setup](../setup/SKILL.md#in-hermretro) for the separate CLI
and agreement to ModRetro's terms.

Confirm the user requested this specific operation. Hermes asks on every setup, live play and flash unless Approvals are off. A denial or unanswered prompt stops
that action. Turning off prompts grants no consent. Use `confirm:true` only for a specifically requested
setup, live play or write. For discovery, setup, stream and flash, give each attempt a fresh `requestId`.
Keep its operation ID.

Read [device operations](references/operations.md) before acting. Select the exact device and inspect the authorized
ROM. Check eligibility. Explain erasure and possible loss of saves and obtain explicit first-flash consent.
For capture, check [device testing](references/chromatic-device-testing.md) and preserve evidence separately
from emulator observations. A successful transfer cannot prove the game plays correctly.
Stop on uncertain identity or outcome. Never replay a timed-out operation. Use the original operation ID for recovery.
