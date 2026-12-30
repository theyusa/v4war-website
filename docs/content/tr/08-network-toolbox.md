---
title: 18’i 1 Arada Ağ Araç Kutusu
description: Araçlar → Ağ altındaki STUN NAT, DNS Sızıntı, iPerf3, Traceroute, DNS Benchmark, SNI Tarayıcı, Port Tarayıcı ve GPS Konum Belirleyici rehberi.
order: 8
group: tools-appearance
---

# 18’i 1 Arada Ağ Araç Kutusu

Yan çekmeceden **Araçlar → Ağ ve Araçlar** bölümünü açarak **Paylaşım ve İzleme**, **Tanılama ve Testler**, **Sorgulama** ve **Ağ ve Sistem** başlıkları altında gruplanmış 18 yerleşik araca ulaşabilirsiniz.

![V4War Araçlar — Paylaşım ve Temel Tanılama](../../public/screenshots/tools-network.webp)

![V4War Araçlar — Benchmark, Tarayıcılar, Sorgu ve Sistem](../../public/screenshots/tools-network-more.webp)

## WARP · V4War 3.1.2

Desteklenen profilin düzenleyicisinden uç nokta seçiciyi açın. Sonuçları aynı ağda karşılaştırın ve sunucu değiştirmeden önce profilin kalite geçmişini inceleyin.

## Paylaşım ve İzleme

| Araç | Neyi İnceler | Öne Çıkanlar |
|---|---|---|
| **Hotspot ve Proxy Paylaşımı** | VPN paylaşımı ve LAN proxy | Wi-Fi, USB RNDIS & Bluetooth PAN üzerinden Auto / Shizuku TUN / Root iptables / LAN Proxy |
| **Trafik Kullanımı** | Anlık hız ve kota analizi | Canlı tünel hızı, oturum / uygulama UID / cihaz toplamları, görsel trafik çubukları ve profil geçmişi |

## Tanılama ve Testler

| Araç | Neyi İnceler | Öne Çıkanlar |
|---|---|---|
| **DNS Sızıntı ve Fake-IP Testi** | DNS ve yönlendirme yalıtımı | Genel çıkış IP'si ile DNS çözücü çıkışını kıyaslar, Fake-IP (`198.18.0.0/15`) ve Sistem Özel DNS'i denetler |
| **STUN NAT Davranış Keşfi** | Saf Kotlin RFC 5389 / 5780 | NAT Mapping & Filtering tipini (Open, Full-Cone, Symmetric) ve RTT/jitter/kayıp oranını ölçer |
| **Yerel Ping** | `TCP`, `UDP` ve `ICMP` gecikme | Canlı RTT zaman çizelgesi, min/ort/maks, jitter, paket kaybı ve doğrudan fiziksel ağ atlama anahtarı |
| **Bağlantı Testi** | Servis ve bölge erişim testi | 24+ **Yapay Zeka** (ChatGPT, Claude, Gemini, Grok), **Yayın** (Netflix, YouTube, Disney+), **Sosyal** ve **Geliştirici** platformu |
| **Traceroute** | Çoklu atlama ağ yolu | Ara yönlendiricileri, atlama başına RTT gecikmelerini ve ASN/konum bilgilerini gösterir |
| **iPerf3** | TCP ve UDP bant genişliği & jitter | Paralel akışlar ve ters indirme desteğiyle yerleşik `iperf3` istemcisi |
| **DNS Benchmark** | Çözümleyici hız sıralaması | DoH, DoT, DoQ ve UDP DNS sunucularını eşzamanlı kıyaslar ve en hızlıya göre sıralar |
| **SNI Zero-Rating Tarayıcı** | TLS/HTTPS SNI erişilebilirliği | Operatör ağlarında CDN-fronted veya sıfır ücretli (zero-rated) alan adlarını tespit etmek için SNI taraması yapar |
| **Port Tarayıcı** | Hızlı eşzamanlı TCP yoklaması | Yaygın servis önayarlarını veya özel başlangıç–bitiş port aralıklarını tarar |
| **DNS çözümleyici taraması** | Çözümleyici uyumluluğu | DNSTT, SlipNet ve MasterDNS |
| **WARP uç noktası bulucu** | Gecikme karşılaştırması | [Profilde seçim](/docs/warp-endpoints) |

## Sorgulama & Ağ ve Sistem

| Araç | Neyi İnceler | Öne Çıkanlar |
|---|---|---|
| **IP Sorgulama** | Proxy vs Doğrudan çıkış kıyası | Proxy Çıkışı ile Doğrudan Fiziksel Çıkış IP'sini, ASN, ISS, ülke ve saat dilimini yan yana inceler |
| **DNS Sorgulama** | Çoklu çözücü kayıt sorgusu | Çekirdek, Sistem, UDP, DoH veya DoT üzerinden `A`, `AAAA`, `CNAME`, `HTTPS`, `TXT`, `MX`, `NS` ve `PTR` |
| **Hücresel Ağ Menüsü** | Android radyo ve ağ bandı | Modern/klasik `RadioInfo` tanılama ekranı ve LTE / NR 5G sabitleme |
| **Ağ Arayüzleri** | Çekirdek ağ arayüzleri ve DNS | `tun0`, `wlan0`, `wlan1`, `rndis0`, IPv4/IPv6 önekleri, MTU, MAC, rotalar ve Sistem DNS |
| **GPS Konum Belirleyici** | Canlı GNSS ve ağ koordinatları | Enlem/boylam, doğruluk, yükseklik, yön ve konum sağlayıcısını gösterir |

## Önerilen tanılama sırası

1. Proxy çıkışınızın fiziksel ISS IP'nizden ayrıldığını doğrulamak için **IP Sorgulama** çalıştırın.
2. Siteler hâlâ ISS DNS'inizi görüyorsa **DNS Sızıntı ve Fake-IP Testi** ile sızıntı olup olmadığını kontrol edin.
3. AI/yayın servislerini ve en hızlı DNS sunucularını ölçmek için **Bağlantı Testi** ve **DNS Benchmark** çalıştırın.
4. Kısıtlı operatör hatlarında ince ayar veya bant genişliği ölçümü için **SNI Zero-Rating Tarayıcı**, **Traceroute** ve **iPerf3** kullanın.

## İlgili rehberler

- [WARP uç noktaları ve dışa aktarma](/docs/warp-endpoints)
