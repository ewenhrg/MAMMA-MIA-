/** A paid booking for the New Year's Eve evening, entered in /admin. */
export type Reservation = {
  id: string;
  /** Ticket number, shown as NYE-001. */
  number: number;
  firstName: string;
  lastName: string;
  /** As typed, with the country code, e.g. "+33 6 12 34 56 78". */
  phone: string;
  guests: number;
  /** Amount already paid, in euros. */
  paid: number;
  /** Amount left to pay at the door, in euros. */
  due: number;
  /** Full price, in euros, kept so that correcting an amount paid never changes it. See priceOf. */
  price?: number;
  /** How the guest paid, ticked in /admin. Several can be true; missing until first ticked. */
  cash?: boolean;
  link?: boolean;
  indoor?: boolean;
  /** Amount paid through each box, in euros, asked as soon as one is ticked. */
  split?: Partial<Record<PaymentBox, number>>;
  /** Ticked in /admin when the guest did not come: nothing is left to pay, and `price` keeps what was. */
  noShow?: boolean;
  /** ISO date-time the booking was entered. */
  createdAt: string;
};

/** The boxes ticked for each booking in /admin; `how` follows "Payé" in the PDF lists. */
export const PAYMENT_BOXES = [
  { name: "cash", label: "Cash", how: "en cash", question: "Combien en cash ?" },
  { name: "link", label: "Link", how: "par link", question: "Combien par link ?" },
  { name: "indoor", label: "Indoor", how: "en indoor", question: "Combien en indoor ?" },
] as const;
export type PaymentBox = (typeof PAYMENT_BOXES)[number]["name"];

/** The payment boxes ticked for a booking. */
export const waysPaid = (r: Reservation) => PAYMENT_BOXES.filter(({ name }) => r[name]);

const cents = (value: number) => Math.round(value * 100);

/** Full price of a booking; older ones only hold what is paid and what is left. */
export const priceOf = (r: Reservation) => r.price ?? (cents(r.paid) + cents(r.due)) / 100;

/** What is left to pay on a booking once `paid` is paid; nothing when the guest did not come. */
export const dueAfter = (r: Reservation, paid: number) =>
  r.noShow ? 0 : Math.max(0, cents(priceOf(r)) - cents(paid)) / 100;

/** What a guest who did not come would still have had to pay. */
export const cancelledOf = (r: Reservation) => (r.noShow ? dueAfter({ ...r, noShow: false }, r.paid) : 0);

/**
 * How much was paid through each ticked box. With a single box and no amount
 * entered, all that is paid went through it. Null when an amount is missing or
 * when they no longer add up to the amount paid.
 */
export const paidByBox = (r: Reservation): Partial<Record<PaymentBox, number>> | null => {
  const ways = waysPaid(r);
  if (ways.length === 1 && r.paid > 0 && r.split?.[ways[0].name] === undefined) return { [ways[0].name]: r.paid };
  const amounts = ways.map(({ name }) => r.split?.[name]);
  if (amounts.some((amount) => amount === undefined)) return null;
  const sum = amounts.reduce<number>((total, amount) => total + cents(amount ?? 0), 0);
  return sum === cents(r.paid) ? Object.fromEntries(ways.map(({ name }, i) => [name, amounts[i]])) : null;
};

export const ticketCode = (number: number) => `NYE-${String(number).padStart(3, "0")}`;
