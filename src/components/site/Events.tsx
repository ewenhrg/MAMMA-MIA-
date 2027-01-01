import Image from "next/image";
import type { VenueEvent } from "@/lib/events/types";
import { ogLocale, type Dict, type Locale } from "@/lib/i18n";

type Copy = Dict["site"];

/** "2027-01-14" as "Thursday 14 January", in the page's language. */
const formatDay = (date: string, lang: Locale) => {
  const text = new Intl.DateTimeFormat(ogLocale[lang].replace("_", "-"), {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** "21:30" as "9:30 pm", "21 h 30", "21:30 Uhr" or "21:30". */
const formatTime = (time: string, lang: Locale) => {
  const [hours, minutes] = time.split(":");
  const hour = Number(hours);
  const round = minutes === "00";
  if (lang === "en") return `${hour % 12 || 12}${round ? "" : `:${minutes}`} ${hour < 12 ? "am" : "pm"}`;
  if (lang === "fr") return `${hour} h${round ? "" : ` ${minutes}`}`;
  if (lang === "de") return `${round ? hour : `${hour}:${minutes}`} Uhr`;
  return `${hour}:${minutes}`;
};

/** Keeps "dès 21 h 30" on one line. */
const unbroken = (text: string) => text.replaceAll(" ", "\u00a0");

/** The next event in full, then the following ones in short. Nothing at all when there is none. */
export function Events({ events, t, lang }: { events: VenueEvent[]; t: Copy; lang: Locale }) {
  const [first, ...others] = events;
  if (!first) return null;

  const words = (event: VenueEvent) => ({
    title: lang === "fr" ? event.title.fr : event.title.en,
    text: lang === "fr" ? event.description.fr : event.description.en,
    when: formatDay(event.date, lang) + (event.time ? `, ${unbroken(`${t.events.from} ${formatTime(event.time, lang)}`)}` : ""),
  });
  const main = words(first);

  return (
    <section className="block events" id="events" aria-label={t.events.label}>
      <div className="wrap">
        <article className={first.image ? "event" : "event event--text"}>
          {first.image ? (
            <Image
              className="event__image"
              src={first.image}
              alt={main.title}
              width={1200}
              height={1500}
              sizes="(max-width: 860px) 90vw, 560px"
            />
          ) : null}
          <div>
            <h2 className="h-section">{main.title}</h2>
            <p className="event__when">{main.when}</p>
            <p className="lead event__text">{main.text}</p>
          </div>
        </article>

        {others.length > 0 ? (
          <div className="events__next">
            <h3 className="h-item">{t.events.next}</h3>
            <ul>
              {others.map((event) => {
                const copy = words(event);
                return (
                  <li key={event.id}>
                    {event.image ? (
                      <Image src={event.image} alt="" width={240} height={300} sizes="120px" />
                    ) : null}
                    <div>
                      <h4>{copy.title}</h4>
                      <p className="event__when">{copy.when}</p>
                      <p className="event__text">{copy.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
