export const languages = { en: 'English', tr: 'Türkçe', ru: 'Русский', zh: '简体中文', fa: 'فارسی' }
export type Locale = keyof typeof languages

export interface HotspotBackend {
  id: 'auto' | 'shizuku' | 'root' | 'lan'
  name: Record<Locale, string>
  privilege: Record<Locale, string>
  architecture: string
  summary: Record<Locale, string>
  highlights: Record<Locale, string[]>
}

export interface ToolboxItem {
  id: string
  title: Record<Locale, string>
  badge: string
  summary: Record<Locale, string>
  specs: Record<Locale, string[]>
  sampleOutput: {
    label: string
    lines: string[]
  }
}

export interface ProtocolItem {
  name: string
  category: 'proxy' | 'quic' | 'tunnel' | 'dns' | 'smart'
  badge?: string
}

export interface FaqItem {
  q: Record<Locale, string>
  a: Record<Locale, string>
}

export interface ScreenshotShowcaseItem {
  id: string
  file: string
  title: Record<Locale, string>
  caption: Record<Locale, string>
  docRoute: string
}

export const SCREENSHOT_SHOWCASE: ScreenshotShowcaseItem[] = [
  {
    id: 'home',
    file: 'screenshots/home-screen.webp',
    title: { ru: "Главный экран", zh: "主屏幕", fa: "صفحهٔ اصلی", en: 'Compact Bento Home', tr: 'Kompakt Bento Ana Ekran' },
    caption: {
      ru: "Скорость, нагрузка и подключения в реальном времени.",
      zh: "实时查看速度、资源占用和连接。",
      fa: "سرعت، مصرف منابع و اتصال‌های زنده.",
      en: 'Live speed, CPU/RAM/Connections sparklines, IP privacy toggle, quick diagnostics & status dock.',
      tr: 'Canlı hız, CPU/RAM/Bağlantı grafikleri, IP gizleme, hızlı tanı testleri ve durum kartı.',
    },
    docRoute: '/docs/overview',
  },
  {
    id: 'profiles',
    file: 'screenshots/profiles-list.webp',
    title: { ru: "Профили", zh: "配置列表", fa: "پروفایل‌ها", en: 'Profiles & Unlock Checks', tr: 'Profiller ve Kilit Kontrolleri' },
    caption: {
      ru: "Проверка задержки и доступности сервисов.",
      zh: "检查延迟和服务可用性。",
      fa: "بررسی تأخیر و دسترسی به سرویس‌ها.",
      en: 'Unified Sing-box & Xray profiles with latency pills, traffic totals & streaming/AI badges.',
      tr: 'Gecikme rozetleri, trafik sayaçları ve yayın/AI kilit simgeleriyle Sing-box & Xray profilleri.',
    },
    docRoute: '/docs/protocols-subscriptions',
  },
  {
    id: 'plugins',
    file: 'screenshots/protocol-plugins.webp',
    title: { ru: "Плагины протоколов", zh: "协议插件", fa: "افزونه‌های پروتکل", en: 'Protocol Plugins (7 Engines)', tr: 'Protokol Eklentileri (7 Motor)' },
    caption: {
      ru: "Дополнительные модули Tor, DNSTT и NaiveProxy.",
      zh: "按需使用 Tor、DNSTT 和 NaiveProxy 模块。",
      fa: "ماژول‌های اختیاری Tor، DNSTT و NaiveProxy.",
      en: 'F-Droid-friendly modular Tor, DNSTT, Juicity, Mieru, NaiveProxy, MasterDNS & SlipNet APKs with SHA-256 OTA.',
      tr: 'F-Droid uyumlu modüler Tor, DNSTT, Juicity, Mieru, NaiveProxy, MasterDNS ve SlipNet eklentileri + SHA-256 OTA.',
    },
    docRoute: '/docs/protocols-subscriptions',
  },
  {
    id: 'adblock',
    file: 'screenshots/adblock-overview.webp',
    title: { ru: "Блокировка рекламы", zh: "广告拦截", fa: "مسدودسازی تبلیغات", en: 'AdBlock & DNS Guard', tr: 'AdBlock ve DNS Koruması' },
    caption: {
      ru: "Статистика заблокированных запросов DNS.",
      zh: "查看拦截的 DNS 查询统计。",
      fa: "آمار درخواست‌های مسدودشدهٔ DNS.",
      en: '414,000+ active rules, live blocked query stats, whitelist manager & 24H/7D/30D DNS charts.',
      tr: '414.000+ aktif kural, engellenen sorgu istatistikleri, beyaz liste ve 24S/7G/30G DNS grafikleri.',
    },
    docRoute: '/docs/backup-troubleshooting',
  },
  {
    id: 'adblock-filters',
    file: 'screenshots/adblock-filters.webp',
    title: { ru: "Списки фильтров", zh: "过滤列表", fa: "فهرست فیلترها", en: '103 Filter Lists', tr: '103 Filtre Listesi' },
    caption: {
      ru: "Подборки AdGuard, EasyList и Hagezi.",
      zh: "选择 AdGuard、EasyList 和 Hagezi 规则。",
      fa: "انتخاب از AdGuard، EasyList و Hagezi.",
      en: 'Built-in AdGuard, EasyList & Hagezi filter catalog with search, category chips & custom rules.',
      tr: 'Arama, kategori filtreleri ve özel kurallarla yerleşik AdGuard, EasyList ve Hagezi kataloğu.',
    },
    docRoute: '/docs/backup-troubleshooting',
  },
  {
    id: 'tools',
    file: 'screenshots/tools-network.webp',
    title: { ru: "Сетевые инструменты", zh: "网络工具", fa: "ابزارهای شبکه", en: '18-in-1 Network Toolbox', tr: '18’i 1 Arada Ağ Araçları' },
    caption: {
      ru: "Тесты DNS, NAT и скорости.",
      zh: "测试 DNS、NAT 和速度。",
      fa: "آزمون DNS، NAT و سرعت.",
      en: 'Hotspot Share, Traffic Usage, DNS Leak, STUN NAT, Local Ping, Connectivity Test, Traceroute & iPerf3.',
      tr: 'Hotspot Paylaşım, Trafik, DNS Sızıntı, STUN NAT, Yerel Ping, Bağlantı Testi, Traceroute ve iPerf3.',
    },
    docRoute: '/docs/network-toolbox',
  },
  {
    id: 'tools-more',
    file: 'screenshots/tools-network-more.webp',
    title: { ru: "DNS, SNI и GPS", zh: "DNS、SNI 和 GPS", fa: "DNS، SNI و GPS", en: 'DNS Benchmark, SNI & GPS', tr: 'DNS Benchmark, SNI ve GPS' },
    caption: {
      ru: "Сравнение DNS и данные геолокации.",
      zh: "比较 DNS 延迟并查看定位信息。",
      fa: "مقایسهٔ DNS و اطلاعات مکان.",
      en: 'DNS Latency Benchmark, SNI Zero-Rating Scanner, Port Scanner, IP/DNS Lookup, Radio & GPS Locator.',
      tr: 'DNS Benchmark, SNI Zero-Rating Tarayıcı, Port Tarayıcı, IP/DNS Sorgu, Radyo ve GPS Konum Belirleyici.',
    },
    docRoute: '/docs/network-toolbox',
  },
  {
    id: 'logs',
    file: 'screenshots/logs-viewer.webp',
    title: { ru: "Журналы", zh: "日志", fa: "گزارش‌ها", en: 'Multi-Core Log Viewer', tr: 'Çok Çekirdekli Günlükler' },
    caption: {
      ru: "Фильтры по ядру и важности.",
      zh: "按核心和级别筛选。",
      fa: "فیلتر براساس هسته و سطح.",
      en: 'Filter All / sing-box / Xray / App logs by severity or regex and share sanitized crash bundles.',
      tr: 'Tümü / sing-box / Xray / Uygulama günlüklerini seviye veya regex ile filtreleyin.',
    },
    docRoute: '/docs/backup-troubleshooting',
  },
  {
    id: 'appearance',
    file: 'screenshots/appearance-theme-studio.webp',
    title: { ru: "Студия тем", zh: "主题工作室", fa: "کارگاه پوسته", en: 'Theme Studio (M3 Expressive)', tr: 'Theme Studio (M3 Expressive)' },
    caption: {
      ru: "Палитры, фон и предпросмотр.",
      zh: "配色、背景和预览。",
      fa: "رنگ‌ها، پس‌زمینه و پیش‌نمایش.",
      en: 'Live Preview card, Surface Styles, Monochrome Themes, Custom Palettes & Material Original.',
      tr: 'Canlı Önizleme kartı, Yüzey Stilleri, Monokrom Temalar, Özel Paletler ve Material Original.',
    },
    docRoute: '/docs/appearance-theme-studio',
  },
  {
    id: 'hotspot',
    file: 'screenshots/hotspot-share.webp',
    title: { ru: "Раздача через Shizuku", zh: "Shizuku 共享", fa: "اشتراک با Shizuku", en: 'Hotspot Share (Shizuku TUN)', tr: 'Hotspot Paylaşım (Shizuku TUN)' },
    caption: {
      ru: "Раздача через TUN без root.",
      zh: "通过 TUN 免 Root 共享。",
      fa: "اشتراک با TUN بدون روت.",
      en: 'Rootless UID 2000 transparent TUN over Wi-Fi, USB RNDIS & Bluetooth with Fail-Closed guard.',
      tr: 'Wi-Fi, USB RNDIS ve Bluetooth üzerinde rootsuz UID 2000 şeffaf TUN ve sızıntı koruması.',
    },
    docRoute: '/docs/hotspot-share',
  },
  {
    id: 'local-proxy',
    file: 'screenshots/hotspot-local-proxy.webp',
    title: { ru: "Прокси и автоподключение", zh: "代理与自动连接", fa: "پروکسی و اتصال خودکار", en: 'LAN Proxy & Auto Connect', tr: 'LAN Proxy ve Otomatik Bağlan' },
    caption: {
      ru: "Порт, пароль и подключение ПК.",
      zh: "设置端口、密码和电脑连接。",
      fa: "درگاه، گذرواژه و اتصال رایانه.",
      en: 'Interactive LAN Proxy Start/Stop, Port & Auth, zero-config Desktop Auto Connect & Share Info.',
      tr: 'Etkileşimli LAN Proxy Başlat/Durdur, Port ve Kimlik Doğrulama, Masaüstü Oto Bağlan ve Paylaşım.',
    },
    docRoute: '/docs/local-proxy-desktop',
  },
  {
    id: 'backup',
    file: 'screenshots/backup-webdav.webp',
    title: { ru: "Копии и WebDAV", zh: "备份与 WebDAV", fa: "پشتیبان و WebDAV", en: 'Encrypted Backup & WebDAV', tr: 'Şifreli Yedekleme ve WebDAV' },
    caption: {
      ru: "Зашифрованные архивы .v4wbackup.",
      zh: "加密的 .v4wbackup 文件。",
      fa: "بایگانی رمزدار ‎.v4wbackup.",
      en: 'Password-protected .v4wbackup & legacy .thrbackup archives synced safely via WebDAV.',
      tr: 'Parola korumalı .v4wbackup ve .thrbackup arşivleri ile güvenli WebDAV senkronizasyonu.',
    },
    docRoute: '/docs/backup-troubleshooting',
  },
]

