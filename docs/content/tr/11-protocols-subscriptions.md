---
title: Protokoller ve Harici Eklentiler
description: V4WarCore yerleşik protokolleri, 7 modüler harici protokol eklentisi, Otomatik Seçici, Proxy Zinciri ve içe aktarma biçimleri rehberi.
order: 11
group: routing-protocols
---

# Protokoller ve Harici Eklentiler

V4War, `V4WarCore` içinde **Sing-box** ve **Xray-core** motorlarını birleştirir; ana APK'yı hafif ve %100 F-Droid uyumlu tutmak için 7 modüler **[Harici Protokol Eklentisi](https://github.com/theyusa/v4war-plugins)** ile genişletilir. Tüm protokolleri **[Protokoller ve Laboratuvar](/explore)** sayfasında filtreleyebilirsiniz.

**Profiller → ⋮ → Göster** menüsünde **Güvenlik durumu** ve **Çekirdek adı** seçeneklerini açın. Sarı Xray ve mavi sing-box rozetleri çekirdeği, yeşil rozetler güvenlik türünü gösterir.

![V4War Profiller Ekranı](../../public/screenshots/profiles-list.webp)

![V4War Protokol Eklentileri Merkezi](../../public/screenshots/protocol-plugins.webp)

## Xray & NaiveProxy · V4War 3.1.2

Xray çıkışlarına hysteria, masque, wireguard, http ve loopback eklendi. Clash içindeki `type: naive` kayıtları NaiveProxy eklentisini kullanır. İçe aktarma sonrası çekirdek rozetini kontrol edin.

## Yerleşik çekirdek protokol matrisi

| Kategori | Protokoller ve Aktarımlar |
|---|---|
| **Proxy & TLS** | `VLESS` (Reality / TLS), `Xray VLESS` (`XHTTP` / `mKCP` / `FinalMask`), `VMess`, `Trojan`, `Shadowsocks`, `SOCKS4/5`, `HTTP(S)`, `ShadowTLS v3`, `AnyTLS`, `Snell v4/v6`, `TrustTunnel` |
| **QUIC / UDP** | `Hysteria 1/2`, `TUIC v5` |
| **VPN Tünelleri** | `WireGuard` (WARP dahil), `AmneziaWG`, `MASQUE` (WARP MASQUE H3/H2 dahil), `Tailscale / Headscale`, `SSH`, `OpenVPN` (`.ovpn`), `OpenConnect` |
| **Akıllı Çıkışlar** | `Direct`, `Chain` (Çoklu Atlama), `Auto Selector` (Çoklu Grup & Öncelik Katmanları), `Custom Outbound` (`sing-box.json` şema doğrulamalı) |

## Harici protokol eklentileri (`theyusa/v4war-plugins`)

Çoklu-ABI (`arm64-v8a`, `armeabi-v7a`, `x86_64`) yerel motorlardan istediğinizi kurmak, güncellemek veya varsayılanlarını özelleştirmek için **Ayarlar → Protokol Eklentileri** ekranını açın:

| Eklenti | Paket Kimliği | URI Şemaları | Motor |
|---|---|---|---|
| **Tor** | `tr.theyusa.v4war.plugin.tor` | `tor://` | GuardianProject `Tor 0.4.9.18` (Köprüler / IPv6 / kalıcı guard dizini ve watchdog) |
| **DNSTT** | `tr.theyusa.v4war.plugin.dnstt` | `dnst://`, `dnstt://` | `dnstt-client` (Go DoH / DoT / UDP DNS tüneli) |
| **Juicity** | `tr.theyusa.v4war.plugin.juicity` | `juicity://` | `juicity/juicity v0.5.0` |
| **Mieru** | `tr.theyusa.v4war.plugin.mieru` | `mieru://`, `mierus://` | `enfein/mieru/v3 v3.41.0` |
| **NaiveProxy** | `tr.theyusa.v4war.plugin.naive` | `naive://`, `naive+https://`, `naive+quic://` | `klzgrad/naiveproxy v154` |
| **MasterDNS** | `tr.theyusa.v4war.plugin.masterdns` | `masterdns://`, `stormdns://` | `MasterDnsVPN` |
| **SlipNet** | `tr.theyusa.v4war.plugin.slipnet` | `slipnet://`, `slipnet-enc://`, `slipnet-bundle-enc://` | `slipstream-rust` |

- **Uygulama İçi SHA-256 İndirici ve Sabit İmza (`oss`):** **Eklentiyi İndir** veya **Güncelle** düğmesine basıldığında `plugins-manifest.json` içindeki boyut, SHA-256 ve paket kimliği doğrulanarak Shizuku veya Sistem Yükleyicisiyle kurulur (`fdroid` sürümünde tarayıcıda GitHub Releases açılır).
- **Otomatik Seçici ve Zincir Kuralları:** **Otomatik Seçici** kurulu olmayan eklentileri ve dinamik `Tor` profillerini otomatik ayıklar; **Proxy Zinciri** ise yerel SOCKS5 eklentilerini yalnızca giriş adımı (`index 0`) olarak kabul eder.

## Abonelikler ve içe aktarma biçimleri

- **Grup Seçerek İçe Aktarma (`ImportGroupPicker`)** — Bağlantı, QR kod veya dosya eklerken profilleri Varsayılan gruba, Mevcut gruba veya yeni bir gruba alabilirsiniz.
- **Desteklenen Biçimler** — Standart paylaşım linkleri, **Sing-box JSON**, **v2rayN**, **Shadowsocks (SIP008)**, **Clash** çıkışları, **`.ovpn`** profilleri ve **Happ** yönlendirme kuralları.
- **Özel Abonelik SNI ve Deep Link'ler** — Abonelik bazlı TLS SNI ezme ile `sn://` / `throne://` şemalarını destekler.

## İlgili rehberler

- [Yerel abonelik ayarları](/docs/subscription-overrides)
- [WARP uç noktaları ve dışa aktarma](/docs/warp-endpoints)
