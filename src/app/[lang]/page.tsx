import { ClickTracker } from "@/components/site/ClickTracker";
import { Events } from "@/components/site/Events";
import { Loader } from "@/components/site/Loader";
import { QuickBar } from "@/components/site/QuickBar";
import {
  Drinks,
  Hero,
  Lounge,
  MenuSection,
  Places,
  SiteFooter,
  SiteHeader,
  Visit,
} from "@/components/site/Sections";
import { siteConfig } from "@/config/site";
import { upcomingEvents } from "@/lib/events/public";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

/** Re-render hourly so an event leaves the page once its date has passed. */
export const revalidate = 3600;

/** Structured data. Only facts confirmed by the venue are emitted. */
function StructuredData({ lang }: { lang: Locale }) {
  const { meta } = getDictionary(lang);

  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: meta.description,
    url: `${siteConfig.url}/${lang}`,
    image: `${siteConfig.url}${siteConfig.logo.src}`,
    logo: `${siteConfig.url}${siteConfig.logo.src}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressCountry: "EG",
    },
    sameAs: [
      siteConfig.social.instagramUrl,
      siteConfig.social.tiktokUrl,
      siteConfig.social.snapchatUrl,
    ].filter(Boolean),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "02:00",
      },
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Sea view terrace", value: true },
      { "@type": "LocationFeatureSpecification", name: "Indoor and outdoor seating", value: true },
      { "@type": "LocationFeatureSpecification", name: "Shisha lounge", value: true },
      { "@type": "LocationFeatureSpecification", name: "Live sport on large screens", value: true },
    ],
    acceptsReservations: false,
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(siteConfig.contact.googleMapsUrl ? { hasMap: siteConfig.contact.googleMapsUrl } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const t = getDictionary(locale).site;
  const events = await upcomingEvents();

  return (
    <>
      <StructuredData lang={locale} />
      <Loader />
      <SiteHeader t={t} lang={locale} />

      <main id="main">
        <Hero t={t} />
        <Events events={events} t={t} lang={locale} />
        <MenuSection t={t} />
        <Lounge t={t} />
        <Drinks t={t} />
        <Places t={t} />
        <Visit t={t} />
      </main>

      <SiteFooter t={t} />
      <QuickBar
        label={t.a11y.quick}
        directionsHref={siteConfig.contact.googleMapsUrl}
        directions={t.quick.directions}
        menu={t.quick.menu}
      />
      <ClickTracker lang={locale} />
    </>
  );
}
