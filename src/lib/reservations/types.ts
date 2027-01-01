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
  /** How the guest paid, ticked in /admin. Several can be true; missing until first ticked. */
  cash?: boolean;
  link?: boolean;
  indoor?: boolean;
  /** Amount paid through each box, in euros, asked when several are ticked. */
  split?: Partial<Record<PaymentBox, number>>;
  /** ISO date-time the booking was entered. */
  createdAt: string;
};

/** The boxes ticked for each booking in /admin; `how` follows "Paid" in the PDF lists. */
export const PAYMENT_BOXES = [
  { name: "cash", label: "Cash", how: "in cash", question: "Combien en cash ?" },
  { name: "link", label: "Link", how: "by link", question: "Combien par link ?" },
  { name: "indoor", label: "Indoor", how: "indoor", question: "Combien en indoor ?" },
] as const;
export type PaymentBox = (typeof PAYMENT_BOXES)[number]["name"];

/** The payment boxes ticked for a booking. */
export const waysPaid = (r: Reservation) => PAYMENT_BOXES.filter(({ name }) => r[name]);

const cents = (value: number) => Math.round(value * 100);

/**
 * How much was paid through each ticked box. Null when several boxes are ticked
 * and their amounts are missing or no longer add up to the amount paid.
 */
export const paidByBox = (r: Reservation): Partial<Record<PaymentBox, number>> | null => {
  const ways = waysPaid(r);
  if (ways.length <= 1) return Object.fromEntries(ways.map(({ name }) => [name, r.paid]));
  const amounts = ways.map(({ name }) => r.split?.[name]);
  if (amounts.some((amount) => amount === undefined)) return null;
  const sum = amounts.reduce<number>((total, amount) => total + cents(amount ?? 0), 0);
  return sum === cents(r.paid) ? Object.fromEntries(ways.map(({ name }, i) => [name, amounts[i]])) : null;
};

export const ticketCode = (number: number) => `NYE-${String(number).padStart(3, "0")}`;