export const SITE_COPY = {
  nav: {
    home: { ru: "Главная", zh: "首页", fa: "خانه", en: 'Home', tr: 'Ana Sayfa' },
    docs: { ru: "Гиды", zh: "文档", fa: "راهنما", en: 'Docs', tr: 'Dokümanlar' },
    studio: { ru: "Темы", zh: "主题", fa: "پوسته‌ها", en: 'Theme Studio', tr: 'Theme Studio' },
    explore: { ru: "Обзор", zh: "探索", fa: "کاوش", en: 'Explore Lab', tr: 'Özellik Lab' },
    hotspot: { ru: "Раздача", zh: "热点共享", fa: "اشتراک", en: 'Hotspot Share', tr: 'Hotspot Paylaşım' },
    toolbox: { ru: "Инструменты", zh: "网络工具", fa: "ابزارها", en: 'Network Toolbox', tr: 'Ağ Araçları' },
    protocols: { ru: "Протоколы", zh: "协议", fa: "پروتکل‌ها", en: 'Protocols', tr: 'Protokoller' },
    download: { ru: "Скачать", zh: "下载", fa: "دانلود", en: 'Download', tr: 'İndir' },
  },
  hero: {
    eyebrow: {
      ru: "sing-box и Xray · GPL-3.0",
      zh: "sing-box 与 Xray · GPL-3.0",
      fa: "sing-box و Xray · GPL-3.0",
      en: 'Sing-box & Xray Core · Open Source GPL-3.0',
      tr: 'Sing-box & Xray Çekirdeği · Açık Kaynak GPL-3.0',
    },
    titlePrefix: {
      ru: "VPN и прокси",
      zh: "Android 上的",
      fa: "VPN و پروکسی",
      en: 'VPN & proxy',
      tr: 'Android için',
    },
    titleHighlight: {
      ru: "для Android",
      zh: "VPN 与代理",
      fa: "برای اندروید",
      en: 'for Android',
      tr: 'VPN ve proxy',
    },
    description: {
      ru: "Импортируйте подписку, выберите маршрут для каждого приложения и раздавайте подключение с телефона.",
      zh: "导入订阅，为不同应用分配路由，或将手机连接共享给电脑。",
      fa: "اشتراک را وارد کنید، مسیر هر برنامه را تعیین کنید و اتصال گوشی را با رایانه به اشتراک بگذارید.",
      en: 'Import a subscription, choose a route for each app and share your connection with a laptop.',
      tr: 'Aboneliğinizi içe aktarın, her uygulamanın hangi bağlantıyı kullanacağını seçin ve bağlantınızı bilgisayarınızla paylaşın.',
    },
    ctaPrimary: {
      ru: "Скачать APK",
      zh: "下载 APK",
      fa: "دانلود APK",
      en: 'Download APK',
      tr: 'APK İndir',
    },
    ctaDocs: {
      ru: "Руководство",
      zh: "阅读文档",
      fa: "مطالعهٔ راهنما",
      en: 'Read Docs',
      tr: 'Dokümanları Oku',
    },
    ctaSecondary: {
      ru: "Настроить тему",
      zh: "定制主题",
      fa: "تنظیم پوسته",
      en: 'Open Theme Studio',
      tr: 'Theme Studio Aç',
    },
    ctaGithub: {
      ru: "GitHub",
      zh: "GitHub",
      fa: "GitHub",
      en: 'GitHub',
      tr: 'GitHub',
    },
    metrics: [
      { value: '31+', label: { ru: "Протоколы", zh: "协议与插件", fa: "پروتکل‌ها", en: 'Protocols & Plugins', tr: 'Protokol ve Eklenti' } },
      { value: '18', label: { ru: "Диагностика", zh: "诊断工具", fa: "ابزار عیب‌یابی", en: 'Diagnostic Toolbox', tr: 'Ağ Tanılama Aracı' } },
      { value: '7', label: { ru: "Плагины", zh: "多架构插件", fa: "افزونه‌ها", en: 'Multi-ABI Plugins', tr: 'Çoklu-ABI Eklenti' } },
      { value: 'UID 2000', label: { ru: "Без root", zh: "免 Root 共享", fa: "بدون روت", en: 'Rootless Shizuku TUN', tr: 'Rootsuz Shizuku TUN' } },
    ],
    phoneTabLive: { ru: "Демо", zh: "交互预览", fa: "پیش‌نمایش", en: 'Live App UI', tr: 'Canlı Arayüz' },
    phoneTabShot: { ru: "Снимки", zh: "应用截图", fa: "تصاویر", en: 'Real Screens', tr: 'Gerçek Ekranlar' },
    phoneMockup: {
      coreSubtitle: { ru: "sing-box · Фрагментация TLS", zh: "sing-box · TLS 分片已开启", fa: "sing-box · قطعه‌بندی TLS", en: 'Sing-box Core · TLS Fragment ON', tr: 'Sing-box Çekirdeği · TLS Fragment AÇIK' },
      connectedLabel: { ru: "Подключено", zh: "已连接", fa: "متصل", en: 'Connected', tr: 'Bağlı' },
      hotspotTitle: { ru: "Раздача · Shizuku", zh: "共享 · Shizuku", fa: "اشتراک · Shizuku", en: 'Hotspot Share · Shizuku', tr: 'Hotspot Paylaşım · Shizuku' },
      hotspotSubtitle: { ru: "Wi-Fi и USB · 3 клиента", zh: "Wi-Fi 和 USB · 3 台设备", fa: "Wi-Fi و USB · ۳ دستگاه", en: 'Wi-Fi + USB RNDIS · 3 clients', tr: 'Wi-Fi + USB RNDIS · 3 istemci' },
      scrollHint: { ru: "Снимки V4War · Pure AMOLED", zh: "V4War 纯黑模式截图", fa: "تصاویر V4War · Pure AMOLED", en: 'Real V4War Pure AMOLED Screens · Metadata Stripped', tr: 'Gerçek V4War Saf AMOLED Ekranları · EXIF Temiz' },
    },
  },
  pillars: {
    eyebrow: { ru: "Разделы", zh: "功能导航", fa: "بخش‌ها", en: 'V4War guide', tr: 'V4War rehberi' },
    title: {
      ru: "С чего начать?",
      zh: "从哪里开始？",
      fa: "از کجا شروع کنم؟",
      en: 'Where would you like to start?',
      tr: 'Nereden başlamak istersiniz?',
    },
    subtitle: {
      ru: "Выберите задачу или изучите приложение по снимкам экрана.",
      zh: "选择要完成的任务，或从截图进入相应指南。",
      fa: "کار مورد نظر را انتخاب کنید یا با تصاویر برنامه آشنا شوید.",
      en: 'Pick a task or open a guide from an app screenshot.',
      tr: 'Bir konu seçin veya ekran görüntüsünden ilgili rehberi açın.',
    },
    cards: [
      {
        id: 'docs',
        badge: 'EN · TR · RU · ZH · FA',
        title: { ru: "Пошаговые инструкции", zh: "分步指南", fa: "راهنمای گام‌به‌گام", en: 'Step-by-Step Documentation', tr: 'Adım Adım Dokümantasyon' },
        desc: {
          ru: "От первого подключения до правил DNS и раздачи.",
          zh: "从首次连接到 DNS 规则和热点共享。",
          fa: "از اولین اتصال تا قواعد DNS و اشتراک اینترنت.",
          en: 'Connect your first profile, configure DNS and troubleshoot routing.',
          tr: 'İlk profilinizi bağlayın, DNS ayarlarını yapın ve yönlendirme sorunlarını çözün.',
        },
        cta: { ru: "Читать", zh: "浏览文档", fa: "مطالعه", en: 'Browse Docs', tr: 'Dokümanlara Git' },
        route: '/docs/overview',
      },
      {
        id: 'studio',
        badge: 'Material 3',
        title: { ru: "Студия тем", zh: "主题工作室", fa: "کارگاه پوسته", en: 'Interactive Theme Studio', tr: 'Etkileşimli Theme Studio' },
        desc: {
          ru: "Примерьте цвета и режимы экрана.",
          zh: "预览配色与明暗模式。",
          fa: "رنگ‌ها و حالت‌های نمایش را امتحان کنید.",
          en: 'Test the exact V4War Appearance screen: Live Preview card, Pure AMOLED / AMOLED / Dark / Light / System, Monochrome Themes, and 22+ Seed Colors.',
          tr: 'Gerçek V4War Görünüm ekranını birebir test edin: Canlı Önizleme, Pure AMOLED / AMOLED / Koyu / Açık / Sistem, Monokrom Temalar ve 22+ Tohum Rengi.',
        },
        cta: { ru: "Выбрать тему", zh: "预览主题", fa: "انتخاب پوسته", en: 'Launch Studio', tr: 'Studio’yu Aç' },
        route: '/theme-studio',
      },
      {
        id: 'explore',
        badge: 'sing-box · Xray',
        title: { ru: "Сеть и протоколы", zh: "网络与协议", fa: "شبکه و پروتکل‌ها", en: 'Hotspot, Toolbox & Protocols Lab', tr: 'Hotspot, Ağ Araçları ve Protokol Lab' },
        desc: {
          ru: "Сравните режимы раздачи и изучите инструменты.",
          zh: "比较共享模式，了解网络工具。",
          fa: "حالت‌های اشتراک و ابزارها را مقایسه کنید.",
          en: 'Compare Auto, Shizuku TUN, Root iptables & LAN Proxy backends, inspect all 18 diagnostic tools, and filter 31+ native & plugin protocols.',
          tr: 'Auto, Shizuku TUN, Root iptables ve LAN Proxy motorlarını kıyaslayın, 18 ağ aracını ve 31+ yerleşik/eklenti protokolünü filtreleyin.',
        },
        cta: { ru: "Изучить", zh: "开始探索", fa: "کاوش", en: 'Open Explorer', tr: 'Laboratuvarı Aç' },
        route: '/explore',
      },
      {
        id: 'download',
        badge: 'OSS & F-DROID · SHA-256',
        title: { ru: "Сборки Android", zh: "Android 安装包", fa: "بسته‌های اندروید", en: 'Verified APKs, Plugins & Source', tr: 'Doğrulanmış APK, Eklenti ve Kaynak' },
        desc: {
          ru: "Подберите APK для вашего устройства.",
          zh: "选择适合设备的 APK。",
          fa: "بستهٔ مناسب دستگاهتان را پیدا کنید.",
          en: 'Grab arm64-v8a, armeabi-v7a, or x86_64 builds synced from GitHub Releases plus modular Tor, DNSTT, Juicity, Mieru, Naive, MasterDNS & SlipNet plugins.',
          tr: 'GitHub Releases’tan canlı çekilen arm64-v8a, armeabi-v7a ve x86_64 paketleri ile modüler Tor, DNSTT, Juicity, Mieru, Naive, MasterDNS ve SlipNet eklentilerini edinin.',
        },
        cta: { ru: "Скачать V4War", zh: "下载 V4War", fa: "دانلود V4War", en: 'Get V4War APK', tr: 'APK İndir' },
        route: '/download',
      },
    ],
  },
  gallery: {
    eyebrow: { ru: "Снимки экрана", zh: "应用截图", fa: "تصاویر برنامه", en: 'Real App Screenshots', tr: 'Gerçek Uygulama Ekranları' },
    title: {
      ru: "V4War в режиме Pure AMOLED",
      zh: "纯黑模式下的 V4War",
      fa: "نمای V4War در حالت Pure AMOLED",
      en: 'Captured Directly From V4War Pure AMOLED.',
      tr: 'Doğrudan V4War Saf AMOLED Arayüzünden.',
    },
    subtitle: {
      ru: "Нажмите на снимок, чтобы открыть инструкцию.",
      zh: "点按截图打开对应指南。",
      fa: "برای باز کردن راهنما روی تصویر بزنید.",
      en: 'Tap any screen to jump straight to its step-by-step guide in the documentation.',
      tr: 'İlgili adım adım rehbere gitmek için herhangi bir ekrana tıklayın.',
    },
    openGuide: { ru: "Инструкция", zh: "查看指南", fa: "راهنما", en: 'Read guide', tr: 'Rehberi oku' },
  },
  hotspot: {
    eyebrow: { ru: "Точка доступа и прокси", zh: "热点与代理共享", fa: "هات‌اسپات و پروکسی", en: 'Hotspot & Proxy Share Suite', tr: 'Hotspot ve Proxy Paylaşım Paketi' },
    title: {
      ru: "Раздача VPN с телефона",
      zh: "共享手机 VPN",
      fa: "اشتراک VPN گوشی",
      en: 'Share your VPN over Wi-Fi, Ethernet, USB or Bluetooth',
      tr: 'VPN bağlantınızı Wi-Fi, Ethernet, USB veya Bluetooth ile paylaşın',
    },
    subtitle: {
      ru: "Выберите режим с учётом прав доступа и типа подключения.",
      zh: "根据权限和连接类型选择共享模式。",
      fa: "با توجه به مجوز و نوع اتصال، حالت مناسب را انتخاب کنید.",
      en: 'Turn your Android device into a transparent VPN gateway for laptops, phones, and consoles. Adaptive backend selection automatically picks Root, Shizuku TUN, or LAN Proxy.',
      tr: 'Android cihazınızı bilgisayarlar, telefonlar ve konsollar için şeffaf bir VPN ağ geçidine dönüştürün. Uyarlanabilir motor Root, Shizuku TUN veya LAN Proxy arasında otomatik geçiş yapar.',
    },
    channelsTitle: { ru: "Каналы раздачи и ПК", zh: "共享方式和电脑配对", fa: "روش‌های اشتراک و رایانه", en: 'Multi-Channel Tethering & Desktop Pairing', tr: 'Çoklu Kanal ve Masaüstü Eşleşmesi' },
    channels: [
      {
        title: { ru: "Wi-Fi, USB, Ethernet и Bluetooth", zh: "Wi-Fi、USB、以太网和蓝牙", fa: "وای‌فای، USB، اترنت و بلوتوث", en: 'Wi-Fi, Ethernet, USB RNDIS & Bluetooth PAN', tr: 'Wi-Fi, Ethernet, USB RNDIS ve Bluetooth PAN' },
        desc: {
          ru: "Проверяйте маршрут каждого канала отдельно.",
          zh: "逐个查看接口的路由状态。",
          fa: "وضعیت مسیر هر رابط را جداگانه ببینید.",
          en: 'Works across mobile hotspot, USB tethering with RNDIS reset/recovery hardening, and Bluetooth PAN.',
          tr: 'Mobil erişim noktası, RNDIS sıfırlama kurtarmalı USB tethering ve Bluetooth PAN üzerinden çalışır.',
        },
      },
      {
        title: { ru: "Плитка и мониторинг", zh: "快捷开关与监控", fa: "کلید سریع و پایش", en: 'Quick Settings Tile & Live Monitor', tr: 'Hızlı Ayarlar Kutucuğu ve Canlı İzleme' },
        desc: {
          ru: "Управляйте раздачей из шторки Android.",
          zh: "通过 Android 快捷设置控制共享。",
          fa: "اشتراک را از تنظیمات سریع کنترل کنید.",
          en: 'Toggle sharing via HotspotShareTileService and inspect live client throughput via TetherWatchService + Clash API.',
          tr: 'HotspotShareTileService ile bildirim panelinden tek dokunuşla açıp kapatın; bağlı istemcileri ve anlık trafiği görün.',
        },
      },
      {
        title: { ru: "Автоподключение ПК", zh: "电脑自动连接", fa: "اتصال خودکار رایانه", en: 'Zero-Config Desktop Pairing (theyusa/Throne)', tr: 'Sıfır Ayarlı Masaüstü Eşleşmesi (theyusa/Throne)' },
        desc: {
          ru: "Соедините Windows или Linux с точкой доступа и откройте theyusa/Throne.",
          zh: "将 Windows 或 Linux 连到热点并打开 theyusa/Throne。",
          fa: "ویندوز یا لینوکس را به هات‌اسپات وصل و theyusa/Throne را باز کنید.",
          en: 'Connect your Windows/Linux PC to your phone hotspot and enable Hotspot Gateway — no IP or port typing needed.',
          tr: 'Windows/Linux bilgisayarınızda theyusa/Throne kurun, telefonun hotspotuna bağlanın ve Hotspot Ağ Geçidini açın — IP veya port yazmaya gerek yok.',
        },
      },
    ],
  },
  toolbox: {
    eyebrow: { ru: "Сетевые инструменты", zh: "网络工具", fa: "ابزارهای شبکه", en: '18-in-1 Network Toolbox', tr: '18’i 1 Arada Ağ Araç Kutusu' },
    title: {
      ru: "Диагностика сети",
      zh: "网络诊断",
      fa: "عیب‌یابی شبکه",
      en: 'Built-in Diagnostic Engines Under Tools → Network.',
      tr: 'Araçlar → Ağ Altında On Altı Yerleşik Tanılama Motoru.',
    },
    subtitle: {
      ru: "Выберите инструмент, чтобы увидеть пример результата.",
      zh: "选择工具查看示例输出。",
      fa: "برای دیدن نمونهٔ خروجی ابزاری را انتخاب کنید.",
      en: 'Verify routing integrity, detect DNS leaks, classify NAT via STUN, benchmark DNS, scan ports/SNI, run iPerf3/traceroute, and monitor traffic or GNSS coordinates in one Material 3 workspace.',
      tr: 'Yönlendirme bütünlüğünü doğrulayın, DNS sızıntılarını tespit edin, STUN ile NAT tipini ölçün, DNS kıyaslayın, port/SNI tarayın ve iPerf3, traceroute veya GPS konumu tek ekranda inceleyin.',
    },
  },
  studio: {
    eyebrow: { ru: "Material 3 · Студия тем", zh: "Material 3 · 主题工作室", fa: "Material 3 · کارگاه پوسته", en: 'Material 3 Expressive & Theme Studio', tr: 'Material 3 Expressive ve Theme Studio' },
    title: {
      ru: "Оформление V4War",
      zh: "自定义 V4War 外观",
      fa: "ظاهر V4War",
      en: 'Customize V4War',
      tr: 'V4War görünümünü kişiselleştirin',
    },
    subtitle: {
      ru: "Подберите фон и основной цвет в предпросмотре.",
      zh: "在预览中搭配背景与主题色。",
      fa: "پس‌زمینه و رنگ پایه را در پیش‌نمایش انتخاب کنید.",
      en: 'Preview surface styles, monochrome themes and custom colors.',
      tr: 'Yüzey stillerini, monokrom temaları ve özel renkleri önizleyin.',
    },
    livePreviewLabel: { ru: "Предпросмотр", zh: "实时预览", fa: "پیش‌نمایش", en: 'Live Preview', tr: 'Canlı Önizleme' },
    surfaceLabel: { ru: "Фон", zh: "背景模式", fa: "حالت نمایش", en: 'Surface Style', tr: 'Yüzey Stili' },
    monochromeLabel: { ru: "Монохром", zh: "单色主题", fa: "تک‌رنگ", en: 'Monochrome Themes', tr: 'Monokrom Temalar' },
    themeSectionLabel: { ru: "Тема", zh: "主题", fa: "پوسته", en: 'Theme', tr: 'Tema' },
    seedLabel: { ru: "Основной цвет", zh: "种子色", fa: "رنگ پایه", en: 'Seed Color', tr: 'Tohum Rengi' },
    customBtnLabel: { ru: "Свой цвет", zh: "自定义", fa: "سفارشی", en: 'Custom', tr: 'Özel' },
    tonesLabel: { ru: "Три оттенка", zh: "三级色调", fa: "سه طیف", en: 'Live 3-Tone Output', tr: 'Canlı 3 Ton Çıktısı' },
    tone1Label: { ru: "Фон", zh: "画布", fa: "زمینه", en: 'Tone 1 (Canvas)', tr: '1. Ton (Tuval)' },
    tone2Label: { ru: "Карточка", zh: "卡片", fa: "کارت", en: 'Tone 2 (Card)', tr: '2. Ton (Kart)' },
    tone3Label: { ru: "Вложение", zh: "内层", fa: "لایهٔ داخلی", en: 'Tone 3 (Nested)', tr: '3. Ton (İç Kutu)' },
    compareShotLabel: { ru: "Сравнить со снимком", zh: "与截图对比", fa: "مقایسه با تصویر", en: 'Compare with Real App Screen', tr: 'Gerçek Uygulama Ekranıyla Kıyasla' },
  },
  protocols: {
    eyebrow: { ru: "Встроенные и внешние модули", zh: "内置与外部模块", fa: "ماژول‌های داخلی و خارجی", en: 'Native & Modular Plugin Protocols', tr: 'Yerleşik ve Modüler Eklenti Protokolleri' },
    title: {
      ru: "Протоколы V4War",
      zh: "V4War 协议",
      fa: "پروتکل‌های V4War",
      en: '31+ Protocols Across V4WarCore & 7 External Plugins.',
      tr: 'V4WarCore ve 7 Harici Eklentiyle 31+ Protokol.',
    },
    subtitle: {
      ru: "Фильтруйте по названию или типу подключения.",
      zh: "按名称或连接类型筛选。",
      fa: "براساس نام یا نوع اتصال فیلتر کنید.",
      en: 'Supports Sing-box JSON, Xray (XHTTP, mKCP, FinalMask), Tailscale/Headscale, WARP MASQUE, Snell v4/v6, OpenVPN, OpenConnect, plus 7 F-Droid-friendly multi-ABI protocol plugins with in-app SHA-256 OTA updates.',
      tr: 'Sing-box JSON, Xray (XHTTP, mKCP, FinalMask), Tailscale/Headscale, WARP MASQUE, Snell v4/v6, OpenVPN, OpenConnect ve uygulama içi SHA-256 OTA güncelleyicili 7 F-Droid uyumlu çoklu-ABI protokol eklentisi.',
    },
    searchPlaceholder: {
      ru: "Найти протокол",
      zh: "搜索协议",
      fa: "جستجوی پروتکل",
      en: 'Filter protocols (e.g. VLESS, Hysteria, DNSTT, WireGuard)...',
      tr: 'Protokol ara (ör. VLESS, Hysteria, DNSTT, WireGuard)...',
    },
    emptyTitle: {
      ru: "Совпадений нет",
      zh: "未找到协议",
      fa: "نتیجه‌ای پیدا نشد",
      en: 'No matching protocols found',
      tr: 'Eşleşen protokol bulunamadı',
    },
    emptyReset: {
      ru: "Сбросить",
      zh: "重置",
      fa: "بازنشانی",
      en: 'Reset filters',
      tr: 'Filtreleri sıfırla',
    },
  },
  security: {
    eyebrow: { ru: "Ядро и обновления", zh: "核心与更新", fa: "هسته و به‌روزرسانی", en: 'Core, Security & Smart Updates', tr: 'Çekirdek, Güvenlik ve Akıllı Güncellemeler' },
    title: {
      ru: "Управление подключением",
      zh: "管理连接",
      fa: "مدیریت اتصال",
      en: 'Hardened Connectivity & Silent Shizuku Updates.',
      tr: 'Güçlendirilmiş Bağlantı ve Shizuku ile Sessiz Güncelleme.',
    },
    cards: [
      {
        title: { ru: "Фрагментация TLS", zh: "TLS 分片", fa: "قطعه‌بندی TLS", en: 'Default TLS Record Fragmentation', tr: 'Varsayılan TLS Kayıt Parçalama' },
        desc: {
          ru: "Настраивается для отдельной подписки.",
          zh: "可针对单个订阅设置。",
          fa: "برای هر اشتراک قابل تنظیم است.",
          en: 'Enabled out of the box to harden fake SNI and CDN-fronting connections against DPI inspection.',
          tr: 'Sahte SNI ve CDN fronting senaryolarında DPI engellemelerine karşı dayanıklılık için varsayılan olarak etkindir.',
        },
      },
      {
        title: { ru: "Обновление через Shizuku", zh: "通过 Shizuku 更新", fa: "به‌روزرسانی با Shizuku", en: 'Shizuku Silent Updater & Cert Pinning', tr: 'Shizuku Sessiz Güncelleyici ve İmza Doğrulama' },
        desc: {
          ru: "Проверка SHA-256 и подписи в версии OSS.",
          zh: "OSS 版检查 SHA-256 和签名。",
          fa: "بررسی SHA-256 و امضا در نسخهٔ OSS.",
          en: 'Reads v4war-update.json with SHA-256 & signing certificate pin verification, installing updates silently via UpdateUserService.',
          tr: 'v4war-update.json üzerinden SHA-256 ve imza sertifikası doğrulaması yapar; Shizuku UpdateUserService ile arka planda sessiz kurulum sağlar.',
        },
      },
      {
        title: { ru: "Плагины", zh: "协议插件", fa: "افزونه‌ها", en: 'External Protocol Plugins (7 Engines)', tr: 'Harici Protokol Eklentileri (7 Motor)' },
        desc: {
          ru: "Tor, DNSTT, Juicity, Mieru и другие.",
          zh: "Tor、DNSTT、Juicity、Mieru 等。",
          fa: "Tor، DNSTT، Juicity، Mieru و موارد دیگر.",
          en: 'Tor 0.4.9.18, DNSTT, Juicity, Mieru, NaiveProxy, MasterDNS & SlipNet ship as separate multi-ABI APKs so the main app stays F-Droid friendly, with in-app SHA-256 OTA updates.',
          tr: 'Tor 0.4.9.18, DNSTT, Juicity, Mieru, NaiveProxy, MasterDNS ve SlipNet ayrı çoklu-ABI APK olarak sunulur; F-Droid uyumludur ve uygulama içi SHA-256 OTA güncellemelerini destekler.',
        },
      },
      {
        title: { ru: "Фильтрация DNS", zh: "DNS 过滤", fa: "فیلتر DNS", en: 'AdBlock & DNS Guard (414K+ Rules)', tr: 'AdBlock ve DNS Koruması (414K+ Kural)' },
        desc: {
          ru: "Управляйте списками AdGuard, EasyList и Hagezi.",
          zh: "管理 AdGuard、EasyList 和 Hagezi 列表。",
          fa: "فهرست‌های AdGuard، EasyList و Hagezi را مدیریت کنید.",
          en: '103 curated filter lists (AdGuard, EasyList, Hagezi), whitelist rules, 24H/7D/30D DNS activity telemetry, and per-app bypass controls.',
          tr: '103 hazır filtre listesi (AdGuard, EasyList, Hagezi), beyaz liste kuralları, 24S/7G/30G DNS etkinlik grafiği ve uygulama bazlı bypass kontrolü.',
        },
      },
      {
        title: { ru: "Резервные копии", zh: "备份", fa: "پشتیبان‌گیری", en: 'Sanitized Backups & Daily Upstream Sync', tr: 'Temizlenmiş Yedekler ve Günlük Upstream Sync' },
        desc: {
          ru: "Сохраните настройки локально или на WebDAV.",
          zh: "将设置保存到本地或 WebDAV。",
          fa: "تنظیمات را محلی یا روی WebDAV ذخیره کنید.",
          en: 'Encrypted .v4wbackup & legacy .thrbackup with WebDAV sync and automatic HotspotBackupSanitizer credential stripping, plus daily automated rebase onto upstream.',
          tr: 'Şifreli .v4wbackup / .thrbackup ve WebDAV senkronizasyonu, otomatik gizli veri temizliği (HotspotBackupSanitizer) ve günlük otomatik upstream senkronizasyonu.',
        },
      },
    ],
  },
  download: {
    eyebrow: { ru: "Установка", zh: "安装 V4War", fa: "نصب V4War", en: 'Install V4War', tr: 'V4War Kurulumu' },
    title: {
      ru: "APK из GitHub Releases",
      zh: "从 GitHub Releases 下载 APK",
      fa: "دریافت APK از GitHub Releases",
      en: 'Download Verified APKs Directly From GitHub Releases.',
      tr: 'Doğrulanmış APK Dosyalarını Doğrudan GitHub Releases’tan İndirin.',
    },
    subtitle: {
      ru: "Выберите архитектуру устройства с Android 7.0 или новее.",
      zh: "按设备架构选择安装包，需 Android 7.0 以上。",
      fa: "بستهٔ مناسب معماری دستگاه با اندروید ۷ یا جدیدتر را بگیرید.",
      en: 'Automatically synced with the latest GitHub release. Pick the build matching your Android CPU architecture (Android 7.0+ / API 24–35).',
      tr: 'En güncel GitHub sürümü ile otomatik senkronize edilir. Android cihazınızın işlemci mimarisine uygun paketi seçin (Android 7.0+ / API 24–35).',
    },
    sourceTitle: { ru: "Сборка из исходников", zh: "从源码构建", fa: "ساخت از کد منبع", en: 'Build & Test From Source (JDK 17/21 · SDK 35)', tr: 'Kaynak Koddan Derleme ve Test (JDK 17/21 · SDK 35)' },
  },
  faq: {
    eyebrow: { ru: "Частые вопросы", zh: "常见问题", fa: "پرسش‌های رایج", en: 'FAQ & Credits', tr: 'Sıkça Sorulan Sorular ve Teşekkürler' },
    title: { ru: "Короткие ответы", zh: "快速解答", fa: "پاسخ‌های کوتاه", en: 'Quick Answers', tr: 'Hızlı Yanıtlar' },
  },
}

