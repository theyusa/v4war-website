---
title: 18-in-1 Network Toolbox
description: Master V4War's 18 built-in Tools → Network diagnostics including STUN NAT, DNS Leak, iPerf3, Traceroute, SNI Scanner, Port Scanner, and GPS Locator.
order: 8
group: tools-appearance
---

# 18-in-1 Network Toolbox

Open **Tools → Network & Tools** from the navigation drawer to access sixteen built-in utilities organized across **Sharing & Monitoring**, **Diagnostics & Testing**, **Lookup**, and **Network & System**.

![V4War Tools — Sharing & Core Diagnostics](../../public/screenshots/tools-network.webp)

![V4War Tools — Benchmark, Scanners, Lookup & System](../../public/screenshots/tools-network-more.webp)

## WARP · V4War 3.1.2

Open the endpoint picker from a supported profile editor. Compare results on the same network and review profile history before changing servers.

## Sharing & Monitoring

| Tool | What It Inspects | Key Highlights |
|---|---|---|
| **Hotspot & Proxy Share** | VPN tethering & LAN sharing | Auto / Shizuku TUN / Root iptables / LAN Proxy across Wi-Fi, USB RNDIS & Bluetooth PAN |
| **Traffic Usage** | Live speed & quota analytics | Live tunnel speed, session vs app UID vs device totals, visual traffic bars, and per-profile/group history |

## Diagnostics & Testing

| Tool | What It Inspects | Key Highlights |
|---|---|---|
| **DNS Leak & Fake-IP Check** | DNS & routing isolation | Compares client public egress vs DNS resolver egress, audits Fake-IP (`198.18.0.0/15`), and checks System Private DNS |
| **STUN NAT Behaviour** | Pure Kotlin RFC 5389 / 5780 | Classifies NAT Mapping & Filtering (Open, Full-Cone, Symmetric), measures RTT/jitter/loss, and supports physical VPN bypass |
| **Local Ping** | `TCP`, `UDP`, and `ICMP` latency | Real-time RTT graph, min/avg/max, jitter, packet loss, plus direct physical network bypass toggle |
| **Connectivity Test** | Service & region reachability | Probes 24+ **AI** (ChatGPT, Claude, Gemini, Grok), **Streaming** (Netflix, YouTube, Disney+), **Social**, and **Developer** platforms |
| **Traceroute** | Multi-hop network path | Shows intermediate hops, RTT per hop, and ASN / geolocation details |
| **iPerf3** | TCP & UDP bandwidth & jitter | Built-in `iperf3` client supporting parallel streams and reverse throughput measurements |
| **DNS Benchmark** | Resolver latency ranking | Concurrently benchmarks DoH, DoT, DoQ, and UDP resolvers and ranks fastest responses |
| **SNI Zero-Rating Scanner** | TLS/HTTPS SNI reachability | Scans candidate hostnames to identify CDN-fronted or zero-rated domains on carrier networks |
| **Port Scanner** | Fast concurrent TCP probe | Checks common proxy/web presets or custom start–end TCP port ranges |
| **DNS Tunnel Resolver Scanner** | Resolver compatibility | DNSTT, SlipNet and MasterDNS |
| **WARP Endpoint Finder** | Endpoint latency | [Choose from a profile](/docs/warp-endpoints) |

## Lookup & Network / System

| Tool | What It Inspects | Key Highlights |
|---|---|---|
| **IP Lookup** | Proxy vs Direct exit comparison | Side-by-side Proxy Exit vs Direct Physical Exit check with ASN, ISP, country, timezone, and IP class |
| **DNS Lookup** | Multi-resolver record inspection | Query `A`, `AAAA`, `CNAME`, `HTTPS`, `TXT`, `MX`, `NS`, and `PTR` across Core, System, UDP, DoH, or DoT |
| **Cellular network menu** | Android radio & preferred band | Launches modern/legacy `RadioInfo` diagnostics and LTE / NR 5G pinning |
| **Network interfaces** | Active kernel interfaces & DNS | Inspects `tun0`, `wlan0`, `wlan1`, `rndis0`, IPv4/IPv6 prefixes, MTU, MAC, routes, and System DNS |
| **GPS Locator** | Live GNSS & network coordinates | Displays latitude/longitude, accuracy, altitude, bearing, and fix provider |

## Recommended diagnostic workflow

1. Start with **IP Lookup** to confirm your Proxy Exit differs from your Direct Physical Exit.
2. Run **DNS Leak & Fake-IP Check** if websites still resolve through your ISP's DNS.
3. Run **Connectivity Test** or **DNS Benchmark** to verify AI/streaming reachability and fastest resolver speeds.
4. Use **SNI Zero-Rating Scanner**, **Traceroute**, or **iPerf3** when tuning restricted mobile links or comparing server throughput.

## Related guides

- [WARP endpoints and export](/docs/warp-endpoints)
