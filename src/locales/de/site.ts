import type { Site } from "../en/site";
import type { Translated } from "../types";

export const site: Translated<Site> = {
  a11y: {
    skipToContent: "Zum Inhalt springen",
    home: "Mamma Mia Beach Club, Startseite",
    language: "Sprache",
    quick: "Schnellzugriff",
  },

  status: {
    open: "Jetzt geöffnet",
    closed: "Jetzt geschlossen, öffnet um 9 Uhr",
  },

  hero: {
    logoAlt: "Mamma Mia Beach Club",
    lead: "Restaurant und Shisha-Lounge direkt am Roten Meer in Hurghada. Kommen Sie zum Mittag- oder Abendessen, für eine Shisha oder einfach auf einen Drink, drinnen oder auf der Terrasse. Ohne Reservierung.",
    directions: "Route",
    seeMenu: "Zur Speisekarte",
    shots: [
      {
        title: "Die Terrasse",
        text: "Lounge-Sessel in der Sonne",
        alt: "Die Terrasse mit Lounge-Sesseln zwischen Innenraum und Meer",
      },
      {
        title: "Am Meer",
        text: "Das Rote Meer direkt vor Ihnen",
        alt: "Strohschirme und weiße Liegen am Roten Meer",
      },
      {
        title: "Die Lounge",
        text: "Shisha bis 2 Uhr morgens",
        alt: "Ein Gast mit Shisha in der Lounge am Abend",
      },
    ],
    info: [
      { strong: "9 – 2 Uhr", text: "täglich geöffnet" },
      { strong: "Ohne Reservierung", text: "wir finden Ihren Platz" },
      { strong: "Drinnen oder draußen", text: "mit Meerblick" },
    ],
  },

  newYear: {
    tagline: "Die schönste Silvesternacht in Hurghada erwartet Sie.",
    title: "Silvester",
    date: "Donnerstag, 31. Dezember 2026, ab 21 Uhr",
    lead: "All-you-can-eat-Buffet von 21 bis 22:30 Uhr, Feuershow, russische Show, Tanoura-Show und Bauchtanz, danach DJ, Countdown und Feuerwerk. Gefeiert wird bis spät in die Nacht.",
    booking: "Nur mit Reservierung. Reservieren Sie Ihren Tisch per WhatsApp.",
    cta: "Per WhatsApp reservieren",
    posterAlt: "Plakat der Silvesterfeier 2027 im Mamma Mia Beach Club",
    message: "Hallo, ich möchte einen Tisch für Silvester (31. Dezember) reservieren. Anzahl der Personen: ",
  },

  menu: {
    title: "Echte Küche, den ganzen Tag.",
    lead: "Holzkohlegrill, Fisch, Pasta und Pizza. Ein paar Gerichte aus der Karte:",
    columns: [
      {
        title: "Hauptgerichte",
        note: "mit zwei Beilagen",
        dishes: [
          { name: "Grilled Salmon", desc: "Gegrillter Lachs mit Kräutern" },
          { name: "Mixed Seafood", desc: "Garnelen, Calamari, Fisch, Lachs, Muscheln" },
          { name: "Beef Tenderloin", desc: "Angus-Filet, Sauce nach Wahl" },
          { name: "Lamb Chops", desc: "Gegrillte Lammkoteletts, Koriander-Reis" },
        ],
      },
      {
        title: "Holzkohlegrill",
        note: "mit Reis, Tahini und Grillgemüse",
        dishes: [
          { name: "Mixed Grill", desc: "Rind, Kofta, Shish Tawook und Hawawshi" },
          { name: "Shish Tawook", desc: "Hähnchenspieße in Zitrone und Knoblauch" },
          { name: "Kebab 350 g", desc: "Rind vom Holzkohlegrill" },
          { name: "Kofta 450 g", desc: "Rinder-Kofta vom Holzkohlegrill" },
        ],
      },
      {
        title: "Pasta",
        note: "und Pizza aus dem Ofen",
        dishes: [
          { name: "Seafood Pasta", desc: "Garnelen, Calamari, Muscheln und Lachs" },
          { name: "Penne Alfredo", desc: "Hähnchen, Pilze und Parmesan" },
          { name: "Spaghetti Bolognese", desc: "Rind und Tomaten" },
          { name: "Penne Arrabbiata", desc: "Tomatensauce, Chili und Oliven" },
        ],
      },
    ],
    cta: "Ganze Speisekarte",
    priceNote: "Die Preise auf der Karte sind Tagespreise, nicht die Abendpreise.",
  },

  lounge: {
    title: "Die Shisha-Lounge, ruhig, am Meer.",
    lead: "Tiefe Sessel, sorgfältig zubereitete Shishas und Zeit, sie zu genießen. Nach dem Abendessen oder einfach für den Abend. Im Hintergrund läuft französische Musik und Afro House.",
    photoAlt: "Ein Gast mit Shisha auf der Terrasse am Abend",
    facts: [
      { term: "Bis 2 Uhr", text: "Shisha gibt es die ganze Nacht" },
      { term: "Drinnen oder draußen", text: "Lounge innen oder Terrasse" },
      { term: "Mit einem Drink", text: "Frische Säfte, Tee, Kaffee" },
      { term: "Fußball", text: "Die großen Spiele auf zwei Bildschirmen" },
    ],
  },

  drinks: {
    title: "Nur etwas trinken? Setzen Sie sich.",
    lead: "Sie müssen nicht essen, um Platz zu nehmen. Kaffee, Tee, frische Säfte, Smoothies: bleiben Sie eine halbe Stunde oder den ganzen Nachmittag.",
    photoAlt: "Ein Fruchtgetränk auf der Theke",
    items: [
      { name: "Spanish Latte", desc: "" },
      { name: "Turkish Coffee", desc: "" },
      { name: "Iced Coffee", desc: "" },
      { name: "Tea Pot", desc: "" },
      { name: "Florida", desc: "Erdbeere, Mango, Guave" },
      { name: "Mama Mia", desc: "Avocado, Kiwi, Banane, Milch, Honig, Nüsse" },
    ],
  },

  places: {
    title: "Drinnen oder draußen, Sie haben die Wahl.",
    lead: "Beide servieren die ganze Karte, von 9 bis 2 Uhr.",
    items: [
      {
        title: "Der Innenraum",
        text: "Klimatisiert und hell, mit großem Bildschirm für die Spiele.",
        alt: "Der klimatisierte Innenraum mit türkisen Sesseln und Holz",
      },
      {
        title: "Terrasse und Strand",
        text: "Lounge-Sessel, Palmen und das Rote Meer nur ein paar Schritte entfernt.",
        alt: "Der Strand mit Palmen, Strohschirmen und Liegen",
      },
    ],
  },

  visit: {
    title: "So finden Sie uns",
    noBooking: "Keine Reservierung nötig. Kommen Sie einfach vorbei.",
    addressLabel: "Adresse",
    address: "Zentrum von Hurghada, nahe der Marina",
    hoursLabel: "Öffnungszeiten",
    hours: "Von 9 bis 2 Uhr morgens, täglich",
    questionLabel: "Eine Frage",
    whatsapp: "WhatsApp",
    followLabel: "Folgen",
    openDirections: "Route öffnen",
    writeWhatsapp: "Auf WhatsApp schreiben",
    mapTitle: "Karte: Mamma Mia in Hurghada",
  },

  footer: {
    logoAlt: "Mamma Mia Beach Club",
    hoursTitle: "Öffnungszeiten",
    hoursLines: ["9 – 2 Uhr, täglich", "Ohne Reservierung"],
    addressTitle: "Adresse",
    addressLines: ["Zentrum von Hurghada,", "nahe der Marina"],
    directions: "Route",
    contactTitle: "Kontakt",
    base: "Mamma Mia Beach Club, Hurghada, Ägypten.",
    credit: "Website von WEVALTO",
  },

  quick: {
    directions: "Route",
    menu: "Speisekarte",
  },
};