export const HOTSPOT_BACKENDS: HotspotBackend[] = [
  {
    id: 'auto',
    name: { ru: "Автовыбор", zh: "自动选择", fa: "خودکار", en: 'Auto (Adaptive)', tr: 'Otomatik (Uyarlanabilir)' },
    privilege: { ru: "По доступным правам", zh: "根据权限选择", fa: "براساس دسترسی", en: 'Adaptive Fallback', tr: 'Uyarlanabilir Geçiş' },
    architecture: 'Root → Shizuku → LAN Proxy',
    summary: {
      ru: "Режим зависит от доступных разрешений при запуске.",
      zh: "启动时根据可用权限选择共享方式。",
      fa: "روش اشتراک هنگام اجرا براساس مجوزها انتخاب می‌شود.",
      en: 'Evaluates available system privileges on start and selects the highest-transparency tethering engine without manual intervention.',
      tr: 'Başlatmada sistem yetkilerini kontrol eder ve manuel müdahale gerektirmeden en şeffaf paylaşım motorunu otomatik seçer.',
    },
    highlights: {
      ru: ["Проверьте активный режим","Следите за состоянием маршрута"],
      zh: ["检查当前模式","查看各接口路由"],
      fa: ["حالت فعال را بررسی کنید","وضعیت مسیرها را ببینید"],
      en: [
        'Seamless fallback if Root or Shizuku is temporarily unavailable',
        'Preserves client access policies across Wi-Fi, Ethernet, USB RNDIS & Bluetooth PAN',
        'Integrated into Android Quick Settings tile (HotspotShareTileService)',
      ],
      tr: [
        'Root veya Shizuku erişimi yoksa sorunsuz şekilde yedek moda geçer',
        'Wi-Fi, Ethernet, USB RNDIS ve Bluetooth PAN üzerinde kesintisiz çalışır',
        'Android Hızlı Ayarlar kutucuğu (HotspotShareTileService) ile tek tıkla kontrol',
      ],
    },
  },
  {
    id: 'shizuku',
    name: { ru: "Shizuku TUN", zh: "Shizuku TUN", fa: "Shizuku TUN", en: 'Shizuku TUN', tr: 'Shizuku TUN' },
    privilege: { ru: "Без root · UID 2000", zh: "免 Root · UID 2000", fa: "بدون روت · UID 2000", en: 'Rootless (UID 2000)', tr: 'Rootsuz (UID 2000)' },
    architecture: 'TestNetworkManager + TetheringManager + hev-socks5-tunnel',
    summary: {
      ru: "Прозрачная раздача через TUN с разрешением Shizuku.",
      zh: "授权 Shizuku 后通过 TUN 透明共享。",
      fa: "اشتراک شفاف از طریق TUN با مجوز Shizuku.",
      en: 'True transparent system-wide TUN tethering without Root. Connected phones, laptops, or consoles need zero proxy configuration.',
      tr: 'Root gerektirmeden gerçek şeffaf TUN paylaşımı. Bağlanan telefon, bilgisayar veya konsollarda hiçbir proxy ayarı yapmanız gerekmez.',
    },
    highlights: {
      ru: ["IPv4 и IPv6","Проверка состояния Shizuku"],
      zh: ["IPv4 和 IPv6","检查 Shizuku 状态"],
      fa: ["IPv4 و IPv6","بررسی وضعیت Shizuku"],
      en: [
        'Dual-stack TUN interface with upstream drift watchdog',
        'Automatic ADB 127.0.0.1:5555 watchdog revival & binder-death recovery',
        'Cross-process diagnostic log drawer for UserService & hev-socks5-tunnel',
      ],
      tr: [
        'Çift yığın (dual-stack) TUN arayüzü ve yukarı akış sapma izleyici (watchdog)',
        'ADB 127.0.0.1:5555 otomatik canlandırma ve binder ölüm kurtarma',
        'UserService ve hev-socks5-tunnel olayları için canlı Material 3 log çekmecesi',
      ],
    },
  },
  {
    id: 'root',
    name: { ru: "Root iptables", zh: "Root iptables", fa: "Root iptables", en: 'Root iptables', tr: 'Root iptables' },
    privilege: { ru: "Суперпользователь", zh: "超级用户", fa: "ابرکاربر", en: 'Superuser (libsu)', tr: 'Süper Kullanıcı (libsu)' },
    architecture: 'Custom iptables chains + RootTetherHelper',
    summary: {
      ru: "Перенаправление пакетов через системные правила iptables.",
      zh: "用系统 iptables 规则转发流量。",
      fa: "هدایت بسته‌ها با قواعد iptables سیستم.",
      en: 'Kernel-level packet forwarding with idempotent rule deduplication, IPv6 leak prevention, and configurable fail-closed safety.',
      tr: 'Tekilleştirilmiş kural yönetimi, IPv6 sızıntı koruması ve yapılandırılabilir fail-closed güvenliği ile çekirdek düzeyinde yönlendirme.',
    },
    highlights: {
      ru: ["Правила ядра","Контроль каналов раздачи"],
      zh: ["内核规则","管理共享接口"],
      fa: ["قواعد هسته","کنترل رابط‌ها"],
      en: [
        'Idempotent iptables chains prevent duplicate rules on network changes',
        'Configurable fail-closed protection on VPN drop (Block Traffic or Stop Hotspot)',
        'Automatic USB/Wi-Fi/BT tethering bring-up via RootTetherHelper',
      ],
      tr: [
        'Ağ değişikliklerinde kural çakışmasını önleyen tekilleştirilmiş iptables zincirleri',
        'VPN koptuğunda fail-closed koruma (Trafiği Engelle veya Hotspot’u Durdur)',
        'RootTetherHelper ile otomatik Wi-Fi / USB / Bluetooth tether başlatma',
      ],
    },
  },
  {
    id: 'lan',
    name: { ru: "LAN-прокси", zh: "局域网代理", fa: "پروکسی محلی", en: 'LAN Proxy', tr: 'LAN Proxy' },
    privilege: { ru: "Без привилегий", zh: "无需特权", fa: "بدون مجوز ویژه", en: 'Unprivileged', tr: 'Yetkisiz (Ek İzin Yok)' },
    architecture: 'SOCKS5 / HTTP / Mixed + UoT',
    summary: {
      ru: "Настройте прокси на принимающем устройстве.",
      zh: "在接收设备上手动配置代理。",
      fa: "پروکسی را روی دستگاه مقصد تنظیم کنید.",
      en: 'Zero-permission local socket sharing with optional credentials, UDP-over-TCP (UoT), one-tap socks5:// share links, and desktop auto-discovery.',
      tr: 'Ek sistem izni gerektirmeyen yerel port paylaşımı; isteğe bağlı parola, UoT desteği, tek tıkla socks5:// linki ve otomatik masaüstü keşfi.',
    },
    highlights: {
      ru: ["QR-код и ссылка SOCKS5","Пароль по желанию"],
      zh: ["二维码与 SOCKS5 链接","可选密码"],
      fa: ["کد QR و پیوند SOCKS5","گذرواژهٔ اختیاری"],
      en: [
        'Zero-config pairing with theyusa/Throne desktop Hotspot Gateway',
        'Live client list & bandwidth via Clash API (/connections) + kernel ARP',
        'One-tap QR & socks5:// URI export with credential sanitization in backups',
      ],
      tr: [
        'theyusa/Throne masaüstü Hotspot Ağ Geçidi ile sıfır ayarlı eşleşme',
        'Clash API (/connections) + çekirdek ARP ile canlı istemci ve hız takibi',
        'Tek tıkla QR ve socks5:// dışa aktarma, yedeklerde otomatik parola temizliği',
      ],
    },
  },
]

