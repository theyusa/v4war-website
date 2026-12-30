---
title: Local Proxy, Auto Connect & Share Info
description: Share VPN over HTTP/SOCKS5 without Shizuku or Root, auto-pair with desktop Throne, monitor clients, and inspect logs.
order: 7
group: hotspot
---

# Local Proxy, Auto Connect & Share Info

Even on devices without Root or Shizuku, V4War's **Local Proxy** tab lets any device on your Wi-Fi or Hotspot route traffic through your phone's active tunnel.

## LAN · V4War 3.1.2

If the desktop stops connecting after a network change, copy the new Wi-Fi address and check the port and credentials. Stop the listener when finished.

## LAN Proxy Inbound (HTTP / SOCKS5)

![V4War Hotspot & Proxy Share — Local Proxy tab](../../public/screenshots/hotspot-local-proxy.webp)

1. Open **Network sharing → Proxy → Share proxy**.
2. Use **Port and sign-in → Edit** to configure credentials and a port. The default port is `2080`.
3. Tap **Start**. Use the same port and credentials on the receiving HTTP or SOCKS5 client.

## Auto Connect (Hotspot Gateway) & Desktop Pairing

![V4War Hotspot & Proxy Share — Use proxy tab](../../public/screenshots/hotspot-auto-connect.webp)

Use **Proxy → Use proxy** to automatically turn a Wi-Fi gateway into a SOCKS5 server with zero manual IP or port entry:

- **Phone → Desktop ([theyusa/Throne](https://github.com/theyusa/Throne)):** Connect your Windows or Linux PC to your phone's hotspot and enable **Settings → Basic Settings → Hotspot Gateway** on desktop. Throne discovers the phone gateway automatically.
- **Phone → Phone (V4War Client):** Enable **Proxy → Use proxy** and tap **Configure** so the secondary Android device automatically connects via the hotspot gateway's SOCKS5 server.

## Choose the sharing interface

Expand **Share → Connection type**. Choose a channel available on the device. In the Proxy tab, check the **Phone Hotspot** or **Wi-Fi LAN** section for connection details.

![Connection type and tethering channels](../../public/screenshots/hotspot-share-info.webp)

## Connected Devices & Diagnostic Logs

![V4War Hotspot & Proxy Share — Devices tab](../../public/screenshots/hotspot-devices.webp)

- **Devices** — `TetherWatchService` merges Clash API (`/connections`) telemetry with the kernel ARP neighbor table to list active hotspot and LAN clients in real time.

![V4War Hotspot & Proxy Share — Logs tab](../../public/screenshots/hotspot-logs.webp)

- **Logs** — Toggle **Diagnostic Logs** to record live events from Shizuku UserService, Root shell, `hev-socks5-tunnel`, and Zero-Rating leak protection, complete with **Actions** (export/clear) and **Filter** controls.
