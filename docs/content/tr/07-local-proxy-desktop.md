---
title: Yerel Proxy, Otomatik Bağlan ve Paylaşım
description: Shizuku veya Root olmadan HTTP/SOCKS5 üzerinden VPN paylaşımı, masaüstü Throne eşleşmesi, bağlı cihazlar ve loglar.
order: 7
group: hotspot
---

# Yerel Proxy, Otomatik Bağlan ve Paylaşım

Root veya Shizuku bulunmayan cihazlarda bile **Local Proxy** sekmesi sayesinde aynı Wi-Fi veya Hotspot ağındaki cihazlar telefonunuzun VPN tünelini kullanabilir.

## LAN · V4War 3.1.2

Ağ değiştiğinde bilgisayar bağlanmıyorsa yeni Wi-Fi adresini kopyalayın. Port ve parolayı kontrol edin. İşiniz bitince dinleyiciyi kapatın.

## LAN Proxy Inbound (HTTP / SOCKS5)

![V4War Hotspot ve Proxy Paylaşımı — Local Proxy sekmesi](../../public/screenshots/hotspot-local-proxy.webp)

1. **Ağ paylaşımı → Proxy → Proxy paylaş** sekmesini açın.
2. **Port ve kimlik → Düzenle** ile portu ve giriş bilgilerini ayarlayın. Varsayılan port `2080`.
3. **Başlat** düğmesine dokunun. İkinci cihazdaki HTTP veya SOCKS5 istemcisinde aynı portu ve giriş bilgilerini kullanın.

## Auto Connect (Hotspot Gateway) ve Masaüstü Eşleşmesi

![V4War Hotspot ve Proxy Paylaşımı — Proxy’ye bağlan sekmesi](../../public/screenshots/hotspot-auto-connect.webp)

**Proxy → Proxy’ye bağlan** ile IP veya port yazmadan Wi-Fi ağ geçidini otomatik olarak SOCKS5 sunucusu şeklinde kullanabilirsiniz:

- **Telefon → Masaüstü ([theyusa/Throne](https://github.com/theyusa/Throne)):** Windows veya Linux bilgisayarınızı telefonunuzun hotspot ağına bağlayın ve masaüstü ayarlarından **Settings → Basic Settings → Hotspot Ağ Geçidi** seçeneğini açın. Throne telefonu otomatik bulur.
- **Telefon → Telefon (V4War İstemcisi):** İkinci Android cihazda **Proxy → Proxy’ye bağlan** anahtarını açıp **Configure** ile hotspot ağ geçidine otomatik bağlanın.

## Bağlantı yolunu seçme

**Paylaş → Paylaşım yolu** satırını genişletin. Cihazın desteklediği kanalı seçin ve Proxy sekmesinde **Telefon Hotspot** veya **Wi-Fi LAN** bağlantı bilgisini kontrol edin.

![Paylaşım yolu ve kanal seçimi](../../public/screenshots/hotspot-share-info.webp)

## Bağlı Cihazlar ve Tanılama Logları

![V4War Hotspot ve Proxy Paylaşımı — Devices sekmesi](../../public/screenshots/hotspot-devices.webp)

- **Devices** — `TetherWatchService`, Clash API (`/connections`) verileri ile çekirdek ARP tablosunu birleştirerek bağlı hotspot ve LAN istemcilerini canlı listeler.

![V4War Hotspot ve Proxy Paylaşımı — Logs sekmesi](../../public/screenshots/hotspot-logs.webp)

- **Logs** — Shizuku UserService, Root kabuk, `hev-socks5-tunnel` ve Zero-Rating koruma olaylarını kaydetmek için **Diagnostic Logs** anahtarını açın; **Actions** ve **Filter** ile kayıtları inceleyin.
