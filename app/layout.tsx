import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://riddleesports.no'),
  title: "Riddle Esports - Mohammed Barzinje's Story (2015-2023) / Mohammed Barzinjes Historie (2015-2023)",
  description: "Official historical documentation of Mohammed Barzinje's time as founder and leader of Riddle Esports (2015-2023). / Offisiell historisk dokumentasjon av Mohammed Barzinjes tid som grunnlegger og leder av Riddle Esports (2015-2023).",
  keywords: ["Riddle Esports", "Mohammed Barzinje", "esports history", "esportshistorie", "Norwegian esports", "norsk esport", "NLC Champions 2023", "League of Legends"],
  authors: [{ name: "Mohammed Barzinje" }],

  // Canonical URL
  alternates: {
    canonical: '/',
    languages: {
      'no': '/',
      'en': '/',
      'x-default': '/',
    },
  },

  // Complete Open Graph
  openGraph: {
    title: "Riddle Esports - Mohammed Barzinje's Story (2015-2023)",
    description: "Official historical documentation of founder Mohammed Barzinje's eight years with Riddle Esports. From founding to NLC champions.",
    type: "website",
    url: 'https://riddleesports.no',
    siteName: 'Riddle Esports History',
    locale: 'no_NO',
    alternateLocale: ['en_US'],
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Riddle Esports - Historical Documentation (2015-2023)',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: "Riddle Esports - Mohammed Barzinje's Story (2015-2023)",
    description: "Official historical documentation of founder Mohammed Barzinje's eight years with Riddle Esports. From founding to NLC champions.",
    images: ['/og-image.png'],
    creator: '@RiddleEsports',
  },

  // Additional meta tags
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Icons
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/riddle-logo.png' },
    ],
  },

  // Web App Manifest
  manifest: '/manifest.json',
};

// Viewport configuration (separate export for Next.js 14+)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#97ca45',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <head>
        <link rel="icon" href="/riddle-logo.png" />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Riddle Esports",
              "url": "https://riddleesports.no",
              "logo": "https://riddleesports.no/riddle-logo.png",
              "foundingDate": "2015",
              "dissolutionDate": "2023",
              "founder": {
                "@type": "Person",
                "@id": "https://riddleesports.no/#mohammed-barzinje"
              },
              "sameAs": [
                "https://riddle.gg",
                "https://www.gamer.no/artikler/riddle-henter-nytt-topp-talent-fra-mad-lions/560766"
              ],
              "sport": "Esports",
              "description": "Norwegian esports organization founded by Mohammed Barzinje in 2015. NLC Champions 2023 in League of Legends.",
              "keywords": "esports, League of Legends, Norwegian esports, NLC Champions",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "NO"
              }
            })
          }}
        />

        {/* Structured Data - Person (Founder) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": "https://riddleesports.no/#mohammed-barzinje",
              "name": "Mohammed Barzinje",
              "givenName": "Mohammed",
              "familyName": "Barzinje",
              "jobTitle": "Founder and Leader",
              "worksFor": {
                "@type": "Organization",
                "name": "Riddle Esports"
              },
              "description": "Founder and leader of Riddle Esports (2015-2023). Led the organization from founding to becoming NLC Champions in 2023.",
              "knowsAbout": ["Esports Management", "League of Legends", "Team Building", "Norwegian Esports"]
            })
          }}
        />

        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Riddle Esports History",
              "url": "https://riddleesports.no",
              "description": "Official historical documentation of Riddle Esports (2015-2023)",
              "inLanguage": ["no", "en"],
              "about": {
                "@type": "Organization",
                "name": "Riddle Esports"
              },
              "author": {
                "@type": "Person",
                "@id": "https://riddleesports.no/#mohammed-barzinje"
              }
            })
          }}
        />

        {/* Structured Data - Timeline Events (ItemList) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "Riddle Esports Timeline",
              "description": "Key events in Riddle Esports history from 2015 to 2023",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "item": {
                    "@type": "Event",
                    "name": "Riddle Esports Founded",
                    "startDate": "2015",
                    "description": "Mohammed Barzinje founds Riddle Esports"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "item": {
                    "@type": "Event",
                    "name": "First Team Formation",
                    "startDate": "2015",
                    "description": "First competitive League of Legends team formed"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "item": {
                    "@type": "Event",
                    "name": "NLC Champions",
                    "startDate": "2023",
                    "description": "Riddle wins the Northern League of Legends Championship"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "item": {
                    "@type": "Event",
                    "name": "Organization Closes",
                    "startDate": "2023",
                    "description": "Mohammed Barzinje closes Riddle Esports after 8 successful years"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
