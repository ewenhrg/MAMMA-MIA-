/**
 * Single source of truth for everything Mamma Mia.
 *
 * Values that have not been confirmed by the venue are intentionally left empty
 * and are wired to environment variables. Nothing here is invented: an empty
 * string means "not provided yet", and the UI hides or disables the matching
 * element until it is filled in.
 */

const env = (value: string | undefined) => (value ?? "").trim();

export const siteConfig = {
  name: "Mamma Mia Beach Club",
  shortName: "Mamma Mia",
  tagline: "Restaurant • Shisha Lounge • Sea View",
  city: "Hurghada",
  country: "Egypt",
  location: "Hurghada, Egypt",

  /** Set NEXT_PUBLIC_SITE_URL in production for canonical + Open Graph URLs. */
  url: env(process.env.NEXT_PUBLIC_SITE_URL) || "https://mammamiahrg.com",

  social: {
    instagramHandle: "@mammamiahurghada",
    instagramUrl: "https://www.instagram.com/mammamiahurghada/",
    tiktokHandle: "@mammamiahurghada",
    tiktokUrl:
      env(process.env.NEXT_PUBLIC_TIKTOK_URL) ||
      "https://www.tiktok.com/@mammamiahurghada",
    snapchatHandle: "Mammamia_hrg",
    /** No official Snapchat URL was provided — configurable. */
    snapchatUrl: env(process.env.NEXT_PUBLIC_SNAPCHAT_URL),
  },

  contact: {
    whatsappUrl:
      env(process.env.NEXT_PUBLIC_WHATSAPP_URL) || "https://wa.me/201208185554",
    googleMapsUrl:
      env(process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL) ||
      "https://maps.app.goo.gl/BmBzNsxaaLhzk6VK6",
    /** Embed used by the on-page map (lat/lng of the Google listing). */
    googleMapsEmbedUrl:
      env(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL) ||
      "https://www.google.com/maps?q=27.2218919,33.8426733&z=16&output=embed",
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE) || "+201208185554",
    phoneDisplay: "+20 120 818 5554",
  },

  logo: {
    /** Share image: the gold logo on night blue, 1200 × 630. */
    src: "/brand/og.png",
    width: 1200,
    height: 630,
  },
} as const;

/**
 * No booking needed: guests walk in, day or evening. The main CTA therefore
 * opens directions (Google Maps) instead of a reservation message.
 * The WhatsApp icon still opens a plain chat for questions.
 */
export const whatsappHref = siteConfig.contact.whatsappUrl;
export const hasWhatsapp = Boolean(whatsappHref);

export const visitHref = siteConfig.contact.googleMapsUrl || "#contact";
export const visitIsExternal = Boolean(siteConfig.contact.googleMapsUrl);

export type NavKey =
  | "home"
  | "experience"
  | "food"
  | "drinks"
  | "lounge"
  | "gallery"
  | "contact";

export const navigation: { key: NavKey; hash: string }[] = [
  { key: "home", hash: "#top" },
  { key: "experience", hash: "#experience" },
  { key: "food", hash: "#food" },
  { key: "drinks", hash: "#drinks" },
  { key: "lounge", hash: "#shisha" },
  { key: "gallery", hash: "#gallery" },
  { key: "contact", hash: "#contact" },
];
