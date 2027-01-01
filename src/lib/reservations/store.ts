import { createHash } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { del, list, put } from "@vercel/blob";
import type { Reservation } from "./types";

/*
 * Each booking is its own blob, written once and never overwritten, so a
 * cached copy can never be stale. An edit writes a new version next to the old
 * one (<id>.v<time>.json) and then deletes the old one; the newest one wins. The folder name is derived from the admin
 * secret: blobs are public by URL, and customer names and phone numbers must
 * not sit at a guessable address.
 */

const LOCAL_FILE = path.join(process.cwd(), "data", "reservations.json");

const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
const isVercel = () => Boolean(process.env.VERCEL);

export class ReservationsStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ReservationsStorageError";
  }
}

const assertStorageReady = () => {
  if (isVercel() && !hasBlob()) {
    throw new ReservationsStorageError(
      "Sur Vercel, ajoutez BLOB_READ_WRITE_TOKEN (Storage → Blob) pour enregistrer les réservations.",
    );
  }
};

const folder = () => {
  const seed =
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    `${process.env.ADMIN_USERNAME ?? ""}:${process.env.ADMIN_PASSWORD ?? ""}:${process.env.BLOB_READ_WRITE_TOKEN ?? ""}`;
  const key = createHash("sha256").update(`mm-reservations:${seed}`).digest("hex").slice(0, 40);
  return `reservations/${key}/`;
};

const byNumber = (a: Reservation, b: Reservation) => a.number - b.number;

/* ---------------------------------------------------------------- local */

const readLocal = async (): Promise<Reservation[]> => {
  try {
    const parsed = JSON.parse(await fs.readFile(LOCAL_FILE, "utf8")) as Reservation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocal = async (items: Reservation[]) => {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(items, null, 2), "utf8");
};

/* ----------------------------------------------------------------- blob */

const listBlobs = async () => {
  const blobs: { pathname: string; url: string }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: folder(), cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
};

/** Splits ".../res_x_y.v123.json" into its booking id and version (0 when never edited). */
const parsePath = (pathname: string) => {
  const [id, version] = pathname.slice(folder().length).replace(/\.json$/, "").split(".v");
  return { id, version: Number(version ?? 0) };
};

const blobsOf = async (id: string) =>
  (await listBlobs()).filter((blob) => parsePath(blob.pathname).id === id);

const readBlob = async (): Promise<Reservation[]> => {
  const newest = new Map<string, { version: number; url: string }>();
  for (const { pathname, url } of await listBlobs()) {
    const { id, version } = parsePath(pathname);
    const known = newest.get(id);
    if (!known || version > known.version) newest.set(id, { version, url });
  }
  const blobs = [...newest.values()];
  const items = await Promise.all(
    blobs.map(async (blob) => {
      const response = await fetch(blob.url, { cache: "no-store" });
      return response.ok ? ((await response.json()) as Reservation) : null;
    }),
  );
  return items.filter((item): item is Reservation => item !== null);
};

/* ------------------------------------------------------------------ api */

export const reservationsStorage = () =>
  hasBlob() ? "blob" : isVercel() ? "unavailable" : "local";

export const listReservations = async (): Promise<Reservation[]> => {
  assertStorageReady();
  const items = hasBlob() ? await readBlob() : await readLocal();
  return items.sort(byNumber);
};

export const addReservation = async (
  input: Omit<Reservation, "id" | "number" | "createdAt">,
): Promise<Reservation[]> => {
  const current = await listReservations();
  const reservation: Reservation = {
    ...input,
    id: `res_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    number: current.reduce((max, item) => Math.max(max, item.number), 0) + 1,
    createdAt: new Date().toISOString(),
  };

  if (hasBlob()) {
    await put(`${folder()}${reservation.id}.json`, JSON.stringify(reservation), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
  } else {
    await writeLocal([...current, reservation]);
  }
  return [...current, reservation].sort(byNumber);
};

type Changes = Partial<Omit<Reservation, "id" | "number" | "createdAt">>;

/** Changes a booking's details; its id, ticket number and creation date stay. Null if it no longer exists. */
export const updateReservation = async (
  id: string,
  change: Changes | ((existing: Reservation) => Changes),
): Promise<Reservation[] | null> => {
  const current = await listReservations();
  const existing = current.find((item) => item.id === id);
  if (!existing) return null;
  const updated: Reservation = {
    ...existing,
    ...(typeof change === "function" ? change(existing) : change),
  };
  const items = current.map((item) => (item.id === id ? updated : item));

  if (hasBlob()) {
    const old = await blobsOf(id);
    const latest = Math.max(0, ...old.map((blob) => parsePath(blob.pathname).version));
    await put(
      `${folder()}${id}.v${Math.max(Date.now(), latest + 1)}.json`,
      JSON.stringify(updated),
      { access: "public", contentType: "application/json", addRandomSuffix: false },
    );
    // The edit is saved at this point: a leftover old version is ignored on read.
    if (old.length > 0) {
      await del(old.map((blob) => blob.url)).catch((error) =>
        console.error("[reservations] old version not deleted", error),
      );
    }
  } else {
    await writeLocal(items);
  }
  return items;
};

export const removeReservation = async (id: string): Promise<Reservation[]> => {
  assertStorageReady();
  if (hasBlob()) {
    const targets = await blobsOf(id);
    if (targets.length > 0) await del(targets.map((blob) => blob.url));
  } else {
    await writeLocal((await readLocal()).filter((item) => item.id !== id));
  }
  return (await listReservations()).filter((item) => item.id !== id);
};
