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
  /** ISO date-time the booking was entered. */
  createdAt: string;
};

/** The boxes ticked for each booking in /admin; `how` follows "Paid" in the PDF lists. */
export const PAYMENT_BOXES = [
  { name: "cash", label: "Cash", how: "in cash" },
  { name: "link", label: "Link", how: "by link" },
  { name: "indoor", label: "Indoor", how: "indoor" },
] as const;
export type PaymentBox = (typeof PAYMENT_BOXES)[number]["name"];

export const ticketCode = (number: number) => `NYE-${String(number).padStart(3, "0")}`;
