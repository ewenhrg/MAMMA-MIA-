import { promises as fs } from "fs";
import path from "path";
import { put, list, del } from "@vercel/blob";
import { isEventExpired, type VenueEvent } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "events.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "events");
const BLOB_LISTS = "events/list/";
/** Single file used before the lists above; read only when there is no list yet. */
const BLOB_LEGACY = "events/events.json";

const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
const isVercel = () => Boolean(process.env.VERCEL);

export class EventsStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EventsStorageError";
  }
}

const assertStorageReady = () => {
  if (isVercel() && !hasBlob()) {
    throw new EventsStorageError(
      "Sur Vercel, ajoutez BLOB_READ_WRITE_TOKEN (Storage → Blob) pour enregistrer les événements.",
    );
  }
};

const ensureLocalDirs = async () => {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
};

const readLocal = async (): Promise<VenueEvent[]> => {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as VenueEvent[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocal = async (events: VenueEvent[]) => {
  assertStorageReady();
  await ensureLocalDirs();
  await fs.writeFile(DATA_FILE, JSON.stringify(events, null, 2), "utf8");
};

/*
 * Every save writes the whole list to a new file named after the time, and the
 * newest file wins. Overwriting one file would let the Blob CDN serve the old
 * list for a while, which could hide an event or drop it on the next save.
 */
const savedLists = async () => {
  const { blobs } = await list({ prefix: BLOB_LISTS });
  return blobs.sort((x, y) => y.pathname.localeCompare(x.pathname));
};

const readBlob = async (): Promise<VenueEvent[]> => {
  const [newest] = await savedLists();
  const url = newest?.url ?? (await list({ prefix: BLOB_LEGACY })).blobs[0]?.url;
  if (!url) return [];
  let response = await fetch(url, { cache: "no-store" });
  for (let retry = 0; retry < 2 && !response.ok; retry += 1) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    response = await fetch(url, { cache: "no-store" });
  }
  // Never treat a failed read as "no events": the next save would erase them.
  if (!response.ok) throw new Error(`Events list unreadable (HTTP ${response.status})`);
  const parsed = (await response.json()) as VenueEvent[];
  return Array.isArray(parsed) ? parsed : [];
};

const writeBlob = async (events: VenueEvent[]) => {
  const old = await savedLists();
  const latest = Number(old[0]?.pathname.slice(BLOB_LISTS.length).replace(".json", "") ?? 0);
  await put(`${BLOB_LISTS}${Math.max(Date.now(), latest + 1)}.json`, JSON.stringify(events, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
  });
  // Keep the previous list for a reader that has just been given its address.
  const outdated = old.slice(1).map((blob) => blob.url);
  if (outdated.length > 0) {
    await del(outdated).catch((error) => console.error("[events] old lists not deleted", error));
  }
};

export const storageMode = () => (hasBlob() ? "blob" : isVercel() ? "unavailable" : "local");

export const pruneEvents = (events: VenueEvent[]) =>
  events.filter((event) => !isEventExpired(event));

/** Every stored event, without purging the expired ones. */
export const readEvents = async (): Promise<VenueEvent[]> => {
  assertStorageReady();
  return hasBlob() ? readBlob() : readLocal();
};

export const listEvents = async (): Promise<VenueEvent[]> => {
  const events = await readEvents();
  const kept = pruneEvents(events).sort((a, b) => a.date.localeCompare(b.date));
  if (kept.length !== events.length) {
    await saveEvents(kept);
  }
  return kept;
};

export const saveEvents = async (events: VenueEvent[]) => {
  const kept = pruneEvents(events).sort((a, b) => a.date.localeCompare(b.date));
  if (hasBlob()) await writeBlob(kept);
  else await writeLocal(kept);
  return kept;
};

export const addEvent = async (event: VenueEvent) => {
  const current = await listEvents();
  return saveEvents([event, ...current.filter((item) => item.id !== event.id)]);
};

export const removeEvent = async (id: string) => {
  const current = await listEvents();
  return saveEvents(current.filter((item) => item.id !== id));
};

export const saveEventImage = async (
  id: string,
  file: File,
): Promise<string> => {
  assertStorageReady();
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext =
    file.type === "image/png"
      ? "png"
      : file.type === "image/webp"
        ? "webp"
        : "jpg";

  if (hasBlob()) {
    const blob = await put(`events/${id}.${ext}`, bytes, {
      access: "public",
      contentType: file.type || "image/jpeg",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
    return blob.url;
  }

  await ensureLocalDirs();
  const filename = `${id}.${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, filename), bytes);
  return `/uploads/events/${filename}`;
};

export const deleteEventImage = async (imageUrl?: string) => {
  if (!imageUrl) return;
  try {
    if (hasBlob() && imageUrl.includes("blob.vercel-storage.com")) {
      await del(imageUrl);
      return;
    }
    if (imageUrl.startsWith("/uploads/events/")) {
      const file = path.join(process.cwd(), "public", imageUrl);
      await fs.unlink(file).catch(() => undefined);
    }
  } catch {
    // Ignore cleanup failures — the event record is the source of truth.
  }
};