export const TOOLBOX_ITEMS: ToolboxItem[] = [
  {
    id: 'hotspot',
    title: { ru: "Раздача", zh: "热点共享", fa: "اشتراک اینترنت", en: 'Hotspot & Proxy Share', tr: 'Hotspot ve Proxy Paylaşım' },
    badge: 'TUN / LAN',
    summary: {
      ru: "Сравнение режимов раздачи.",
      zh: "比较不同共享模式。",
      fa: "مقایسهٔ روش‌های اشتراک.",
      en: 'Unified control center for Auto, Shizuku TUN, Root iptables, and LAN Proxy modes across Wi-Fi, USB RNDIS, and Bluetooth PAN.',
      tr: 'Wi-Fi, Ethernet, USB RNDIS ve Bluetooth PAN üzerinde Auto, Shizuku TUN, Root iptables ve LAN Proxy için birleşik kontrol merkezi.',
    },
    specs: {
      ru: ["Авто и LAN","Shizuku и root"],
      zh: ["自动与局域网","Shizuku 与 Root"],
      fa: ["خودکار و محلی","Shizuku و روت"],
      en: ['Auto / Shizuku / Root / LAN switching', 'Live client ARP + Clash API counter', 'Cross-process M3 log drawer'],
      tr: ['Auto / Shizuku / Root / LAN geçişi', 'Canlı istemci ARP + Clash API sayacı', 'Çapraz süreç M3 log çekmecesi'],
    },
    sampleOutput: {
      label: 'TetherWatchService · Active',
      lines: [
        'Backend: Shizuku TUN (UID 2000) · Dual-Stack',
        'Channel: Wi-Fi Hotspot (wlan1) · 10.81.9.235:2080',
        'Clients: 3 connected · ↑ 14.2 MB  ↓ 186.4 MB',
      ],
    },
  },
  {
    id: 'dns-leak',
    title: { ru: "Утечки DNS", zh: "DNS 泄漏", fa: "نشت DNS", en: 'DNS Leak & Fake-IP Check', tr: 'DNS Sızıntı ve Fake-IP Testi' },
    badge: 'PRIVACY',
    summary: {
      ru: "Сравнение адресов выхода и DNS.",
      zh: "比较出口与 DNS 地址。",
      fa: "مقایسهٔ نشانی خروجی و DNS.",
      en: 'Compares client public egress vs DNS resolver egress, validates Fake-IP / Strict Route isolation, and inspects Android System Private DNS (DoT).',
      tr: 'İstemci genel çıkış IP’sini DNS çözücü çıkışıyla kıyaslar, Fake-IP / Strict Route yalıtımını ve Sistem Özel DNS (DoT) durumunu denetler.',
    },
    specs: {
      ru: ["Проверка ASN","Fake-IP 198.18.0.0/15"],
      zh: ["检查 ASN","Fake-IP 198.18.0.0/15"],
      fa: ["بررسی ASN","Fake-IP 198.18.0.0/15"],
      en: ['Public IP vs Resolver ASN diff', 'Fake-IP 198.18.0.0/15 range audit', 'Private DNS (DoT) leak detection'],
      tr: ['Genel IP vs Çözücü ASN farkı', 'Fake-IP 198.18.0.0/15 doğrulaması', 'Sistem Özel DNS (DoT) sızıntı tespiti'],
    },
    sampleOutput: {
      label: 'Isolation Audit · Passed',
      lines: [
        'Egress IP: 185.x.x.42 (Frankfurt · AS24940)',
        'DNS Resolver: 185.x.x.42 (No ISP leak)',
        'Fake-IP Pool: Active · Strict Route: Enforced',
      ],
    },
  },
  {
    id: 'stun',
    title: { ru: "Тип NAT", zh: "NAT 类型", fa: "نوع NAT", en: 'STUN NAT Behaviour Discovery', tr: 'STUN NAT Davranış Keşfi' },
    badge: 'RFC 5389/5780',
    summary: {
      ru: "Проверка NAT через STUN.",
      zh: "用 STUN 检查 NAT。",
      fa: "بررسی NAT با STUN.",
      en: 'Pure Kotlin RFC 5389 / 5780 NAT classifier with RTT/jitter/loss telemetry, custom server presets, and physical network VPN bypass testing.',
      tr: 'Saf Kotlin RFC 5389 / 5780 NAT sınıflandırıcısı; RTT/jitter/kayıp metrikleri, özel sunucu profilleri ve fiziksel ağ üzerinden VPN bypass testi.',
    },
    specs: {
      ru: ["Сопоставление портов","Фильтрация"],
      zh: ["端口映射","过滤行为"],
      fa: ["نگاشت درگاه","فیلتر"],
      en: ['Mapping & Filtering NAT matrix', 'Open / Full-Cone / Symmetric detection', 'Direct physical vs Proxy toggle'],
      tr: ['Mapping & Filtering NAT matrisi', 'Open / Full-Cone / Symmetric tespiti', 'Doğrudan fiziksel ağ vs Proxy seçimi'],
    },
    sampleOutput: {
      label: 'STUN Probe · stun.cloudflare.com',
      lines: [
        'NAT Mapping: Endpoint-Independent (Full-Cone)',
        'NAT Filtering: Address & Port-Dependent',
        'RTT: 38 ms · Jitter: 2.1 ms · Loss: 0.0%',
      ],
    },
  },
  {
    id: 'ip-lookup',
    title: { ru: "Проверка IP", zh: "查询 IP", fa: "بررسی IP", en: 'IP Lookup & Exit Comparison', tr: 'IP Sorgulama ve Çıkış Kıyaslama' },
    badge: 'DUAL EXIT',
    summary: {
      ru: "Сравнение прямого выхода и прокси.",
      zh: "比较直连和代理出口。",
      fa: "مقایسهٔ خروجی مستقیم و پروکسی.",
      en: 'Side-by-side Proxy Exit vs Direct Physical Exit inspection plus ASN, ISP, geolocation, timezone, and IP range classification.',
      tr: 'Proxy Çıkışı vs Doğrudan Fiziksel Çıkış yan yana karşılaştırması; ASN, ISS, konum, saat dilimi ve IP aralığı sınıfı analizi.',
    },
    specs: {
      ru: ["Адрес","Регион"],
      zh: ["地址","区域"],
      fa: ["نشانی","منطقه"],
      en: ['Proxy vs Direct side-by-side cards', 'Any IP, domain, or URL target', 'ASN, ISP, TZ & Anycast metadata'],
      tr: ['Proxy vs Doğrudan yan yana kartlar', 'IP, alan adı veya URL sorgulama', 'ASN, ISS, saat dilimi ve ağ sınıfı'],
    },
    sampleOutput: {
      label: 'Exit Diff · Proxy vs Physical',
      lines: [
        'Proxy Exit:  185.x.x.42 · DE · Hetzner Online',
        'Direct Exit: 176.x.x.19 · TR · Local Carrier',
        'Delta: Route isolation verified (0 overlap)',
      ],
    },
  },
  {
    id: 'dns-lookup',
    title: { ru: "Запрос DNS", zh: "DNS 查询", fa: "پرس‌وجوی DNS", en: 'DNS Lookup', tr: 'DNS Sorgulama' },
    badge: 'UDP / DoH / DoT',
    summary: {
      ru: "Поиск записей домена.",
      zh: "查询域名记录。",
      fa: "یافتن رکوردهای دامنه.",
      en: 'Query A, AAAA, CNAME, HTTPS, TXT, MX, NS, and PTR records across Core, System DNS, or Custom resolvers with side-by-side comparison.',
      tr: 'Çekirdek, Sistem DNS veya özel çözücüler (UDP, DoH, DoT) üzerinden A, AAAA, CNAME, HTTPS, TXT, MX, NS ve PTR kayıtlarını kıyaslayın.',
    },
    specs: {
      ru: ["A, AAAA, CNAME","Сравнение с системой"],
      zh: ["A、AAAA、CNAME","对比系统结果"],
      fa: ["A، AAAA، CNAME","مقایسه با سیستم"],
      en: ['8 record types including HTTPS/SVCB', 'Core vs System vs Custom DoH/DoT', 'TTL & response latency breakdown'],
      tr: ['HTTPS/SVCB dahil 8 kayıt tipi', 'Çekirdek vs Sistem vs Özel DoH/DoT', 'TTL ve yanıt süresi ayrımı'],
    },
    sampleOutput: {
      label: 'DNS Query · api.github.com (HTTPS)',
      lines: [
        'Core DoH:   140.82.121.6 (TTL 60s · 24 ms)',
        'System DNS: 140.82.121.6 (TTL 54s · 41 ms)',
        'ALPN: h2, http/1.1 · Status: NOERROR',
      ],
    },
  },
  {
    id: 'ping',
    title: { ru: "Пинг", zh: "本地延迟", fa: "پینگ", en: 'Local Ping', tr: 'Yerel Ping' },
    badge: 'TCP / UDP / ICMP',
    summary: {
      ru: "Измерение задержки.",
      zh: "测量延迟。",
      fa: "اندازه‌گیری تأخیر.",
      en: 'Measure TCP, UDP, and ICMP latency with a live RTT timeline chart, min/avg/max, jitter, packet loss, and physical network bypass toggle.',
      tr: 'Canlı RTT zaman çizelgesi grafiği, min/ort/maks, jitter, paket kaybı ve doğrudan fiziksel ağ anahtarı ile TCP, UDP ve ICMP gecikme ölçümü.',
    },
    specs: {
      ru: ["TCP, UDP, ICMP","График RTT"],
      zh: ["TCP、UDP、ICMP","往返时间图"],
      fa: ["TCP، UDP، ICMP","نمودار RTT"],
      en: ['Real-time RTT timeline chart', 'TCP handshake, UDP & ICMP probes', 'Min / Avg / Max / Jitter / Loss'],
      tr: ['Anlık RTT zaman çizelgesi grafiği', 'TCP el sıkışma, UDP ve ICMP testi', 'Min / Ort / Maks / Jitter / Kayıp'],
    },
    sampleOutput: {
      label: 'TCP Ping · 1.1.1.1:443 (10 packets)',
      lines: [
        'Min: 29 ms · Avg: 32.4 ms · Max: 37 ms',
        'Jitter: 1.8 ms · Packet Loss: 0%',
        'Path: Proxy Outbound (VLESS + Reality)',
      ],
    },
  },
  {
    id: 'connectivity',
    title: { ru: "Доступность", zh: "连通性测试", fa: "آزمون اتصال", en: 'Connectivity Test', tr: 'Bağlantı ve Platform Testi' },
    badge: '24+ SERVICES',
    summary: {
      ru: "Проверка доступности сервисов.",
      zh: "检查服务是否可用。",
      fa: "بررسی دسترسی به سرویس‌ها.",
      en: 'One-tap reachability & region probe across AI (ChatGPT, Claude, Gemini, Grok), Streaming (Netflix, YouTube), Social, and Developer platforms.',
      tr: 'Yapay Zeka (ChatGPT, Claude, Gemini, Grok), Yayın (Netflix, YouTube), Sosyal ve Geliştirici platformları için tek dokunuşla erişilebilirlik testi.',
    },
    specs: {
      ru: ["ИИ и видео","Регион"],
      zh: ["人工智能与视频","地区"],
      fa: ["هوش مصنوعی و ویدیو","منطقه"],
      en: ['AI: ChatGPT, Claude, Gemini, Grok, Perplexity', 'Streaming: Netflix, YouTube, Disney+, Spotify', 'Dev & Social: GitHub, Discord, Telegram, X'],
      tr: ['AI: ChatGPT, Claude, Gemini, Grok, Perplexity', 'Yayın: Netflix, YouTube, Disney+, Spotify', 'Dev & Sosyal: GitHub, Discord, Telegram, X'],
    },
    sampleOutput: {
      label: 'Platform Probe · 24/24 Reachable',
      lines: [
        'AI Suite: ChatGPT 200 (112ms) · Claude 200 (98ms)',
        'Streaming: YouTube 200 (64ms) · Netflix Region: DE',
        'Developer: GitHub 200 (71ms) · Cloudflare 200 (28ms)',
      ],
    },
  },
  {
    id: 'interfaces',
    title: { ru: "Интерфейсы", zh: "网络接口", fa: "رابط‌ها", en: 'Live Network Interfaces', tr: 'Canlı Ağ Arayüzleri' },
    badge: 'NETLINK / DNS',
    summary: {
      ru: "Активные сети и DNS.",
      zh: "查看当前网络与 DNS。",
      fa: "شبکه‌ها و DNS فعال.",
      en: 'Real-time Active Network & System DNS overview with IPv4/IPv6 addresses, netmasks, MTU, MAC, flags, routes, and tethered interface detection.',
      tr: 'Aktif ağ ve sistem DNS özeti; IPv4/IPv6 adresleri, alt ağ maskeleri, MTU, MAC, bayraklar, yönlendirme tabloları ve tether arayüz tespiti.',
    },
    specs: {
      ru: ["Состояние интерфейса","MTU и маршруты"],
      zh: ["接口状态","MTU 与路由"],
      fa: ["وضعیت رابط","MTU و مسیرها"],
      en: ['tun0 / wlan0 / rndis0 live state', 'MTU, routes, IPv4/IPv6 prefix length', 'Active System DNS & transport caps'],
      tr: ['tun0 / wlan0 / rndis0 anlık durumu', 'MTU, rotalar, IPv4/IPv6 önekleri', 'Aktif Sistem DNS ve taşıyıcı yetenekleri'],
    },
    sampleOutput: {
      label: 'Interfaces · 3 UP',
      lines: [
        'tun0:  UP · MTU 1500 · 172.19.0.1/30',
        'wlan0: UP · MTU 1500 · 192.168.1.44/24',
        'wlan1: UP · Hotspot Gateway · 10.81.9.235/24',
      ],
    },
  },
  {
    id: 'traffic',
    title: { ru: "Трафик", zh: "流量统计", fa: "مصرف داده", en: 'Traffic Usage Analytics', tr: 'Trafik Kullanım Analizi' },
    badge: 'REALTIME',
    summary: {
      ru: "Статистика по приложениям.",
      zh: "按应用统计流量。",
      fa: "آمار مصرف برنامه‌ها.",
      en: 'Live proxy/direct speed, session vs app UID vs device totals, visual traffic bars, and per-profile / per-group usage history.',
      tr: 'Anlık proxy/doğrudan hız, oturum, uygulama UID ve cihaz toplamları, görsel trafik çubukları ve profil/grup bazlı kullanım geçmişi.',
    },
    specs: {
      ru: ["UID","Прокси и прямой трафик"],
      zh: ["UID","代理与直连"],
      fa: ["UID","پروکسی و مستقیم"],
      en: ['Per-App UID traffic breakdown', 'Proxy vs Direct split meters', 'Per-profile & per-group history'],
      tr: ['Uygulama UID bazlı trafik dağılımı', 'Proxy vs Doğrudan ayrık sayaçlar', 'Profil ve grup bazlı geçmiş'],
    },
    sampleOutput: {
      label: 'Session Traffic · Active',
      lines: [
        'Proxy Speed:  ↑ 1.4 MB/s · ↓ 18.6 MB/s',
        'Direct Speed: ↑ 12 KB/s  · ↓ 48 KB/s',
        'Top UID: Browser (1.24 GB) · Telegram (310 MB)',
      ],
    },
  },
  {
    id: 'cellular',
    title: { ru: "Мобильная сеть", zh: "移动网络", fa: "شبکهٔ همراه", en: 'Cellular Network Menu', tr: 'Hücresel Ağ Menüsü' },
    badge: 'RADIO INFO',
    summary: {
      ru: "Системная диагностика Android.",
      zh: "打开 Android 系统诊断。",
      fa: "عیب‌یابی سیستم اندروید.",
      en: 'Direct access to Android Radio Info diagnostics (modern & legacy), engineering testing menu, and preferred network type controls (LTE / NR 5G pinning).',
      tr: 'Android Radyo Tanılama ekranlarına (modern ve klasik), test menüsüne ve tercih edilen ağ türü (LTE / NR 5G sabitleme) kontrollerine hızlı erişim.',
    },
    specs: {
      ru: ["Радиомодуль","LTE и 5G"],
      zh: ["无线电信息","LTE 与 5G"],
      fa: ["اطلاعات رادیویی","LTE و 5G"],
      en: ['Android Radio Info launcher', 'LTE / NR 5G preferred band pinning', 'Dual-SIM phone index aware'],
      tr: ['Android Radio Info hızlı açılışı', 'LTE / NR 5G ağ türü sabitleme', 'Çift SIM telefon indeksi uyumlu'],
    },
    sampleOutput: {
      label: 'Radio Diagnostics',
      lines: [
        'Target: com.android.phone.settings.RadioInfo',
        'Modes: NR_ONLY · NR_LTE · LTE_ONLY',
        'Fallback: Legacy PhoneTestingIntent ready',
      ],
    },
  },
  {
    id: 'traceroute',
    title: { ru: "Трассировка", zh: "路由跟踪", fa: "ردیابی مسیر", en: 'Traceroute', tr: 'Traceroute' },
    badge: 'HOP TRACE',
    summary: {
      ru: "Путь до узла.",
      zh: "查看到目标的路径。",
      fa: "مسیر تا مقصد.",
      en: 'Multi-hop path tracer showing intermediate routers, per-hop RTT latency, and ASN / geolocation hops.',
      tr: 'Ara yönlendiricileri, atlama başına RTT gecikmesini ve ASN / coğrafi konum bilgilerini gösteren yol izleme aracı.',
    },
    specs: {
      ru: ["Переходы","Задержка"],
      zh: ["跳数","延迟"],
      fa: ["گام‌ها","تأخیر"],
      en: ['Multi-hop RTT breakdown', 'Per-hop ASN & country lookup', 'Proxy & direct route visibility'],
      tr: ['Çoklu atlama RTT ayrımı', 'Adım başı ASN ve ülke sorgulama', 'Proxy ve doğrudan rota görünürlüğü'],
    },
    sampleOutput: {
      label: 'Traceroute · 1.1.1.1',
      lines: [
        '1  10.0.2.2       1.2 ms  LAN Gateway',
        '2  185.x.x.1      14.8 ms DE · AS24940',
        '3  1.1.1.1        18.4 ms Cloudflare Anycast',
      ],
    },
  },
  {
    id: 'iperf3',
    title: { ru: "Скорость iPerf3", zh: "iPerf3 测速", fa: "سرعت iPerf3", en: 'iPerf3 Speed Test', tr: 'iPerf3 Hız Testi' },
    badge: 'TCP / UDP',
    summary: {
      ru: "Измерение пропускной способности.",
      zh: "测量网络吞吐量。",
      fa: "اندازه‌گیری گذردهی.",
      en: 'Built-in iPerf3 client supporting parallel TCP streams and UDP jitter / throughput measurements across your tunnel.',
      tr: 'Tünel veya doğrudan hat üzerinden paralel TCP akışları ve UDP jitter / bant genişliği ölçen yerleşik iPerf3 istemcisi.',
    },
    specs: {
      ru: ["TCP и UDP","Обратный режим"],
      zh: ["TCP 与 UDP","反向模式"],
      fa: ["TCP و UDP","حالت معکوس"],
      en: ['TCP & UDP throughput mode', 'Reverse download & parallel streams', 'Jitter & datagram loss telemetry'],
      tr: ['TCP ve UDP aktarım modu', 'Ters indirme ve paralel akışlar', 'Jitter ve paket kaybı telemetrisi'],
    },
    sampleOutput: {
      label: 'iPerf3 · iperf.example.com:5201',
      lines: [
        '[SUM] 0.0-10.0 sec  412 MBytes  345 Mbits/sec  sender',
        '[SUM] 0.0-10.0 sec  408 MBytes  342 Mbits/sec  receiver',
        'Transport: Proxy TUN · Retransmits: 2',
      ],
    },
  },
  {
    id: 'dns-benchmark',
    title: { ru: "Сравнение DNS", zh: "DNS 测速", fa: "مقایسهٔ DNS", en: 'DNS Benchmark', tr: 'DNS Kıyaslama' },
    badge: 'DoH / DoT / DoQ',
    summary: {
      ru: "Задержка разных резолверов.",
      zh: "比较解析器的延迟。",
      fa: "مقایسهٔ تأخیر تحلیلگرها.",
      en: 'Concurrently benchmarks DoH, DoT, DoQ, and UDP resolvers with latency sorting and reliability comparison.',
      tr: 'Birden fazla DoH, DoT, DoQ ve UDP DNS çözümleyicisini eşzamanlı test eder, gecikmeye göre sıralar.',
    },
    specs: {
      ru: ["DoH, DoT, DoQ, UDP","Параллельные запросы"],
      zh: ["DoH、DoT、DoQ、UDP","并发查询"],
      fa: ["DoH، DoT، DoQ، UDP","درخواست موازی"],
      en: ['DoH, DoT, DoQ & UDP presets', 'Concurrent batch latency probe', 'Direct vs Proxy DNS comparison'],
      tr: ['DoH, DoT, DoQ ve UDP profilleri', 'Eşzamanlı toplu gecikme ölçümü', 'Doğrudan vs Proxy DNS kıyaslaması'],
    },
    sampleOutput: {
      label: 'Benchmark · Ranked Fastest First',
      lines: [
        '#1 Cloudflare DoH    22 ms · 100% OK',
        '#2 Quad9 DoT         31 ms · 100% OK',
        '#3 AdGuard DoQ       38 ms · 100% OK',
      ],
    },
  },
  {
    id: 'sni-scanner',
    title: { ru: "Проверка SNI", zh: "SNI 检测", fa: "بررسی SNI", en: 'SNI Zero-Rating Scanner', tr: 'SNI Zero-Rating Tarayıcı' },
    badge: 'TLS / SNI',
    summary: {
      ru: "Результаты TLS и HTTPS.",
      zh: "查看 TLS 与 HTTPS 结果。",
      fa: "نتایج TLS و HTTPS.",
      en: 'Tests candidate SNI hostnames over TLS/HTTPS to discover CDN-fronted or zero-rated endpoints on restrictive carrier networks.',
      tr: 'Kısıtlı mobil operatör ağlarında CDN-fronted veya ücretsiz (zero-rated) çalışan alan adlarını tespit etmek için TLS/HTTPS SNI taraması yapar.',
    },
    specs: {
      ru: ["Имя узла","Код HTTP"],
      zh: ["主机名","HTTP 状态码"],
      fa: ["نام میزبان","کد HTTP"],
      en: ['TLS ClientHello SNI probe', 'HTTP response status & latency', 'Custom domain list scanning'],
      tr: ['TLS ClientHello SNI yoklaması', 'HTTP yanıt kodu ve gecikme', 'Özel alan adı listesi tarama'],
    },
    sampleOutput: {
      label: 'SNI Scan · TLS 1.3 Reachable',
      lines: [
        '✓ cdn-edge.example   HTTP 200 · 44 ms (TLS 1.3)',
        '✓ static.example     HTTP 301 · 51 ms (H2)',
        '× blocked.example    Reset / Timeout',
      ],
    },
  },
  {
    id: 'port-scanner',
    title: { ru: "Порты и сокеты", zh: "端口与套接字", fa: "درگاه‌ها و سوکت‌ها", en: 'Port & Socket Scanner', tr: 'Port Tarayıcı' },
    badge: 'TCP SCAN',
    summary: {
      ru: "Состояние портов TCP.",
      zh: "查看 TCP 端口状态。",
      fa: "وضعیت درگاه‌های TCP.",
      en: 'Fast concurrent TCP port scanner with curated service presets and custom port range probes.',
      tr: 'Hazır servis port setleri ve özelleştirilebilir port aralıklarıyla hızlı eşzamanlı TCP port tarayıcısı.',
    },
    specs: {
      ru: ["Порты прокси","Диапазон"],
      zh: ["代理端口","范围"],
      fa: ["درگاه پروکسی","بازه"],
      en: ['Common proxy & web port presets', 'Custom start-end port ranges', 'Concurrency-tuned async socket probe'],
      tr: ['Yaygın proxy ve web port önayarları', 'Özel başlangıç-bitiş port aralığı', 'Yüksek eşzamanlı asenkron soket taraması'],
    },
    sampleOutput: {
      label: 'Port Scan · target.example',
      lines: [
        'OPEN  443/tcp   HTTPS / TLS   (18 ms)',
        'OPEN  8443/tcp  Alt HTTPS     (21 ms)',
        'OPEN  22/tcp    SSH           (19 ms)',
      ],
    },
  },
  {
    id: 'resolver-compatibility',
    title: { en: 'DNS tunnel resolvers', tr: 'DNS çözümleyicileri', ru: 'Резолверы DNS', zh: 'DNS 隧道解析器', fa: 'تحلیلگرهای DNS' },
    badge: 'DNS',
    summary: {
      en: 'Compare resolver compatibility across DNS tunnel protocols.',
      tr: 'DNS tünel protokolleri için çözümleyici uyumluluğunu karşılaştırın.',
      ru: 'Сравните совместимость резолверов с DNS-туннелями.',
      zh: '比较解析器与 DNS 隧道协议的兼容性。',
      fa: 'سازگاری تحلیلگرها را با تونل‌های DNS مقایسه کنید.',
    },
    specs: { en: ['EDNS', 'TXT'], tr: ['EDNS', 'TXT'], ru: ['EDNS', 'TXT'], zh: ['EDNS', 'TXT'], fa: ['EDNS', 'TXT'] },
    sampleOutput: { label: 'DNS', lines: ['DNSTT', 'SlipNet', 'MasterDNS'] },
  },
  {
    id: 'warp-endpoints',
    title: { en: 'WARP Endpoint Finder', tr: 'WARP uç noktası bulucu', ru: 'Адреса WARP', zh: 'WARP 端点', fa: 'نقطهٔ پایانی WARP' },
    badge: 'WARP',
    summary: {
      en: 'Select an endpoint from a compatible profile editor.',
      tr: 'Uyumlu profilin düzenleyicisinden bir uç nokta seçin.',
      ru: 'Выберите адрес в редакторе профиля.',
      zh: '从配置编辑器选择端点。',
      fa: 'از ویرایشگر پروفایل مقصد را انتخاب کنید.',
    },
    specs: { en: ['Latency'], tr: ['Gecikme'], ru: ['Задержка'], zh: ['延迟'], fa: ['تأخیر'] },
    sampleOutput: { label: 'WARP', lines: ['WireGuard / AmneziaWG', 'MASQUE', 'MASQUE Client'] },
  },
  {
    id: 'gps-locator',
    title: { ru: "Координаты GPS", zh: "GPS 定位", fa: "مکان GPS", en: 'GPS Locator', tr: 'GPS Konum Belirleyici' },
    badge: 'GNSS',
    summary: {
      ru: "Данные о местоположении.",
      zh: "查看定位数据。",
      fa: "اطلاعات موقعیت.",
      en: 'Live GNSS and network location coordinate inspector showing latitude/longitude, accuracy, altitude, and bearing.',
      tr: 'Enlem/boylam, doğruluk yarıçapı, yükseklik ve yön bilgilerini canlı gösteren GNSS konum aracı.',
    },
    specs: {
      ru: ["GPS и сеть","Точность"],
      zh: ["GPS 与网络","精度"],
      fa: ["GPS و شبکه","دقت"],
      en: ['GPS & network provider readout', 'Accuracy, altitude & speed metrics', 'Non-network utility tool'],
      tr: ['GPS ve ağ sağlayıcı okuması', 'Doğruluk, yükseklik ve hız metrikleri', 'Ağ dışı sistem tanılama aracı'],
    },
    sampleOutput: {
      label: 'GNSS Fix · Fused Location',
      lines: [
        'Coords: 41.0082° N, 28.9784° E',
        'Accuracy: 4.5 m · Alt: 39 m',
        'Provider: fused · Updated just now',
      ],
    },
  },
]

