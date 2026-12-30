---
title: Overview
description: What V4War for Android is, how V4WarCore works, and what makes it different.
order: 1
group: get-started
---

# Overview

**V4War for Android** is an actively maintained, F-Droid-friendly fork of [throneproj/ThroneForAndroid](https://github.com/throneproj/ThroneForAndroid) powered by unified **`V4WarCore`** (**Sing-box** + **Xray-core**) and licensed under **GNU GPL-3.0**.

It combines upstream compatibility and daily synchronization with major Android-specific additions built for anti-censorship resilience, modular protocol plugins, mobile tethering, and deep network diagnostics.

![V4War Bento Home Dashboard](../../public/screenshots/home-screen.webp)

## V4War 3.1.2

Use Settings search to find a control. Profile badges distinguish protocol, engine and security. Group cards summarize protocols and active overrides.

## What V4War adds on top of upstream

- **Compact Bento Home & IP Privacy Toggle** — Live speed, CPU/RAM/Connections sparklines, per-profile traffic ring, inline STUN/DNS/Connectivity quick tests, and a one-tap **eye toggle** on the Network card to mask exit & local IPs.
- **External Protocol Plugins (`theyusa/v4war-plugins`)** — Keeps the main APK lean and 100% F-Droid compliant while supporting 7 real multi-ABI native engines (**Tor**, **DNSTT**, **Juicity**, **Mieru**, **NaiveProxy**, **MasterDNS**, **SlipNet**) with in-app SHA-256 verification and permanent-key OTA updates (`oss`).
- **AdBlock & DNS Guard** — Built-in DNS/tracker blocker with **103 filter lists** (414,000+ rules), whitelist management, 24H/7D/30D telemetry, and per-app bypass rules.
- **18-in-1 Network Toolbox** — Built-in diagnostic suite under **Tools → Network & Tools**, including RFC 5389/5780 STUN NAT discovery, DNS Leak & Fake-IP check, dual-exit IP Lookup, DNS Lookup, Local Ping, Connectivity Test, Traceroute, iPerf3, DNS Benchmark, SNI Zero-Rating Scanner, Port Scanner, Live Interfaces, Traffic Usage, Cellular Radio Info, Hotspot Share, and GPS Locator.
- **Hotspot & Proxy Share Suite** — Share your active VPN tunnel over **Wi-Fi Hotspot**, **USB RNDIS**, or **Bluetooth PAN** using **Auto**, **Shizuku TUN (Rootless UID 2000)**, **Root (`iptables`)**, or **LAN Proxy** (`HTTP` / `SOCKS5`), plus zero-config [theyusa/Throne](https://github.com/theyusa/Throne) desktop pairing.
- **Material 3 Expressive & Theme Studio** — Live miniature preview, 5 surface styles (**Pure AMOLED**, **AMOLED**, **Dark**, **Light**, **System**), Monochrome themes (**Black**, **White**, **Light Gray**), Android 12+ **Material You**, and 21+ curated seed colors plus custom HEX/RGB tuning.

## Supported platforms & requirements

| Specification | Value |
|---|---|
| Minimum Android | **Android 7.0 (API 24)** |
| Target SDK | **Android 15 (API 35)** |
| Architectures | `arm64-v8a`, `armeabi-v7a`, `x86_64` |
| Flavors | **`oss`** (in-app updater + plugin installer) & **`fdroid`** (strictly F-Droid compliant) |
| Form Factors | Phones, Tablets, **Android TV** (D-pad navigation) |
| Cores | **`V4WarCore`** (**Sing-box** & **Xray-core**) + Optional Root `TProxy`/`Redirect` |
| Root Requirement | **Optional** (Shizuku TUN & LAN Proxy work without root) |

## Where to go next

1. Follow **[Installation & Upgrade](/docs/installation)** to pick `oss` or `fdroid` APKs and verify checksums.
2. Follow **[Quick Start](/docs/quick-start)** to import your first subscription or profile and connect.
3. Explore **[Hotspot & Proxy Share](/docs/hotspot-share)** and **[18-in-1 Network Toolbox](/docs/network-toolbox)**.

## Related guides

- [Installation & Upgrade](/docs/installation)
- [Quick Start](/docs/quick-start)
- [Subscription overrides](/docs/subscription-overrides)
- [Regional rules and live hits](/docs/regional-rules)
- [WARP endpoints and export](/docs/warp-endpoints)
