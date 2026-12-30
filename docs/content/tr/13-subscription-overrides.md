---
title: Yerel abonelik ayarları
description: Sunucu listesi yenilendiğinde yerel TLS ve DNS tercihlerinizi koruyun.
order: 13
group: updates
---

# Yerel abonelik ayarları

## Tek bir grubu yapılandırın

**Gruplar → Aboneliği düzenle → Abonelik** yolunu açın. TLS Fragment, uTLS parmak izi veya uzak DNS tercihinizi kaydedin. Grup kartında etkin ayarların rozetlerini kontrol edin. V4War bu tercihleri desteklenen sing-box ve Xray profillerini oluştururken ve test ederken uygular. Sunucu kayıtları değişmez.

![Yerel abonelik ayarları](/screenshots/subscription-overrides.webp)

## Kontrol edin ve geri alın

URL testi çalıştırın. Aboneliği yenileyip aynı düğümü tekrar sınayın. Yalnızca bu grup çalışmıyorsa tercihleri tek tek varsayılana döndürün. Sağlayıcı farklı bir liste gönderiyorsa aboneliğin User-Agent ayarını da kontrol edin.