export const PROTOCOLS: ProtocolItem[] = [
  { name: 'VLESS', category: 'proxy', badge: 'Reality / TLS' },
  { name: 'Xray VLESS', category: 'proxy', badge: 'XHTTP / mKCP' },
  { name: 'VMess', category: 'proxy' },
  { name: 'Trojan', category: 'proxy' },
  { name: 'Shadowsocks', category: 'proxy' },
  { name: 'SOCKS5', category: 'proxy' },
  { name: 'HTTP(S)', category: 'proxy' },
  { name: 'ShadowTLS', category: 'proxy', badge: 'v3' },
  { name: 'AnyTLS', category: 'proxy' },
  { name: 'NaïveProxy', category: 'proxy', badge: 'Plugin' },
  { name: 'TrustTunnel', category: 'proxy' },
  { name: 'Hysteria 1/2', category: 'quic', badge: 'QUIC' },
  { name: 'TUIC', category: 'quic', badge: 'v5' },
  { name: 'Juicity', category: 'quic', badge: 'Plugin' },
  { name: 'Mieru', category: 'quic', badge: 'Plugin' },
  { name: 'Snell', category: 'proxy', badge: 'v4 / v6' },
  { name: 'WireGuard', category: 'tunnel', badge: 'WARP' },
  { name: 'AmneziaWG', category: 'tunnel', badge: 'Obfuscated' },
  { name: 'MASQUE', category: 'tunnel', badge: 'WARP / H3' },
  { name: 'Tailscale', category: 'tunnel', badge: 'Headscale' },
  { name: 'SSH', category: 'tunnel' },
  { name: 'OpenVPN', category: 'tunnel', badge: '.ovpn' },
  { name: 'OpenConnect', category: 'tunnel' },
  { name: 'Tor', category: 'tunnel', badge: 'Plugin · Onion' },
  { name: 'DNSTT / VayDNS', category: 'dns', badge: 'Plugin · DNS' },
  { name: 'MasterDNS', category: 'dns', badge: 'Plugin · DoH' },
  { name: 'SlipNet', category: 'dns', badge: 'Plugin · Rust' },
  { name: 'Direct', category: 'smart' },
  { name: 'Chain', category: 'smart', badge: 'Multi-Hop' },
  { name: 'Auto Selector', category: 'smart', badge: 'Multi-Group' },
  { name: 'Custom Outbound', category: 'smart', badge: 'JSON' },
]

