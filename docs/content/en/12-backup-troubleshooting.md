---
title: AdBlock, Backups, Logs & Troubleshooting
description: AdBlock & DNS Guard (103 filter lists), encrypted .v4wbackup & WebDAV sync, multi-core logs, and Android troubleshooting checklist.
order: 12
group: advanced
---

# AdBlock, Backups, Logs & Troubleshooting

## PCAP · V4War 3.1.2

For a reproducible issue, enable PCAP capture in Core settings, reproduce once and stop capture. Treat the file as sensitive. Compare Profile → History & quality with the failure time.

## AdBlock & DNS Guard

Open **AdBlock** from the navigation drawer to enable system-wide DNS and domain filtering directly inside V4War:

- **103 Filter Lists (414,000+ Rules)** — Ships ready-to-use catalogs including **AdGuard Base / Mobile Ads**, **EasyList**, and **Hagezi** lists with search, category filters, and automatic/manual **Update Now** sync.
- **Overview & Telemetry** — Track total blocked requests, DNS query volume, active rule counts, whitelisted domains, and **24H / 7D / 30D DNS Activity** charts, plus per-app bypass lists.

![V4War AdBlock Overview](../../public/screenshots/adblock-overview.webp)

![V4War AdBlock Filter Lists](../../public/screenshots/adblock-filters.webp)

## Cross-platform backups & WebDAV

Open **Tools → Backup** to export or restore encrypted `.v4wbackup` or legacy `.thrbackup` archives:

- **Password Encryption & Selective Parts** — Independently choose Proxies/Groups, Routing Profiles, Settings, and WebDAV sync with [theyusa/Throne](https://github.com/theyusa/Throne) desktop.
- **Automatic Credential Sanitization** — `HotspotBackupSanitizer` automatically strips sensitive Hotspot/Proxy authentication credentials and tokens from portable backups.

![V4War Backup and WebDAV](../../public/screenshots/backup-webdav.webp)

## Multi-core logs & troubleshooting

Open **Logs** from the navigation drawer to inspect **All**, **sing-box**, **Xray**, or **App** logs live, filter by severity (`Debug`, `Info`, `Warning`, `Error`) or regex, inspect DNS queries, and export sanitized crash bundles.

![V4War Multi-Core Log Viewer](../../public/screenshots/logs-viewer.webp)

### Quick troubleshooting checklist

1. **VPN fails to start or has no traffic:** Run **Tools → Network → Local Ping** and **IP Lookup**, inspect **Logs**, and verify **Settings → DNS** Remote DNS reachability.
2. **External plugin fails or Tor stalls:** Open **Settings → Protocol Plugins** and confirm the plugin shows `Installed` (update to the latest release for persistent guard directories, keepalives, and watchdog recovery).
3. **V4War stops in the background:** Set Battery Optimization to **Unrestricted**, lock the app in Recents, and allow **Notifications**.
4. **Shizuku Hotspot stops after reboot:** Enable Wireless Debugging or `adb tcpip 5555` for automatic **Local ADB Recovery**.
5. **DNS leaks occur:** Run **Tools → Network → DNS Leak & Fake-IP Check**, disable system **Private DNS** (or align it), and enable **Fake-IP** + **Strict Route**.
