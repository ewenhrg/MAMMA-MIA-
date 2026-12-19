import Image from "next/image";
import Link from "next/link";
import { OpenStatus } from "@/components/site/OpenStatus";
import { siteConfig } from "@/config/site";
import { locales, type Dict, type Locale } from "@/lib/i18n";

type Copy = Dict["site"];

const mapsHref = siteConfig.contact.googleMapsUrl;
const whatsappHref = siteConfig.contact.whatsappUrl;
const external = { target: "_blank", rel: "noopener" } as const;

/** Marks a link for the click tracker (see ClickTracker.tsx). */
const trackAs = (event: "Directions" | "WhatsApp", place: string) => ({
  "data-track": event,
  "data-place": place,
});

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export function SiteHeader({ t, lang }: { t: Copy; lang: Locale }) {
  return (
    <header className="top">
      <div className="wrap">
        <nav className="lang" aria-label={t.a11y.language}>
          {locales.map((locale) => (
            <a
              key={locale}
              href={`/${locale}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === lang ? "true" : undefined}
            >
              {locale.toUpperCase()}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */

const heroPhotos = [
  { src: "/photos/lounge-02.png", arch: false },
  { src: "/photos/beach-02.png", arch: true },
  { src: "/photos/shisha-guest-02.jpg", arch: false },
] as const;

export function Hero({ t }: { t: Copy }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__head">
          <h1 id="hero-title" className="hero__logo">
            <Image
              src="/brand/logo-beach-club.png"
              alt={t.hero.logoAlt}
              width={1144}
              height={625}
              sizes="250px"
              priority
            />
          </h1>
          <p className="lead hero__lead">{t.hero.lead}</p>
          <div className="hero__actions">
            <a className="btn btn--gold" href={mapsHref} {...external} {...trackAs("Directions", "hero")}>
              <PinIcon />
              {t.hero.directions}
            </a>
            <a className="btn btn--line" href="#carte">
              {t.hero.seeMenu}
            </a>
          </div>
        </div>

        <div className="hero__strip">
          {heroPhotos.map((photo, index) => {
            const shot = t.hero.shots[index];
            return (
              <figure key={photo.src} className={photo.arch ? "shot shot--arch" : "shot"}>
                <Image
                  src={photo.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 760px) 40vw, 32vw"
                  priority={photo.arch}
                />
                <figcaption>
                  <b>{shot.title}</b>
                  <span>{shot.text}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="hero__info">
        <ul className="wrap">
          {t.hero.info.map((item, index) => (
            <li key={item.strong}>
              <strong>{item.strong}</strong>
              {index === 0 ? (
                <OpenStatus open={t.status.open} closed={t.status.closed} fallback={item.text} />
              ) : (
                <span>{item.text}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** The New Year's Eve block stays up until 6 am on 1 January, Hurghada time. */
const NEW_YEAR_ENDS = Date.parse("2027-01-01T06:00:00+02:00");
export const isNewYearOn = (now = Date.now()) => now < NEW_YEAR_ENDS;

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function NewYear({ t, lang }: { t: Copy; lang: Locale }) {
  const poster = lang === "fr" ? "/events/nouvel-an-2027-fr.webp" : "/events/nouvel-an-2027-en.webp";
  const bookHref = `${whatsappHref}${whatsappHref.includes("?") ? "&" : "?"}text=${encodeURIComponent(t.newYear.message)}`;

  return (
    <section className="block nye" id="nouvel-an" aria-labelledby="nye-title">
      <div className="wrap nye__grid">
        <div className="nye__poster">
          <Image
            src={poster}
            alt={t.newYear.posterAlt}
            width={1200}
            height={1697}
            sizes="(max-width: 860px) 90vw, 36vw"
          />
        </div>
        <div>
          <p className="nye__tagline">{t.newYear.tagline}</p>
          <h2 className="h-section" id="nye-title">
            {t.newYear.title}
          </h2>
          <p className="nye__date">{t.newYear.date}</p>
          <p className="lead">{t.newYear.lead}</p>
          <p className="nye__booking">{t.newYear.booking}</p>
          <a className="btn btn--whatsapp nye__cta" href={bookHref} {...external} {...trackAs("WhatsApp", "new-year")}>
            <WhatsAppIcon />
            {t.newYear.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function MenuSection({ t }: { t: Copy }) {
  return (
    <section className="block" id="carte" aria-labelledby="carte-title">
      <div className="wrap">
        <div className="block__head">
          <h2 className="h-section" id="carte-title">
            {t.menu.title}
          </h2>
          <p className="lead">{t.menu.lead}</p>
        </div>

        <div className="menu">
          {t.menu.columns.map((column) => (
            <div key={column.title}>
              <h3>
                {column.title}
                <small>{column.note}</small>
              </h3>
              {column.dishes.map((dish) => (
                <div className="dish" key={dish.name}>
                  <b>{dish.name}</b>
                  <p>{dish.desc}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="menu__foot">
          <Link className="btn btn--night" href="/menu">
            {t.menu.cta}
          </Link>
          <p className="menu__note">{t.menu.priceNote}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Lounge({ t }: { t: Copy }) {
  return (
    <section className="block lounge" id="lounge" aria-labelledby="lounge-title">
      <div className="wrap lounge__grid">
        <div className="lounge__photo">
          <Image
            src="/photos/shisha-guest-01.jpg"
            alt={t.lounge.photoAlt}
            fill
            sizes="(max-width: 860px) 90vw, 40vw"
          />
        </div>
        <div>
          <h2 className="h-section" id="lounge-title">
            {t.lounge.title}
          </h2>
          <p className="lead">{t.lounge.lead}</p>
          <dl className="facts">
            {t.lounge.facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Drinks({ t }: { t: Copy }) {
  return (
    <section className="block" id="bar" aria-labelledby="bar-title">
      <div className="wrap drinks__grid">
        <div>
          <h2 className="h-section" id="bar-title">
            {t.drinks.title}
          </h2>
          <p className="lead drinks__intro">{t.drinks.lead}</p>
          <div className="drinks__list">
            {t.drinks.items.map((item) => (
              <div className="dish" key={item.name}>
                <b>{item.name}</b>
                {item.desc ? <p>{item.desc}</p> : null}
              </div>
            ))}
          </div>
        </div>
        <div className="drinks__photo">
          <Image
            src="/photos/drinks-02.jpg"
            alt={t.drinks.photoAlt}
            fill
            sizes="(max-width: 860px) 90vw, 36vw"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const placePhotos = ["/photos/lounge-01.png", "/photos/beach-01.png"] as const;

export function Places({ t }: { t: Copy }) {
  return (
    <section className="block places" aria-labelledby="places-title">
      <div className="wrap">
        <div className="block__head">
          <h2 className="h-section" id="places-title">
            {t.places.title}
          </h2>
          <p className="lead">{t.places.lead}</p>
        </div>
        <div className="places__grid">
          {t.places.items.map((place, index) => (
            <article className="place" key={place.title}>
              <figure>
                <Image
                  src={placePhotos[index]}
                  alt={place.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, 45vw"
                />
              </figure>
              <h3 className="h-item">{place.title}</h3>
              <p>{place.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Visit({ t }: { t: Copy }) {
  return (
    <section className="block" id="venir" aria-labelledby="venir-title">
      <div className="wrap visit__grid">
        <div>
          <h2 className="h-section" id="venir-title">
            {t.visit.title}
          </h2>
          <p className="visit__no">{t.visit.noBooking}</p>
          <dl className="info">
            <div>
              <dt>{t.visit.addressLabel}</dt>
              <dd>{t.visit.address}</dd>
            </div>
            <div>
              <dt>{t.visit.hoursLabel}</dt>
              <dd>
                {t.visit.hours}
                <br />
                <OpenStatus open={t.status.open} closed={t.status.closed} fallback="" />
              </dd>
            </div>
            <div>
              <dt>{t.visit.questionLabel}</dt>
              <dd>
                <a href={whatsappHref} {...external} {...trackAs("WhatsApp", "visit-info")}>
                  {t.visit.whatsapp} {siteConfig.contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.visit.followLabel}</dt>
              <dd>
                <a href={siteConfig.social.instagramUrl} {...external}>
                  Instagram {siteConfig.social.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
          <div className="visit__actions">
            <a className="btn btn--night" href={mapsHref} {...external} {...trackAs("Directions", "visit")}>
              {t.visit.openDirections}
            </a>
            <a className="btn btn--ghost" href={whatsappHref} {...external} {...trackAs("WhatsApp", "visit")}>
              {t.visit.writeWhatsapp}
            </a>
          </div>
        </div>
        <div className="map">
          <iframe
            title={t.visit.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={siteConfig.contact.googleMapsEmbedUrl}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function SiteFooter({ t }: { t: Copy }) {
  const contacts = [
    { label: "WhatsApp", href: whatsappHref, track: true },
    { label: "Instagram", href: siteConfig.social.instagramUrl, track: false },
    { label: "TikTok", href: siteConfig.social.tiktokUrl, track: false },
  ].filter((item) => item.href);

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <Image
              className="foot__logo"
              src="/brand/logo-beach-club.png"
              alt={t.footer.logoAlt}
              width={1144}
              height={625}
              sizes="210px"
            />
          </div>
          <div>
            <h2>{t.footer.hoursTitle}</h2>
            <p>
              {t.footer.hoursLines[0]}
              <br />
              {t.footer.hoursLines[1]}
            </p>
          </div>
          <div>
            <h2>{t.footer.addressTitle}</h2>
            <p>
              {t.footer.addressLines[0]}
              <br />
              {t.footer.addressLines[1]}
            </p>
            <p className="foot__more">
              <a href={mapsHref} {...external} {...trackAs("Directions", "footer")}>
                {t.footer.directions}
              </a>
            </p>
          </div>
          <div>
            <h2>{t.footer.contactTitle}</h2>
            <ul>
              {contacts.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...external}
                    {...(item.track ? trackAs("WhatsApp", "footer") : {})}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot__base">
          <p>{t.footer.base}</p>
          <p>
            <a className="credit" href="https://wevalto.com" {...external}>
              {t.footer.credit}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
