---
title: AdBlock, Yedekleme, Günlükler ve Sorun Giderme
description: AdBlock ve DNS Koruması (103 filtre listesi), şifreli .v4wbackup & WebDAV senkronizasyonu, çok çekirdekli günlükler ve sorun giderme rehberi.
order: 12
group: advanced
---

# AdBlock, Yedekleme, Günlükler ve Sorun Giderme

## PCAP · V4War 3.1.2

Çekirdek ayarlarında PCAP kaydını açın, sorunu bir kez tekrarlayıp kaydı durdurun. Dosya hassas veri içerebilir. Hatanın saatini profilin geçmiş ve kalite bilgileriyle karşılaştırın.

## AdBlock ve DNS Koruması

Yan çekmeceden **AdBlock** bölümünü açarak V4War içinde sistem geneli DNS ve alan adı filtrelemeyi etkinleştirin:

- **103 Filtre Listesi (414.000+ Kural)** — **AdGuard Base / Mobile Ads**, **EasyList** ve **Hagezi** listelerini arama, kategori filtreleri ve **Şimdi Güncelle** senkronizasyonuyla hazır olarak sunar.
- **Genel Bakış ve Telemetri** — Toplam engellenen sorguları, aktif kural sayısını, beyaz listeyi, **24S / 7G / 30G DNS Etkinliği** grafiğini ve uygulama bazlı bypass listesini yönetin.

![V4War AdBlock Genel Bakış](../../public/screenshots/adblock-overview.webp)

![V4War AdBlock Filtre Listeleri](../../public/screenshots/adblock-filters.webp)

## Çapraz platform yedekleme ve WebDAV

Şifreli `.v4wbackup` veya eski `.thrbackup` arşivlerini dışa aktarmak veya geri yüklemek için **Araçlar → Yedekleme** sekmesini açın:

- **Parolalı Şifreleme ve Seçici Yedek** — Profilleri, yönlendirme kurallarını ve ayarları ayrı ayrı seçin; [theyusa/Throne](https://github.com/theyusa/Throne) masaüstü ile aynı WebDAV listesini paylaşın.
- **Otomatik Gizli Veri Temizliği** — `HotspotBackupSanitizer`, taşınabilir yedeklerde Hotspot/Proxy kimlik bilgilerini ve hassas anahtarları otomatik temizler.

![V4War Yedekleme ve WebDAV](../../public/screenshots/backup-webdav.webp)

## Çok çekirdekli günlükler ve sorun giderme

Yan çekmeceden **Loglar** ekranını açarak **Tümü**, **sing-box**, **Xray** ve **App** kayıtlarını seviye (`Debug`, `Info`, `Warning`, `Error`) veya regex ile filtreleyin ve güvenli tanı paketleri paylaşın.

![V4War Çok Çekirdekli Günlük Görüntüleyici](../../public/screenshots/logs-viewer.webp)

### Hızlı sorun giderme kontrol listesi

1. **VPN başlamıyor veya trafik geçmiyor:** **Araçlar → Ağ → Yerel Ping** ve **IP Sorgulama** çalıştırın, **Loglar** ekranında el sıkışma veya DNS hatalarını denetleyin.
2. **Harici eklenti veya Tor bağlantısı kesiliyor:** **Ayarlar → Protokol Eklentileri** ekranında eklentinin güncel sürümde olduğundan emin olun (`v1.1.1+` kalıcı guard dizini, keepalive ve otomatik watchdog içerir).
3. **V4War arka planda kapanıyor:** Pil optimizasyonunu **Kısıtlanmamış** yapın ve **Bildirim** iznini açık tutun.
4. **Shizuku Hotspot yeniden başlatma sonrası duruyor:** **Yerel ADB Otomatik Kurtarma** için Kablosuz Hata Ayıklama veya `adb tcpip 5555` kullanın.
5. **DNS sızıntısı devam ediyor:** **DNS Sızıntı ve Fake-IP Testi** çalıştırın, Android **Özel DNS** ayarını kapatıp **Fake-IP** + **Strict Route** seçeneklerini etkinleştirin.
