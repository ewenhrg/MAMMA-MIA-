import { PAYMENT_BOXES, cancelledOf, paidByBox, priceOf, waysPaid, type Reservation } from "./types";

const sum = (items: Reservation[], amount: (r: Reservation) => number) =>
  items.reduce((total, r) => total + amount(r), 0);

/** Amount paid above the price; 0 when no price was entered, since there is nothing to compare with. */
export const overpaidBy = (r: Reservation) => (priceOf(r) > 0 ? Math.max(0, r.paid - priceOf(r)) : 0);

/**
 * The accounts of the evening. Two sums always hold:
 * every payment box + `unsorted` = `received`, and `received` + `due` - `overpaid` = `expected`.
 */
export const accountsOf = (items: Reservation[]) => {
  const received = sum(items, (r) => r.paid);
  const due = sum(items, (r) => r.due);
  const overpaid = sum(items, overpaidBy);

  // What to look at before closing the accounts. A booking can need several checks.
  const owing = items.filter((r) => r.due > 0);
  const noBox = items.filter((r) => r.paid > 0 && waysPaid(r).length === 0);
  const noAmount = items.filter((r) => waysPaid(r).length > 0 && !paidByBox(r));
  const tooMuch = items.filter((r) => overpaidBy(r) > 0);

  const noShows = items.filter((r) => r.noShow);

  return {
    boxes: PAYMENT_BOXES.map(({ name, label }) => ({
      name,
      label,
      amount: sum(items, (r) => paidByBox(r)?.[name] ?? 0),
    })),
    /** Paid, but not known to be in cash, by link or indoor. */
    unsorted: sum([...noBox, ...noAmount], (r) => r.paid),
    received,
    due,
    overpaid,
    expected: received + due - overpaid,
    owing,
    noBox,
    noAmount,
    tooMuch,
    noShows,
    /** What the guests who did not come had already paid: part of `received` and of the boxes. */
    deposits: sum(noShows, (r) => r.paid),
    /** What they no longer have to pay: not part of `expected`. */
    cancelled: sum(noShows, cancelledOf),
    settled: owing.length + noBox.length + noAmount.length + tooMuch.length === 0,
  };
};