export const FAQS: FaqItem[] = [
  {
    q: {
      ru: "Как раздать VPN без root?",
      zh: "如何免 Root 共享 VPN？",
      fa: "چطور بدون روت VPN را به اشتراک بگذارم؟",
      en: 'How do I share my VPN without Root?',
      tr: 'Root olmadan VPN bağlantımı nasıl paylaşırım?',
    },
    a: {
      ru: "В сетевых инструментах откройте раздачу и разрешите Shizuku. Для отдельных приложений подойдёт LAN-прокси.",
      zh: "在网络工具中打开热点共享并授权 Shizuku。只需连接个别应用时可使用局域网代理。",
      fa: "در ابزارهای شبکه، اشتراک اینترنت را باز کنید و به Shizuku مجوز بدهید. برای یک برنامه می‌توانید از پروکسی محلی استفاده کنید.",
      en: 'Open Tools → Network → Hotspot & Proxy Share. Select Shizuku mode for system-wide transparent TUN tethering (works over Wi-Fi Hotspot, USB RNDIS, and Bluetooth PAN with zero proxy config on client devices), or choose LAN Proxy to share a SOCKS5/HTTP link.',
      tr: 'Araçlar → Ağ → Hotspot ve Proxy Paylaşımı ekranını açın. Bağlanan cihazlarda hiçbir proxy ayarı yapmadan sistem geneli şeffaf TUN paylaşımı için Shizuku modunu (Wi-Fi Hotspot, USB RNDIS ve Bluetooth destekli), ya da SOCKS5/HTTP linki paylaşmak için LAN Proxy modunu seçin.',
    },
  },
  {
    q: {
      ru: "Как подключить ПК автоматически?",
      zh: "电脑如何自动连接？",
      fa: "چطور رایانه را خودکار وصل کنم؟",
      en: 'How do I connect my PC without typing an IP or Port?',
      tr: 'Bilgisayarımla IP veya Port girmeden nasıl VPN paylaşırım?',
    },
    a: {
      ru: "Подключите ПК к точке доступа и включите автоподключение в V4War и theyusa/Throne.",
      zh: "电脑连上手机热点后，在 V4War 与 theyusa/Throne 中开启自动连接。",
      fa: "رایانه را به هات‌اسپات وصل کنید و اتصال خودکار را در V4War و theyusa/Throne فعال کنید.",
      en: 'Install theyusa/Throne on Windows or Linux, connect to your phone’s Wi-Fi hotspot, and turn on Settings → Basic Settings → Hotspot Gateway. Desktop discovers the phone gateway automatically.',
      tr: 'Windows veya Linux bilgisayarınıza theyusa/Throne kurun, telefonunuzun hotspot ağına bağlanın ve masaüstü ayarlarından Settings → Basic Settings → Hotspot Ağ Geçidi seçeneğini açın. Bilgisayar otomatik olarak bağlanır.',
    },
  },
  {
    q: {
      ru: "Какой APK выбрать?",
      zh: "应该下载哪个 APK？",
      fa: "کدام APK را بگیرم؟",
      en: 'Which APK architecture should I download?',
      tr: 'Cihazım için hangi APK mimarisini indirmeliyim?',
    },
    a: {
      ru: "Обычно подходит arm64-v8a. Если архитектура неизвестна, выберите universal.",
      zh: "多数手机适用 arm64-v8a。不确定架构时请选择 universal。",
      fa: "برای بیشتر گوشی‌ها arm64-v8a مناسب است. اگر مطمئن نیستید universal را بگیرید.",
      en: 'Almost all modern Android phones and tablets (2015+) use arm64-v8a. Older 32-bit ARM devices use armeabi-v7a, while emulators and x86_64 tablets use x86_64.',
      tr: 'Modern Android telefon ve tabletlerin neredeyse tamamı (2015+) arm64-v8a kullanır. Eski 32-bit ARM cihazlar için armeabi-v7a, emülatörler ve x86_64 sistemler için x86_64 sürümünü seçin.',
    },
  },
  {
    q: {
      ru: "Как обновлять приложение и плагины?",
      zh: "如何更新应用和插件？",
      fa: "برنامه و افزونه‌ها چگونه به‌روز می‌شوند؟",
      en: 'How are in-app updates & protocol plugins installed?',
      tr: 'Uygulama içi güncellemeler ve protokol eklentileri nasıl kurulur?',
    },
    a: {
      ru: "Версия OSS проверяет обновления на GitHub. Дополнительные модули доступны в разделе плагинов.",
      zh: "OSS 版从 GitHub 检查更新。其他协议组件可在插件页管理。",
      fa: "نسخهٔ OSS به‌روزرسانی را از GitHub بررسی می‌کند. ماژول‌های اختیاری در بخش افزونه‌ها هستند.",
      en: 'On OSS builds, V4War checks v4war-update.json and plugins-manifest.json on GitHub Releases, verifies SHA-256 checksums and permanent release signing keys, and installs via Shizuku or Android PackageInstaller. F-Droid builds open GitHub Releases cleanly in your browser.',
      tr: 'OSS sürümlerinde V4War, GitHub Releases üzerindeki v4war-update.json ve plugins-manifest.json dosyalarını okuyup SHA-256 ve sabit imza anahtarını doğrular, Shizuku veya Android Sistem Yükleyicisi ile kurar. F-Droid sürümünde tarayıcıda GitHub Releases açılır.',
    },
  },
]

