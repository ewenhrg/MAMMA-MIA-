import type { Site } from "../en/site";
import type { Translated } from "../types";

export const site: Translated<Site> = {
  a11y: {
    skipToContent: "Aller au contenu",
    home: "Mamma Mia Beach Club, accueil",
    language: "Langue",
    quick: "Accès rapide",
  },

  status: {
    open: "Nous sommes ouverts actuellement",
    closed: "Fermé actuellement, ouverture à 9 h",
  },

  hero: {
    logoAlt: "Mamma Mia Beach Club",
    lead: "Restaurant et lounge chicha face à la mer Rouge, à Hurghada. Venez déjeuner, dîner, fumer une chicha ou boire un verre, en salle ou en terrasse. Sans réservation.",
    directions: "Itinéraire",
    seeMenu: "Voir la carte",
    shots: [
      {
        title: "La terrasse",
        text: "Fauteuils lounge au soleil",
        alt: "La terrasse et ses fauteuils lounge, entre la salle et la mer",
      },
      {
        title: "Face à la mer",
        text: "La mer Rouge, juste devant",
        alt: "Parasols en paille et transats blancs face à la mer Rouge",
      },
      {
        title: "Le lounge",
        text: "Chicha jusqu'à 2 h du matin",
        alt: "Une cliente avec une chicha dans le lounge, le soir",
      },
    ],
    info: [
      { strong: "9 h – 2 h", text: "ouvert tous les jours" },
      { strong: "Sans réservation", text: "on vous installe" },
      { strong: "Salle ou terrasse", text: "vue sur la mer" },
    ],
  },

  newYear: {
    tagline: "La plus belle soirée du Nouvel An à Hurghada vous attend.",
    title: "Réveillon du Nouvel An",
    date: "Jeudi 31 décembre 2026, dès 21 h",
    lead: "Buffet à volonté de 21 h à 22 h 30, spectacle de feu, spectacle russe, Tanoura et danse orientale, puis DJ, compte à rebours et feu d’artifice. La fête continue jusqu’au bout de la nuit.",
    booking: "Sur réservation uniquement. Réservez votre table sur WhatsApp.",
    cta: "Réserver sur WhatsApp",
    posterAlt: "Affiche du réveillon du Nouvel An 2027 au Mamma Mia Beach Club",
    message: "Bonjour, je souhaite réserver une table pour le réveillon du Nouvel An (31 décembre). Nombre de personnes : ",
  },

  menu: {
    title: "Une vraie cuisine, servie toute la journée.",
    lead: "Grillades au charbon, poissons, pâtes et pizzas. Quelques plats de la carte :",
    columns: [
      {
        title: "Plats",
        note: "servis avec deux accompagnements",
        dishes: [
          { name: "Grilled Salmon", desc: "Saumon grillé aux herbes" },
          { name: "Mixed Seafood", desc: "Crevettes, calamars, poisson, saumon, moules" },
          { name: "Beef Tenderloin", desc: "Filet d'Angus, sauce au choix" },
          { name: "Lamb Chops", desc: "Côtelettes d'agneau grillées, riz à la coriandre" },
        ],
      },
      {
        title: "Grill au charbon",
        note: "servi avec riz, tahini et légumes grillés",
        dishes: [
          { name: "Mixed Grill", desc: "Bœuf, kofta, shish tawook et hawawshi" },
          { name: "Shish Tawook", desc: "Poulet mariné citron et ail, en brochettes" },
          { name: "Kebab 350 g", desc: "Bœuf grillé au charbon" },
          { name: "Kofta 450 g", desc: "Kofta de bœuf au charbon" },
        ],
      },
      {
        title: "Pâtes",
        note: "et pizzas au four",
        dishes: [
          { name: "Seafood Pasta", desc: "Crevettes, calamars, moules et saumon" },
          { name: "Penne Alfredo", desc: "Poulet, champignons et parmesan" },
          { name: "Spaghetti Bolognese", desc: "Bœuf et concassée de tomates" },
          { name: "Penne Arrabbiata", desc: "Sauce tomate, piment et olives" },
        ],
      },
    ],
    cta: "Voir toute la carte",
    priceNote: "Les prix de la carte sont les prix de jour, pas ceux du soir.",
  },

  lounge: {
    title: "Le lounge chicha, au calme, face à la mer.",
    lead: "Des fauteuils profonds, des chichas préparées avec soin, et le temps de les apprécier. On s'y installe après le dîner, ou juste pour la soirée. En fond, de la musique française et de l'afro house.",
    photoAlt: "Une cliente avec une chicha sur la terrasse, le soir",
    facts: [
      { term: "Jusqu'à 2 h", text: "La chicha est servie toute la nuit" },
      { term: "Dedans ou dehors", text: "Lounge intérieur ou terrasse" },
      { term: "Avec un verre", text: "Jus frais, thé, café" },
      { term: "Le football", text: "Les grands matchs sur deux écrans" },
    ],
  },

  drinks: {
    title: "Juste un verre ? Asseyez‑vous.",
    lead: "Pas besoin de manger pour s'asseoir. Café, thé, jus pressés, smoothies : restez une demi-heure ou tout l'après-midi.",
    photoAlt: "Boisson aux fruits servie sur le comptoir",
    items: [
      { name: "Spanish Latte", desc: "" },
      { name: "Turkish Coffee", desc: "" },
      { name: "Iced Coffee", desc: "" },
      { name: "Tea Pot", desc: "" },
      { name: "Florida", desc: "Fraise, mangue, goyave" },
      { name: "Mama Mia", desc: "Avocat, kiwi, banane, lait, miel, noix" },
    ],
  },

  places: {
    title: "Dedans ou dehors, c'est vous qui choisissez.",
    lead: "Les deux espaces servent toute la carte, de 9 h à 2 h du matin.",
    items: [
      {
        title: "La salle",
        text: "Climatisée et lumineuse, avec un grand écran pour les matchs.",
        alt: "La salle intérieure climatisée, fauteuils turquoise et bois",
      },
      {
        title: "La terrasse et la plage",
        text: "Fauteuils lounge, palmiers et la mer Rouge à quelques pas.",
        alt: "La plage avec palmiers, parasols en paille et transats",
      },
    ],
  },

  visit: {
    title: "Venir chez Mamma Mia",
    noBooking: "Pas de réservation. Passez, on vous installe.",
    addressLabel: "Adresse",
    address: "Centre-ville de Hurghada, près de la marina",
    hoursLabel: "Horaires",
    hours: "De 9 h du matin à 2 h du matin, tous les jours",
    questionLabel: "Une question",
    whatsapp: "WhatsApp",
    followLabel: "Suivre",
    openDirections: "Ouvrir l'itinéraire",
    writeWhatsapp: "Écrire sur WhatsApp",
    mapTitle: "Carte : Mamma Mia à Hurghada",
  },

  footer: {
    logoAlt: "Mamma Mia Beach Club",
    hoursTitle: "Horaires",
    hoursLines: ["9 h – 2 h, tous les jours", "Sans réservation"],
    addressTitle: "Adresse",
    addressLines: ["Centre-ville de Hurghada,", "près de la marina"],
    directions: "Itinéraire",
    contactTitle: "Contact",
    base: "Mamma Mia Beach Club, Hurghada, Égypte.",
    credit: "Site créé par WEVALTO",
  },

  quick: {
    directions: "Itinéraire",
    menu: "La carte",
  },
};
