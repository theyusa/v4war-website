---
title: Genel Bakış
description: V4War for Android nedir, V4WarCore nasıl çalışır ve upstream üzerine neler ekler?
order: 1
group: get-started
---

# Genel Bakış

**V4War for Android**, [throneproj/ThroneForAndroid](https://github.com/throneproj/ThroneForAndroid) projesinin birleşik **`V4WarCore`** (**Sing-box** + **Xray-core**) çekirdekleri üzerinde geliştirilen, **GNU GPL-3.0** lisanslı ve F-Droid uyumlu gelişmiş bir çatalıdır (fork).

Günlük otomatik upstream senkronizasyonunun üzerine; sansüre dayanıklı çekirdek uzantıları, modüler protokol eklentileri, mobil ağ paylaşımı ve 16 araçlı kapsamlı ağ tanılama paketi sunar.

![V4War Kompakt Bento Ana Ekran](../../public/screenshots/home-screen.webp)

## V4War 3.1.2

Ayarlar içinde arama yapabilirsiniz. Profil kartları protokol, çekirdek ve güvenlik türünü ayrı gösterir. Grup kartlarından protokolleri ve etkin yerel tercihleri kontrol edebilirsiniz.

## V4War'ın sunduğu başlıca farklar

- **Kompakt Bento Ana Ekran ve IP Gizleme** — Canlı hız, CPU/RAM/Bağlantı grafikleri, aktif profile özel trafik halkası, tek dokunuşlu STUN/DNS/Erişim hızlı testleri ve Ağ kartındaki **göz ikonu** ile çıkış/yerel IP gizleme.
- **Harici Protokol Eklentileri (`theyusa/v4war-plugins`)** — Ana APK'yı hafif ve %100 F-Droid uyumlu tutarak 7 gerçek çoklu-ABI motoru (**Tor**, **DNSTT**, **Juicity**, **Mieru**, **NaiveProxy**, **MasterDNS**, **SlipNet**) uygulama içi SHA-256 doğrulamalı ve kalıcı imza anahtarlı OTA güncellemelerle (`oss`) sunar.
- **AdBlock ve DNS Koruması** — **103 filtre listesi** (414.000+ kural), beyaz liste yönetimi, 24S/7G/30G DNS etkinlik grafiği ve uygulama bazlı bypass kontrolleri.
- **16'sı 1 Arada Ağ Araç Kutusu** — **Araçlar → Ağ ve Araçlar** altında RFC 5389/5780 STUN NAT keşfi, DNS Sızıntı ve Fake-IP testi, çift çıkışlı IP Sorgulama, DNS Lookup, Yerel Ping, Bağlantı Testi, Traceroute, iPerf3, DNS Benchmark, SNI Zero-Rating Tarayıcı, Port Tarayıcı, Canlı Ağ Arayüzleri, Trafik Kullanımı, Hücresel Radyo Menüsü, Hotspot Paylaşım ve GPS Konum Belirleyici.
- **Hotspot ve Proxy Paylaşım Paketi** — Aktif VPN tünelinizi **Wi-Fi Hotspot**, **USB RNDIS** veya **Bluetooth PAN** üzerinden **Auto**, **Shizuku TUN (Rootsuz UID 2000)**, **Root (`iptables`)** ya da **LAN Proxy** (`HTTP` / `SOCKS5`) ile paylaşın; [theyusa/Throne](https://github.com/theyusa/Throne) masaüstü ile sıfır ayarlı eşleşir.
- **Material 3 Expressive ve Theme Studio** — Canlı mini önizleme kartı, 5 yüzey stili (**Pure AMOLED**, **AMOLED**, **Koyu**, **Açık**, **Sistem**), Monokrom temalar (**Siyah**, **Beyaz**, **Açık Gri**), Android 12+ **Material You** ve 21+ özenle seçilmiş tema tohumu + özel HEX/RGB ayarı.

## Desteklenen platformlar ve gereksinimler

| Özellik | Değer |
|---|---|
| Minimum Android | **Android 7.0 (API 24)** |
| Hedef SDK | **Android 15 (API 35)** |
| Mimariler | `arm64-v8a`, `armeabi-v7a`, `x86_64` |
| Varyantlar (Flavors) | **`oss`** (uygulama içi güncelleyici + eklenti indirici) & **`fdroid`** (tam F-Droid uyumlu) |
| Cihaz Türleri | Telefonlar, Tabletler, **Android TV** (Kumanda / D-pad desteği) |
| Çekirdekler | **`V4WarCore`** (**Sing-box** & **Xray-core**) + İsteğe Bağlı Root `TProxy`/`Redirect` |
| Root Gereksinimi | **İsteğe Bağlı** (Shizuku TUN ve LAN Proxy rootsuz çalışır) |

## Sonraki adımlar

1. Doğru `oss` veya `fdroid` APK paketini seçmek ve doğrulamak için **[Kurulum ve Güncelleme](/docs/installation)** sayfasına geçin.
2. İlk sunucunuzu veya aboneliğinizi ekleyip bağlanmak için **[Hızlı Başlangıç](/docs/quick-start)** rehberini izleyin.
3. **[Hotspot ve Proxy Paylaşım](/docs/hotspot-share)** ve **[16'sı 1 Arada Ağ Araç Kutusu](/docs/network-toolbox)** sayfalarını inceleyin.

## İlgili rehberler

- [Kurulum ve Güncelleme](/docs/installation)
- [Hızlı Başlangıç](/docs/quick-start)
- [Yerel abonelik ayarları](/docs/subscription-overrides)
- [Bölgesel kurallar ve canlı eşleşmeler](/docs/regional-rules)
- [WARP uç noktaları ve dışa aktarma](/docs/warp-endpoints)