export const labels = {
  history: { en: 'Changelog', tr: 'Sürüm notları', ru: 'Изменения', zh: '更新日志', fa: 'تغییرات' },
  release: { en: 'Latest APK', tr: 'Son APK', ru: 'Последний APK', zh: '最新 APK', fa: 'آخرین APK' },
  filter: { en: 'Search versions and changes', tr: 'Sürüm veya değişiklik ara', ru: 'Поиск по версиям и изменениям', zh: '搜索版本或更新内容', fa: 'جستجوی نسخه و تغییرات' },
  saved: { en: 'Showing a saved copy', tr: 'Kayıtlı kopya gösteriliyor', ru: 'Сохранённая копия', zh: '正在显示保存的副本', fa: 'نمایش نسخهٔ ذخیره‌شده' },
  empty: { en: 'No results', tr: 'Sonuç bulunamadı', ru: 'Ничего не найдено', zh: '无结果', fa: 'نتیجه‌ای پیدا نشد' },
  search: { en: 'Search guides', tr: 'Rehberlerde ara', ru: 'Поиск по статьям', zh: '搜索指南', fa: 'جستجوی راهنما' },
  start: { en: 'Quick start', tr: 'Hızlı başlangıç', ru: 'Быстрый старт', zh: '快速开始', fa: 'شروع سریع' },
} as const

