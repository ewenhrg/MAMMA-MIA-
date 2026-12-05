import type { Home } from "../en/home";
import type { Translated } from "../types";

export const home: Translated<Home> = {
  loader: {
    line: "Restaurant • Lounge chicha • Vue mer",
    place: "Hurghada, Égypte",
  },

  hero: {
    eyebrow: "Hurghada, Égypte",
    title: ["Bonne table.", "Face à la *mer.*"],
    lead: "Un restaurant de qualité et un lounge chicha au bord de la mer Rouge. Déjeuner, dîner ou simplement boire un verre, en intérieur ou en terrasse.",
    walkIn: "Sans réservation — venez quand vous voulez, le jour comme le soir",
    scroll: "Découvrir le lieu",
    marquee: [
      "Restaurant",
      "Lounge chicha",
      "Vue mer",
      "Terrasse & salle intérieure",
      "Sans réservation",
      "Ouvert jour & soir",
    ],
  },

  experience: {
    eyebrow: "Le lieu",
    title: ["Un restaurant", "face à la *mer.*"],
    lead: "Mamma Mia, c'est un restaurant de qualité et un lounge chicha à Hurghada, posé au bord de la mer Rouge. On y vient pour un repas, une chicha ou simplement un verre avec vue.",
    body: "Pas besoin de réserver : venez quand vous voulez, du déjeuner jusqu'en fin de soirée. Installez-vous à l'intérieur, au frais, ou dehors sur la terrasse face à la mer — il y a toujours une table pour vous.",
    pillars: [
      {
        title: "Restaurant de qualité",
        body: "Des plats préparés avec soin et un service attentionné, du midi au soir.",
      },
      {
        title: "Lounge chicha",
        body: "Fauteuils confortables, ambiance calme et chichas de qualité, jour et soir.",
      },
      {
        title: "Face à la mer",
        body: "Une grande terrasse ouverte directement sur la mer Rouge.",
      },
      {
        title: "Intérieur ou extérieur",
        body: "Une salle intérieure au frais ou la terrasse en plein air, à vous de choisir.",
      },
      {
        title: "Juste un verre",
        body: "Jus frais, café et cocktails sans alcool, sans obligation de manger.",
      },
      {
        title: "Sans réservation",
        body: "Venez quand vous voulez. On vous trouve une table, le jour comme le soir.",
      },
    ],
  },

  beach: {
    eyebrow: "Le cadre",
    title: ["Vue mer,", "*toute la journée.*"],
    lead: "La mer Rouge, juste devant votre table.",
    body: "Notre terrasse et notre plage s'ouvrent directement sur l'eau. Installez-vous dans un fauteuil lounge, commandez quelque chose de frais et profitez de la vue, que vous restiez une heure ou tout l'après-midi.",
    notes: [
      { label: "Cadre", value: "Terrasse et plage sur la mer Rouge" },
      { label: "Places", value: "Salle intérieure ou terrasse extérieure" },
      { label: "Réservation", value: "Inutile — passez simplement" },
    ],
  },

  food: {
    eyebrow: "Le restaurant",
    title: ["Une cuisine soignée,", "vue sur la *mer.*"],
    lead: "Un vrai restaurant, avec des plats qui donnent envie de revenir.",
    body: "Des produits frais, des assiettes généreuses et un service soigné. Déjeuner en terrasse ou dîner face à la mer : toute notre carte est servie toute la journée, à l'intérieur comme à l'extérieur, sans réservation.",
    menuNote: "Toute notre carte est servie toute la journée, en salle et en terrasse.",
    menuCta: "Voir la carte",
  },

  drinks: {
    eyebrow: "Le bar",
    title: ["Venez boire", "un *verre.*"],
    lead: "Pas besoin de manger : un verre avec vue, c'est déjà une bonne raison.",
    body: "Jus frais, café, softs et cocktails sans alcool, servis en salle ou sur la terrasse face à la mer. Passez une demi-heure ou restez tout l'après-midi.",
    badge: "100 % sans alcool",
    tags: ["Jus frais", "Cocktails sans alcool", "Café & thé", "Intérieur ou terrasse"],
  },

  shisha: {
    eyebrow: "Le lounge",
    title: ["Lounge", "chicha,", "*face à la mer.*"],
    lead: "Fauteuils confortables, chichas de qualité et ambiance calme.",
    body: "Installez-vous dans le lounge, à l'intérieur ou en terrasse, et prenez votre temps. Nos chichas sont préparées avec soin et servies toute la journée et toute la soirée : la pause idéale après un repas ou entre amis.",
  },

  sunset: {
    eyebrow: "L'heure dorée",
    title: "Le soleil se *couche.*",
    lead: "Le ciel se dore au-dessus de la mer Rouge : le plus beau moment pour dîner en terrasse.",
  },

  nightlife: {
    eyebrow: "Le soir",
    title: ["Dîner et chicha", "sous les *étoiles.*"],
    lead: "Le soir, Mamma Mia est calme, chaleureux et détendu.",
    body: "Une lumière douce sur la terrasse, le bruit de la mer et une table qui vous attend. Venez dîner, fumer une chicha ou boire un dernier verre — sans réservation, même le soir.",
    tags: ["Dîner", "Lounge chicha", "Air marin", "Sans réservation"],
  },

  sports: {
    eyebrow: "Soirs de match",
    title: ["Le match,", "*confortablement.*"],
    lead: "Deux grands écrans, dans un cadre lounge et calme.",
    body: "Le football et le sport en direct sur deux grands écrans, avec un bon repas, une chicha et la mer derrière vous. Passez simplement, pas besoin de réserver.",
    features: [
      { title: "Deux grands écrans", body: "Installés pour qu'aucune place ne soit mauvaise." },
      { title: "Football & sport en direct", body: "Les grandes affiches et les grands moments." },
      { title: "Carte complète", body: "Cuisine et boissons assurées pendant tout le match." },
    ],
    scheduleNote:
      "Les matchs sont annoncés sur notre Instagram. Pas besoin de réserver, venez simplement.",
  },

  events: {
    eyebrow: "À l'affiche",
    title: ["Bientôt", "chez *Mamma Mia.*"],
    lead: "Soirs de match et moments spéciaux à Mamma Mia.",
    categories: {
      football: "Football",
      live: "Événement live",
      music: "Musique",
      special: "Journée spéciale",
    },
    reserve: "Itinéraire",
  },

  gallery: {
    eyebrow: "L'atmosphère",
    title: ["Mamma Mia,", "*image par image.*"],
    lead: "La terrasse, les assiettes, les verres, le lounge et la mer.",
    categories: {
      all: "Tout",
      beach: "Vue mer",
      food: "Restaurant",
      drinks: "Boissons",
      lounge: "Lounge",
      nights: "Le soir",
      events: "Sport",
    },
  },

  social: {
    eyebrow: "Réseaux",
    title: ["Suivez", "*Mamma Mia.*"],
    lead: "Nos plats, nos chichas, les couchers de soleil sur la mer et la vie de Mamma Mia, jour après jour à Hurghada.",
  },

  location: {
    eyebrow: "Nous trouver",
    title: ["Sur la mer Rouge,", "à *Hurghada.*"],
    lead: "Sans réservation. Passez pour déjeuner, dîner, fumer une chicha ou boire un verre.",
    addressLabel: "Adresse",
    addressPending:
      "En plein centre-ville de Hurghada, proche de la marina.",
    mapLabel: "Carte de Mamma Mia Restaurant & Lounge à Hurghada",
    hoursLabel: "Horaires",
    hoursPending: "Ouvert le jour et le soir. Demandez-nous les horaires du jour sur Instagram ou WhatsApp.",
    contactLabel: "Contact",
  },

  finalCta: {
    title: "À bientôt chez *Mamma Mia.*",
    lead: "Sans réservation. Une bonne table, un lounge chicha et un verre face à la mer — passez simplement.",
  },
};
