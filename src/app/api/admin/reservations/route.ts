import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/events/auth";
import {
  addReservation,
  listReservations,
  removeReservation,
  reservationsStorage,
  ReservationsStorageError,
} from "@/lib/reservations/store";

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

export const GET = () =>
  handle(async () => {
    const reservations = await listReservations();
    return NextResponse.json({ reservations, storage: reservationsStorage() });
  }, "GET");

export const POST = (request: Request) =>
  handle(async () => {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) return jsonError("Requête invalide.", 400);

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

    const reservations = await addReservation({ firstName, lastName, phone, guests, paid, due });
    return NextResponse.json({ reservations });
  }, "POST");

export const DELETE = (request: Request) =>
  handle(async () => {
    const id = new URL(request.url).searchParams.get("id")?.trim();
    if (!id || !/^res_[a-z0-9_]+$/.test(id)) return jsonError("Identifiant manquant.", 400);
    const reservations = await removeReservation(id);
    return NextResponse.json({ reservations });
  }, "DELETE");
