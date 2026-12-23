import { Sora, Hanken_Grotesk } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import WhatsAppButton from "../components/WhatsAppButton";
import RevealObserver from "../components/RevealObserver";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, SITE_NAME, SOCIAL } from "../data/site";
import { LOCALES } from "../data/i18n";
import translations from "../translations";

const display = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const sans = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const baseUrl = SITE_URL;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const KEYWORDS = {
  en: ["software house Indonesia", "software house Bogor", "web application development", "point of sale system", "multi-outlet POS", "SaaS billing", "Agilix"],
  id: ["software house Bogor", "jasa pembuatan website", "jasa pembuatan aplikasi", "aplikasi kasir", "aplikasi kasir multi outlet", "software bisnis custom", "Agilix"],
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.home;
  return {
    metadataBase: new URL(SITE_URL),
    // Page identity (title, canonical, social tags) is set by each page;
    // this default only shows on 404s, which Next marks noindex itself.
    title: { absolute: `${translations[lang].meta.notFound} | ${SITE_NAME}` },
    description: m.desc,
    applicationName: SITE_NAME,
    keywords: KEYWORDS[lang],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: "PT Agilix Tech",
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      // favicon.ico is emitted automatically from app/favicon.ico
      icon: [{ url: "/icon.png", type: "image/png" }],
      apple: "/apple-icon.png",
    },
  };
}

export const viewport = {
  themeColor: "#060e1c",
  colorScheme: "dark",
};

const buildJsonLd = (lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Agilix IT Solutions",
      alternateName: ["Agilix", "Agilix Tech", "PT Agilix Tech"],
      description: translations[lang].meta.home.desc,
      publisher: {
        "@id": `${baseUrl}/#organization`,
      },
      inLanguage: lang,
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${baseUrl}/#organization`,
      name: "Agilix IT Solutions",
      legalName: "PT Agilix Tech",
      alternateName: ["Agilix", "Agilix Tech"],
      url: baseUrl,
      logo: `${baseUrl}/agilix-logo.png`,
      sameAs: SOCIAL.map((s) => s.url),
      image: `${baseUrl}/og/${lang}`,
      description: translations[lang].meta.home.desc,
      areaServed: { "@type": "Country", name: "Indonesia" },
      knowsAbout: ["Web application development", "Point of sale systems", "SaaS billing", "UI/UX design", "Cloud infrastructure"],
      telephone: "+62-895-3244-35347",
      email: "agilixsan@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Komp. Inkopad, Kec. Tajurhalang",
        addressLocality: "Bogor",
        postalCode: "16320",
        addressCountry: "ID",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+62-895-3244-35347",
        contactType: "customer service",
        areaServed: "ID",
        availableLanguage: ["Indonesian", "English"],
      },
    },
  ],
});

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const jsonLd = buildJsonLd(lang);
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LanguageProvider lang={lang}>
          {children}
          <WhatsAppButton />
          <RevealObserver />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
