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
        <a className="brand" href={`/${lang}`} aria-label={t.a11y.home}>
          <Image src="/brand/sun-mark.png" alt="" width={664} height={350} priority />
        </a>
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