const modeNames: Record<string, [string, string, string]> = {
  'Pure AMOLED': ['Чистый AMOLED', '纯黑 AMOLED', 'AMOLED خالص'],
  Black: ['Чёрный', '黑色', 'مشکی'],
  White: ['Белый', '白色', 'سفید'],
  'Light Gray': ['Светло-серый', '浅灰', 'خاکستری روشن'],
  Dark: ['Тёмный', '深色', 'تیره'],
  Light: ['Светлый', '浅色', 'روشن'],
  System: ['Системный', '跟随系统', 'سیستم'],
  'Proxy & TLS': ['Прокси и TLS', '代理与 TLS', 'پروکسی و TLS'],
  'VPN Tunnels': ['Туннели VPN', 'VPN 隧道', 'تونل VPN'],
  'DNS Tunnels': ['Туннели DNS', 'DNS 隧道', 'تونل DNS'],
  'Smart Outbounds': ['Умные выходы', '智能出站', 'خروجی هوشمند'],
  All: ['Все', '全部', 'همه'],
}

export function modeName(locale: Locale, item: { labelTr: string; labelEn: string }) {
  if (locale === 'tr') return item.labelTr
  const [name, suffix = ''] = item.labelEn.split(' (')
  const entry = modeNames[name]
  if (!entry || locale === 'en') return item.labelEn
  return entry[{ ru: 0, zh: 1, fa: 2 }[locale]] + (suffix ? ' (' + suffix : '')
}
