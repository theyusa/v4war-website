---
title: Protocols & External Plugins
description: Complete reference of V4WarCore native protocols, 7 modular external protocol plugins, Auto Selector, Proxy Chain, and import formats.
order: 11
group: routing-protocols
---

# Protocols & External Plugins

V4War unifies **Sing-box** and **Xray-core** inside `V4WarCore`, paired with 7 modular **[External Protocol Plugins](https://github.com/theyusa/v4war-plugins)** so the main app stays lean and 100% F-Droid compliant. You can filter all 31+ protocols in the **[Protocols & Lab](/explore)** view.

Open **Profiles → ⋮ → Show** and enable **Security status** and **Core engine**. The gold Xray and blue sing-box badges identify the engine. Green badges show the security type.

![V4War Profiles List](../../public/screenshots/profiles-list.webp)

![V4War Protocol Plugins Hub](../../public/screenshots/protocol-plugins.webp)

## Xray & NaiveProxy · V4War 3.1.2

Xray outbound support now includes hysteria, masque, wireguard, http and loopback. Clash entries with `type: naive` use the NaiveProxy plugin. Check the engine badge after import.

## Native core protocol matrix (built-in)

| Category | Protocols & Transports |
|---|---|
| **Proxy & TLS** | `VLESS` (Reality / TLS), `Xray VLESS` (`XHTTP` / `mKCP` / `FinalMask`), `VMess`, `Trojan`, `Shadowsocks`, `SOCKS4/5`, `HTTP(S)`, `ShadowTLS v3`, `AnyTLS`, `Snell v4/v6`, `TrustTunnel` |
| **QUIC / UDP** | `Hysteria 1/2`, `TUIC v5` |
| **VPN Tunnels** | `WireGuard` (incl. WARP), `AmneziaWG`, `MASQUE` (incl. Cloudflare WARP MASQUE over H3/H2), `Tailscale / Headscale`, `SSH`, `OpenVPN` (`.ovpn`), `OpenConnect` |
| **Smart Outbounds** | `Direct`, `Chain` (Multi-Hop), `Auto Selector` (Multi-Group & Priority Tiers), `Custom Outbound` (`sing-box.json` schema validator) |

## External protocol plugins (`theyusa/v4war-plugins`)

Open **Settings → Protocol Plugins** to install, update, or configure any of the 7 real native multi-ABI (`arm64-v8a`, `armeabi-v7a`, `x86_64`) engines:

| Plugin | Package ID | Schemes | Engine |
|---|---|---|---|
| **Tor** | `tr.theyusa.v4war.plugin.tor` | `tor://` | GuardianProject `Tor 0.4.9.18` (with Bridges / IPv6 / persistent guard cache & watchdog) |
| **DNSTT** | `tr.theyusa.v4war.plugin.dnstt` | `dnst://`, `dnstt://` | `dnstt-client` (Go DoH / DoT / UDP DNS tunnel) |
| **Juicity** | `tr.theyusa.v4war.plugin.juicity` | `juicity://` | `juicity/juicity v0.5.0` |
| **Mieru** | `tr.theyusa.v4war.plugin.mieru` | `mieru://`, `mierus://` | `enfein/mieru/v3 v3.41.0` |
| **NaiveProxy** | `tr.theyusa.v4war.plugin.naive` | `naive://`, `naive+https://`, `naive+quic://` | `klzgrad/naiveproxy v154` |
| **MasterDNS** | `tr.theyusa.v4war.plugin.masterdns` | `masterdns://`, `stormdns://` | `MasterDnsVPN` |
| **SlipNet** | `tr.theyusa.v4war.plugin.slipnet` | `slipnet://`, `slipnet-enc://`, `slipnet-bundle-enc://` | `slipstream-rust` |

- **In-App SHA-256 Downloader & Permanent Signing Key (`oss`):** Tapping **Get Plugin** or **Update** verifies byte size, SHA-256 digest from `plugins-manifest.json`, and package ID before installing silently via Shizuku or Android's PackageInstaller. All APKs share a permanent signing key for seamless in-place upgrades (`fdroid` flavor opens GitHub Releases in browser).
- **Auto Selector & Chain Rules:** **Auto Selector** skips missing plugins, excludes interactive `Tor` anonymity profiles, and skips local plugins when behind a group front proxy. **Proxy Chain** allows one local SOCKS5 plugin cleanly as the entry hop (`index 0`).

## Subscriptions & import formats

- **Import Group Picker** — Adding links, QR codes, or files asks cleanly whether to place configs into the Default group, Current group, or a new group.
- **Supported Formats** — Standard URI share links, **Sing-box JSON**, **v2rayN**, **Shadowsocks (SIP008)**, **Clash** outbound import, **`.ovpn`** profiles, and **Happ** routing import.
- **Custom Subscription SNI & Deep Links** — Override TLS SNI per subscription and import via `sn://` or `throne://` links.

## Related guides

- [Subscription overrides](/docs/subscription-overrides)
- [WARP endpoints and export](/docs/warp-endpoints)
