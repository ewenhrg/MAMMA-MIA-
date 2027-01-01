import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/events/auth";
import {
  addReservation,
  listReservations,
  removeReservation,
  reservationsStorage,
  ReservationsStorageError,
  updateReservation,
} from "@/lib/reservations/store";
import { PAYMENT_BOXES, dueAfter, priceOf, type Reservation } from "@/lib/reservations/types";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const jsonError = (message: string, status = 500) =>
  NextResponse.json({ error: message }, { status });

const handle = async (run: () => Promise<Response>, label: string) => {
  try {
    if (!(await isAdminAuthenticated())) return jsonError("Non autorisé.", 401);
    return await run();
  } catch (error) {
    if (error instanceof ReservationsStorageError) return jsonError(error.message, 503);
    console.error(`[admin/reservations ${label}]`, error);
    return jsonError("Erreur serveur. Réessayez.");
  }
};

const toAmount = (value: unknown) => {
  const number = Number(String(value ?? "").replace(",", "."));
  return Number.isFinite(number) && number >= 0 ? Math.round(number * 100) / 100 : NaN;
};

const validId = (id: string | null | undefined): id is string =>
  Boolean(id && /^res_[a-z0-9_]+$/.test(id));

/** Reads and checks the booking details; returns an error response if something is wrong. */
const readDetails = (body: Record<string, unknown>) => {
  const text = (key: string, max = 80) => String(body[key] ?? "").trim().slice(0, max);
  const firstName = text("firstName");
  const lastName = text("lastName");
  const phone = text("phone", 32);
  const guests = Math.trunc(Number(body.guests ?? 1));
  const paid = toAmount(body.paid);
  const due = toAmount(body.due);

  if (!firstName || !lastName || !phone) {
    return jsonError("Prénom, nom et téléphone sont obligatoires.", 400);
  }
  if (!/^\+?[\d\s().-]{6,}$/.test(phone)) {
    return jsonError("Numéro de téléphone invalide.", 400);
  }
  if (!Number.isFinite(guests) || guests < 1 || guests > 50) {
    return jsonError("Nombre de personnes invalide (1 à 50).", 400);
  }
  if (Number.isNaN(paid) || Number.isNaN(due)) {
    return jsonError("Montants invalides.", 400);
  }
  return { firstName, lastName, phone, guests, paid, due, price: toAmount(paid + due) };
};

/**
 * Amounts paid through each box. Their sum becomes the amount paid, and the
 * amount left to pay follows, so the price of the booking stays the same.
 */
const readSplit = (input: object) => {
  const given = input as Record<string, unknown>;
  const split = Object.fromEntries(
    PAYMENT_BOXES.filter(({ name }) => name in given).map(({ name }) => [name, toAmount(given[name])]),
  );
  const amounts = Object.values(split);
  if (amounts.length < 1 || amounts.some(Number.isNaN)) return jsonError("Montants invalides.", 400);
  const paid = toAmount(amounts.reduce((sum, amount) => sum + amount, 0));
  return (existing: Reservation) => ({
    split,
    paid,
    due: dueAfter(existing, paid),
    price: priceOf(existing),
  });
};

const readBody = async (request: Request) =>
  (await request.json().catch(() => null)) as Record<string, unknown> | null;

/**
 * Guest marked as not come: nothing left to pay, and no payment box either if
 * nothing was paid. Unmarked, what was left is due again.
 */
const setNoShow = (noShow: boolean) => (existing: Reservation) => ({
  ...(noShow && existing.paid === 0 ? Object.fromEntries(PAYMENT_BOXES.map(({ name }) => [name, false])) : {}),
  noShow,
  price: priceOf(existing),
  due: dueAfter({ ...existing, noShow }, existing.paid),
});

/** Edited details. A guest who did not come keeps the price, unless something is due again. */
const editDetails = (details: Exclude<ReturnType<typeof readDetails>, Response>) => (existing: Reservation) =>
  existing.noShow && details.due === 0
    ? { ...details, price: Math.max(priceOf(existing), details.paid) }
    : { ...details, noShow: false };

/** What an edit changes: one box, the amount paid through each box, or the details. */
const readChange = (body: Record<string, unknown>) => {
  // A payment box is saved on its own; the edit form sends the other details and leaves the boxes as is.
  const box = PAYMENT_BOXES.find(({ name }) => typeof body[name] === "boolean");
  if (box) return { [box.name]: body[box.name] === true };
  if (typeof body.noShow === "boolean") return setNoShow(body.noShow);
  if (body.split && typeof body.split === "object") return readSplit(body.split);
  const details = readDetails(body);
  return details instanceof Response ? details : editDetails(details);
};

export const GET = () =>
  handle(async () => {
    const reservations = await listReservations();
    return NextResponse.json({ reservations, storage: reservationsStorage() });
  }, "GET");

export const POST = (request: Request) =>
  handle(async () => {
    const body = await readBody(request);
    if (!body) return jsonError("Requête invalide.", 400);
    const details = readDetails(body);
    if (details instanceof Response) return details;
    return NextResponse.json({ reservations: await addReservation(details) });
  }, "POST");

export const PATCH = (request: Request) =>
  handle(async () => {
    const id = new URL(request.url).searchParams.get("id")?.trim();
    if (!validId(id)) return jsonError("Identifiant manquant.", 400);
    const body = await readBody(request);
    if (!body) return jsonError("Requête invalide.", 400);
    const change = readChange(body);
    if (change instanceof Response) return change;
    const reservations = await updateReservation(id, change);
    if (!reservations) return jsonError("Cette réservation n'existe plus.", 404);
    return NextResponse.json({ reservations });
  }, "PATCH");

export const DELETE = (request: Request) =>
  handle(async () => {
    const id = new URL(request.url).searchParams.get("id")?.trim();
    if (!validId(id)) return jsonError("Identifiant manquant.", 400);
    const reservations = await removeReservation(id);
    return NextResponse.json({ reservations });
  }, "DELETE");
