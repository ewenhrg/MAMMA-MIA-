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
  /** ISO date-time the booking was entered. */
  createdAt: string;
};

export const ticketCode = (number: number) => `NYE-${String(number).padStart(3, "0")}`;
