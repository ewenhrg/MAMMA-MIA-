import type { Site } from "../en/site";
import type { Translated } from "../types";

export const site: Translated<Site> = {
  a11y: {
    skipToContent: "Перейти к содержимому",
    home: "Mamma Mia Beach Club, главная",
    language: "Язык",
    quick: "Быстрый доступ",
  },

  status: {
    open: "Сейчас открыто",
    closed: "Сейчас закрыто, откроемся в 9:00",
  },

  hero: {
    logoAlt: "Mamma Mia Beach Club",
    lead: "Ресторан и кальянный лаунж на берегу Красного моря в Хургаде. Приходите на обед, ужин, кальян или просто выпить что-нибудь, в зале или на террасе. Бронировать не нужно.",
    directions: "Маршрут",
    seeMenu: "Меню",
    shots: [
      {
        title: "Терраса",
        text: "Лаунж-кресла на солнце",
        alt: "Терраса с лаунж-креслами между залом и морем",
      },
      {
        title: "У моря",
        text: "Красное море прямо перед вами",
        alt: "Соломенные зонтики и белые шезлонги у Красного моря",
      },
      {
        title: "Лаунж",
        text: "Кальян до 2 часов ночи",
        alt: "Гостья с кальяном в лаунже вечером",
      },
    ],
    info: [
      { strong: "9:00 – 2:00", text: "ежедневно" },
      { strong: "Без брони", text: "мы вас посадим" },
      { strong: "Зал или терраса", text: "с видом на море" },
    ],
  },

  /** Around the events added in /admin; their own title and text come from there. */
  events: {
    label: "События в Mamma Mia",
    next: "Скоро",
    /** Followed by the start time. */
    from: "с",
  },

  menu: {
    title: "Настоящая кухня, весь день.",
    lead: "Гриль на углях, рыба, паста и пицца. Несколько блюд из меню:",
    columns: [
      {
        title: "Основные блюда",
        note: "подаются с двумя гарнирами",
        dishes: [
          { name: "Grilled Salmon", desc: "Лосось на гриле с травами" },
          { name: "Mixed Seafood", desc: "Креветки, кальмары, рыба, лосось, мидии" },
          { name: "Beef Tenderloin", desc: "Филе ангус, соус на выбор" },
          { name: "Lamb Chops", desc: "Бараньи котлеты на гриле, рис с кинзой" },
        ],
      },
      {
        title: "Гриль на углях",
        note: "с рисом, тахини и овощами гриль",
        dishes: [
          { name: "Mixed Grill", desc: "Говядина, кофта, шиш-тавук и хавауши" },
          { name: "Shish Tawook", desc: "Шашлычки из курицы в лимоне и чесноке" },
          { name: "Kebab 350 g", desc: "Говядина на углях" },
          { name: "Kofta 450 g", desc: "Кофта из говядины на углях" },
        ],
      },
      {
        title: "Паста",
        note: "и пицца из печи",
        dishes: [
          { name: "Seafood Pasta", desc: "Креветки, кальмары, мидии и лосось" },
          { name: "Penne Alfredo", desc: "Курица, грибы и пармезан" },
          { name: "Spaghetti Bolognese", desc: "Говядина и томаты" },
          { name: "Penne Arrabbiata", desc: "Томатный соус, перец чили и оливки" },
        ],
      },
    ],
    cta: "Всё меню",
    priceNote: "Цены в меню дневные, вечером цены другие.",
  },

  lounge: {
    title: "Кальянный лаунж, спокойно, у моря.",
    lead: "Глубокие кресла, кальяны, приготовленные с заботой, и время, чтобы ими насладиться. Заходите после ужина или просто на вечер. Фоном звучит французская музыка и афро-хаус.",
    photoAlt: "Гостья с кальяном на террасе вечером",
    facts: [
      { term: "До 2:00", text: "Кальян подаём всю ночь" },
      { term: "Внутри или снаружи", text: "Лаунж в зале или на террасе" },
      { term: "С напитком", text: "Свежие соки, чай, кофе" },
      { term: "Футбол", text: "Главные матчи на двух экранах" },
    ],
  },

  drinks: {
    title: "Просто выпить? Присаживайтесь.",
    lead: "Не обязательно заказывать еду. Кофе, чай, свежевыжатые соки, смузи: оставайтесь на полчаса или на весь день.",
    photoAlt: "Фруктовый напиток на барной стойке",
    items: [
      { name: "Spanish Latte", desc: "" },
      { name: "Turkish Coffee", desc: "" },
      { name: "Iced Coffee", desc: "" },
      { name: "Tea Pot", desc: "" },
      { name: "Florida", desc: "Клубника, манго, гуава" },
      { name: "Mama Mia", desc: "Авокадо, киви, банан, молоко, мёд, орехи" },
    ],
  },

  places: {
    title: "Внутри или снаружи, выбирайте сами.",
    lead: "В обоих местах подают всё меню, с 9:00 до 2:00.",
    items: [
      {
        title: "Зал",
        text: "С кондиционером и светлый, с большим экраном для матчей.",
        alt: "Зал с кондиционером, бирюзовые кресла и дерево",
      },
      {
        title: "Терраса и пляж",
        text: "Лаунж-кресла, пальмы и Красное море в двух шагах.",
        alt: "Пляж с пальмами, соломенными зонтиками и шезлонгами",
      },
    ],
  },

  visit: {
    title: "Как нас найти",
    noBooking: "Бронировать не нужно. Просто приходите, мы вас посадим.",
    addressLabel: "Адрес",
    address: "Центр Хургады, рядом с мариной",
    hoursLabel: "Часы работы",
    hours: "С 9:00 до 2:00, ежедневно",
    questionLabel: "Вопрос",
    whatsapp: "WhatsApp",
    followLabel: "Мы в соцсетях",
    openDirections: "Открыть маршрут",
    writeWhatsapp: "Написать в WhatsApp",
    mapTitle: "Карта: Mamma Mia в Хургаде",
  },

  footer: {
    logoAlt: "Mamma Mia Beach Club",
    hoursTitle: "Часы работы",
    hoursLines: ["9:00 – 2:00, ежедневно", "Без брони"],
    addressTitle: "Адрес",
    addressLines: ["Центр Хургады,", "рядом с мариной"],
    directions: "Маршрут",
    contactTitle: "Контакты",
    base: "Mamma Mia Beach Club, Хургада, Египет.",
    credit: "Сайт создан WEVALTO",
  },

  quick: {
    directions: "Маршрут",
    menu: "Меню",
  },
};
