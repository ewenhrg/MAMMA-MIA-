export const home = {
  loader: {
    line: "Restaurant • Shisha lounge • Sea view",
    place: "Hurghada, Egypt",
  },

  hero: {
    eyebrow: "Hurghada, Egypt",
    title: ["Fine food.", "Facing the *sea.*"],
    lead: "A quality restaurant and shisha lounge on the Red Sea. Lunch, dinner or just a drink — inside or out on the terrace.",
    walkIn: "No booking needed — walk in, day or evening",
    scroll: "Discover the place",
    marquee: [
      "Restaurant",
      "Shisha lounge",
      "Sea view",
      "Terrace & indoor room",
      "No booking needed",
      "Open day & evening",
    ],
  },

  experience: {
    eyebrow: "The place",
    title: ["A restaurant", "by the *sea.*"],
    lead: "Mamma Mia is a quality restaurant and shisha lounge in Hurghada, set right on the Red Sea. Come for a meal, a shisha or simply a drink with a view.",
    body: "No need to book: walk in whenever you like, from lunchtime to late evening. Take a table inside in the cool, or outside on the terrace facing the water — there is always a seat waiting for you.",
    pillars: [
      {
        title: "Quality restaurant",
        body: "Carefully prepared dishes and attentive service, from lunch to dinner.",
      },
      {
        title: "Shisha lounge",
        body: "Deep armchairs, a calm atmosphere and quality shisha, day and evening.",
      },
      {
        title: "Facing the sea",
        body: "A wide terrace looking straight out over the Red Sea.",
      },
      {
        title: "Inside or outside",
        body: "A cool indoor room or the open-air terrace — your choice.",
      },
      {
        title: "Just a drink",
        body: "Fresh juices, coffee and virgin cocktails, no meal required.",
      },
      {
        title: "No booking",
        body: "Walk in when you like. We find you a table, day or evening.",
      },
    ],
  },

  beach: {
    eyebrow: "The setting",
    title: ["Sea view,", "*all day long.*"],
    lead: "The Red Sea, right in front of your table.",
    body: "Our terrace and beach open straight onto the water. Sit back in a lounge armchair, order something cold and enjoy the view — whether you stay an hour or the whole afternoon.",
    notes: [
      { label: "Setting", value: "Terrace and beach on the Red Sea" },
      { label: "Seating", value: "Indoor room or outdoor terrace" },
      { label: "Booking", value: "Not needed — just come by" },
    ],
  },

  food: {
    eyebrow: "The restaurant",
    title: ["Quality cooking,", "a sea *view.*"],
    lead: "A real restaurant, with dishes worth coming back for.",
    body: "Fresh ingredients, generous plates and careful service. Lunch on the terrace or dinner by the sea: our full menu is served all day, inside or outside, without a reservation.",
    menuNote: "Our full menu is served all day, indoors and on the terrace.",
    menuCta: "See the menu",
  },

  drinks: {
    eyebrow: "The bar",
    title: ["Come for", "a *drink.*"],
    lead: "No need to eat — a drink with a view is reason enough.",
    body: "Fresh juices, coffee, soft drinks and virgin cocktails, served inside or on the terrace facing the sea. Drop by for half an hour or stay the afternoon.",
    badge: "100% alcohol-free",
    tags: ["Fresh juices", "Virgin cocktails", "Coffee & tea", "Inside or outside"],
  },

  shisha: {
    eyebrow: "The lounge",
    title: ["Shisha", "lounge,", "*by the sea.*"],
    lead: "Comfortable armchairs, quality shisha and a calm atmosphere.",
    body: "Settle into the lounge, inside or on the terrace, and take your time. Our shisha is prepared with care and served all day and all evening — the perfect pause after a meal or with friends.",
  },

  sunset: {
    eyebrow: "Golden hour",
    title: "The sun goes *down.*",
    lead: "The sky turns gold over the Red Sea — the best moment of the day for dinner on the terrace.",
  },

  nightlife: {
    eyebrow: "The evening",
    title: ["Dinner and shisha", "under the *stars.*"],
    lead: "Evenings at Mamma Mia are calm, warm and relaxed.",
    body: "Soft lighting on the terrace, the sound of the sea and a table waiting for you. Come for dinner, a shisha or a last drink — no booking needed, even in the evening.",
    tags: ["Dinner", "Shisha lounge", "Sea breeze", "No booking"],
  },

  sports: {
    eyebrow: "Match days",
    title: ["The match,", "*in comfort.*"],
    lead: "Two big screens, in a calm lounge setting.",
    body: "Football and live sport on two large screens, with a good meal, a shisha and the sea behind you. Just come by — no booking needed.",
    features: [
      { title: "Two large screens", body: "Set up so there is no bad seat." },
      { title: "Football & live sport", body: "The big fixtures and the big moments." },
      { title: "Full menu", body: "Kitchen and drinks running through the match." },
    ],
    scheduleNote:
      "Fixtures are announced on our Instagram. No booking needed — just come by.",
  },

  events: {
    eyebrow: "What's on",
    title: ["Coming up", "at *Mamma Mia.*"],
    lead: "Match days and special moments at Mamma Mia.",
    categories: {
      football: "Football",
      live: "Live event",
      music: "Music",
      special: "Special day",
    },
    reserve: "Get directions",
  },

  gallery: {
    eyebrow: "The look",
    title: ["Mamma Mia,", "*frame by frame.*"],
    lead: "The terrace, the plates, the glasses, the lounge and the sea.",
    categories: {
      all: "All",
      beach: "Sea view",
      food: "Restaurant",
      drinks: "Drinks",
      lounge: "Lounge",
      nights: "Evening",
      events: "Sport",
    },
  },

  social: {
    eyebrow: "Social",
    title: ["Follow", "*Mamma Mia.*"],
    lead: "Dishes, shisha, sunsets over the sea and life at Mamma Mia, day after day in Hurghada.",
  },

  location: {
    eyebrow: "Find us",
    title: ["On the Red Sea,", "in *Hurghada.*"],
    lead: "No booking needed. Come by for lunch, dinner, a shisha or a drink.",
    addressLabel: "Address",
    addressPending:
      "Right in the centre of Hurghada, near the marina.",
    mapLabel: "Map of Mamma Mia Restaurant & Lounge in Hurghada",
    hoursLabel: "Opening hours",
    hoursPending: "Open day and evening. Ask us for today's hours on Instagram or WhatsApp.",
    contactLabel: "Contact",
  },

  finalCta: {
    title: "See you at *Mamma Mia.*",
    lead: "No booking needed. Fine food, shisha lounge and a drink facing the sea — just come by.",
  },
} as const;

export type Home = typeof home;
