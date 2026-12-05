import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/config/site";
import {
  getDictionary,
  htmlLang,
  isLocale,
  locales,
  ogLocale,
  type Locale,
} from "@/lib/i18n";
import "./site.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

// Hanken Grotesk has no basic Cyrillic: Russian body text falls back to system-ui.
const text = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-text",
  display: "swap",
});

const introScript = `try{var k="mm-intro";if(sessionStorage.getItem(k)){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem(k,"1")}}catch(e){}`;

export const viewport: Viewport = {
  themeColor: "#0b2530",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const { meta } = getDictionary(lang);
  const base = siteConfig.url;
  const path = `/${lang}`;

  return {
    metadataBase: new URL(base),
    title: { default: meta.title, template: meta.titleTemplate },
    description: meta.description,
    keywords: [...meta.keywords],
    applicationName: siteConfig.name,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((item) => [item, `/${item}`])),
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: meta.ogTitle,
      description: meta.ogDescription,
      url: path,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((item) => item !== lang).map((item) => ogLocale[item]),
      images: [
        {
          url: siteConfig.logo.src,
          width: siteConfig.logo.width,
          height: siteConfig.logo.height,
          alt: meta.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [siteConfig.logo.src],
    },
    icons: {
      icon: [{ url: "/brand/favicon.png", type: "image/png" }],
      apple: [{ url: "/brand/apple-icon.png" }],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const dictionary = getDictionary(locale);

  return (
    <html
      lang={htmlLang[locale]}
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Runs before the page paints: skip the loader after the first page view of a visit. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <a href="#main" className="skip-link">
          {dictionary.site.a11y.skipToContent}
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
