import "./styles/globals.css";

export const metadata = {
  metadataBase: new URL('https://betpartner.ru'),
  title: {
    default: "BETPARTNER - Рейтинг лучших онлайн казино 2026 | Честные обзоры и бонусы",
    template: "%s | BETPARTNER"
  },
  description: "Актуальный рейтинг онлайн казино 2026: Лучшие казино с быстрыми выплатами, бонусами до 500% и 500 фриспинов. Реальные отзывы игроков о казино Beef, Monro, Rox, Starda, Martin, Drip, Gizbo, Sol, Izzi, Irwin, Flagman, Jet, Lex, 1GO, Fresh, Volna, Legzo, Hupy, Honey Money, Cryptoboss, Unlim, Auf, Kilogram, Sykaa, Vavada, Mostbet, 1Win, Ramenbet, JoyCasino, CasinoX. Топ казино для новичков и профессионалов.",

  keywords: [
    // Основные ключи
    "онлайн казино", "лучшие казино", "казино 2026", "топ казино", "рейтинг казино",
    "казино с бонусами", "казино на реальные деньги", "игровые автоматы", "слоты",

    // Бренды из массива
    "Beef казино", "Monro казино", "Rox казино", "Starda казино", "Martin казино",
    "Drip казино", "Gizbo казино", "Sol казино", "Izzi казино", "Irwin казино",
    "Flagman казино", "Jet казино", "Lex казино", "1GO казино", "Fresh казино",
    "Volna казино", "Legzo казино", "Hupy казино", "Honey Money казино",
    "Cryptoboss казино", "Unlim казино", "Auf казино", "Kilogram казино",
    "Sykaa казино", "Vavada казино", "Mostbet казино", "1Win казино",
    "Ramenbet казино", "JoyCasino", "CasinoX",

    // Бонусы и условия
    "бездепозитный бонус", "фриспины", "кэшбэк", "бонус за регистрацию",
    "приветственный бонус", "быстрый вывод денег", "вывод на карту",
    "казино с минимальным депозитом", "казино на рубли", "лицензионные казино",

    // Дополнительные популярные запросы
    "как выиграть в казино", "стратегии игры", "честные казино", "проверенные казино",
    "казино онлайн рейтинг", "лучшие слоты", "топ провайдеров", "Pragmatic Play",
    "NetEnt", "Evolution Gaming", "Play'n GO", "Microgaming"
  ],

  authors: [{ name: "BETPARTNER", url: "https://betpartner.ru" }],
  creator: "BETPARTNER",
  publisher: "BETPARTNER",

  openGraph: {
    title: "BETPARTNER - Рейтинг лучших онлайн казино 2026",
    description: "Топ-30 онлайн казино с быстрыми выплатами и огромными бонусами. Более 500 фриспинов за регистрацию!",
    url: "https://betpartner.ru",
    siteName: "BETPARTNER",
    images: [
      {
        url: "/og-image.jpg", // Добавь потом картинку
        width: 1200,
        height: 630,
        alt: "BETPARTNER - Лучшие онлайн казино 2026",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "BETPARTNER - Рейтинг лучших онлайн казино 2026",
    description: "Топ-30 онлайн казино с быстрыми выплатами и бонусами",
    images: ["/twitter-image.jpg"],
    creator: "@betpartner",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://betpartner.ru",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  verification: {
    google: "здесь_будет_твой_код_верификации",
    yandex: "здесь_будет_твой_код_верификации",
  },

  category: "gambling",

  // Для мобилок и PWA
  themeColor: "#2563eb",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        {/* Кодировка */}
        <meta charSet="utf-8" />

        {/* Для IE */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

        {/* Yandex Webmaster */}
        <meta name="yandex-verification" content="здесь_будет_твой_код" />

        {/* Google Search Console */}
        <meta name="google-site-verification" content="здесь_будет_твой_код" />

        {/* Дополнительные мета-теги */}
        <meta name="document-state" content="dynamic" />
        <meta name="resource-type" content="document" />
        <meta name="audience" content="all" />
        <meta name="language" content="ru" />
        <meta name="revisit-after" content="1 days" />

        {/* Open Graph дополнительные теги */}
        <meta property="og:rich_attachment" content="true" />
        <meta property="og:country-name" content="Russia" />

        {/* Для мессенджеров */}
        <meta property="vk:image" content="/vk-image.jpg" />
        <meta property="telegram:channel" content="@betpartner" />

        {/* Canonical ссылка */}
        <link rel="canonical" href="https://betpartner.ru" />

        {/* Hreflang для разных языков/регионов */}
        <link rel="alternate" href="https://betpartner.ru" hrefLang="ru-ru" />
        <link rel="alternate" href="https://betpartner.ru" hrefLang="ru-ua" />
        <link rel="alternate" href="https://betpartner.ru" hrefLang="ru-kz" />
        <link rel="alternate" href="https://betpartner.ru" hrefLang="ru-by" />

        {/* Preconnect для быстрой загрузки */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body>
        {children}

        {/* Микроразметка JSON-LD для казино */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "BETPARTNER",
              "url": "https://betpartner.ru",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://betpartner.ru/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              },
              "description": "Рейтинг лучших онлайн казино 2026 с бонусами и быстрыми выплатами",
              "publisher": {
                "@type": "Organization",
                "name": "BETPARTNER",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://betpartner.ru/logo.png"
                }
              }
            })
          }}
        />

        {/* Микроразметка для казино (общая) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Beef Casino",
                  "url": "https://beef-route-three.com/c0f30a6ff"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Monro Casino",
                  "url": "https://mnr-blse21.com/c340ec9f3"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Rox Casino",
                  "url": "https://rox-media4.com/c32d95b73"
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": "Starda Casino",
                  "url": "https://strd-blit10.com/cbe33cb88"
                },
                {
                  "@type": "ListItem",
                  "position": 5,
                  "name": "Martin Casino",
                  "url": "https://martin-way-six.com/c2669985b"
                },
                {
                  "@type": "ListItem",
                  "position": 6,
                  "name": "Drip Casino",
                  "url": "https://drp-blrs21.com/c70137a7e"
                },
                {
                  "@type": "ListItem",
                  "position": 7,
                  "name": "Gizbo Casino",
                  "url": "https://gizbo-way-seven.com/c3960d3b0"
                },
                {
                  "@type": "ListItem",
                  "position": 8,
                  "name": "Sol Casino",
                  "url": "https://sol-blsm10.com/c04c439e0"
                },
                {
                  "@type": "ListItem",
                  "position": 9,
                  "name": "Izzi Casino",
                  "url": "https://izzi-blrs10.com/ccfb1cab8"
                },
                {
                  "@type": "ListItem",
                  "position": 10,
                  "name": "Irwin Casino",
                  "url": "https://irwin-way-one.com/c269091e9"
                },
                {
                  "@type": "ListItem",
                  "position": 11,
                  "name": "Flagman Casino",
                  "url": "https://flagmanway1.com/c0861a6df"
                },
                {
                  "@type": "ListItem",
                  "position": 12,
                  "name": "Jet Casino",
                  "url": "https://jetb-intsemed3.com/caafc9343"
                },
                {
                  "@type": "ListItem",
                  "position": 13,
                  "name": "Lex Casino",
                  "url": "https://lexyway1.com/c549083c8"
                },
                {
                  "@type": "ListItem",
                  "position": 14,
                  "name": "1GO Casino",
                  "url": "https://1go-blrs10.com/cb31f6f9b"
                },
                {
                  "@type": "ListItem",
                  "position": 15,
                  "name": "Fresh Casino",
                  "url": "https://fresh-blrs10.com/cc07368b1"
                },
                {
                  "@type": "ListItem",
                  "position": 16,
                  "name": "Volna Casino",
                  "url": "https://vln-blrs01.com/cace351b0"
                },
                {
                  "@type": "ListItem",
                  "position": 17,
                  "name": "Legzo Casino",
                  "url": "https://gzo-blrs21.com/c12ac2045"
                },
                {
                  "@type": "ListItem",
                  "position": 18,
                  "name": "Hupy Casino",
                  "url": "https://hhypec.com/de995ae25"
                },
                {
                  "@type": "ListItem",
                  "position": 19,
                  "name": "Honey Money Casino",
                  "url": "https://hm228.com/d024aa502"
                },
                {
                  "@type": "ListItem",
                  "position": 20,
                  "name": "Cryptoboss Casino",
                  "url": "https://cryptobossc.online/dc0b9bf46"
                },
                {
                  "@type": "ListItem",
                  "position": 21,
                  "name": "Unlim Casino",
                  "url": "https://unlimc.net/d974355c5"
                },
                {
                  "@type": "ListItem",
                  "position": 22,
                  "name": "Auf Casino",
                  "url": "https://aufas.com/dc595f833"
                },
                {
                  "@type": "ListItem",
                  "position": 23,
                  "name": "Kilogram Casino",
                  "url": "https://kgpar1.com/refs/share?refId=ref_Id_VHxfML08jN&partnerId=13970&authorization=signup"
                },
                {
                  "@type": "ListItem",
                  "position": 24,
                  "name": "Sykaa Casino",
                  "url": "https://s-way-d.com/?source=channel1&pid=129726"
                },
                {
                  "@type": "ListItem",
                  "position": 25,
                  "name": "Vavada Casino",
                  "url": "https://gate707.com/?promo=084aa5f1-e980-4310-9af8-4385c92d2d70&target=register"
                },
                {
                  "@type": "ListItem",
                  "position": 26,
                  "name": "Mostbet Casino",
                  "url": "https://kxfmqfgmb.com/jgoF"
                },
                {
                  "@type": "ListItem",
                  "position": 27,
                  "name": "1Win Casino",
                  "url": "https://1wsjca.life/?p=msjg"
                },
                {
                  "@type": "ListItem",
                  "position": 28,
                  "name": "Ramenbet Casino",
                  "url": "https://45658.call2me.xyz/ru/registration?partner=p45658p3324006p7c12"
                },
                {
                  "@type": "ListItem",
                  "position": 29,
                  "name": "JoyCasino",
                  "url": "https://45658.call2me.pro/ru/registration?partner=p45658p3324005pe7b2"
                },
                {
                  "@type": "ListItem",
                  "position": 30,
                  "name": "CasinoX",
                  "url": "https://45658.putweb.co/casino-x/ru/greenonglasses-wmn?partner=p45658p3324004p873a"
                }
              ],
              "numberOfItems": 30
            })
          }}
        />
      </body>
    </html>
  );
}