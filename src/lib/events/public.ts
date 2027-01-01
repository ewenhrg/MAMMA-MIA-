import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { readEvents } from "./store";
import { isEventUpcoming, type VenueEvent } from "./types";

const TAG = "events";

/** Storage is read once after each change in /admin, not on every page render. */
const cachedEvents = unstable_cache(readEvents, ["public-events"], {
  tags: [TAG],
  revalidate: 86400,
});

/** Events shown on the home page, soonest first. A storage failure hides them, never the page. */
export const upcomingEvents = async (): Promise<VenueEvent[]> => {
  try {
    return (await cachedEvents())
      .filter((event) => isEventUpcoming(event))
      .sort((a, b) => `${a.date}${a.time ?? ""}`.localeCompare(`${b.date}${b.time ?? ""}`));
  } catch (error) {
    console.error("[events] home page", error);
    return [];
  }
};

/** Call after any change, so the home page shows it on the next visit. */
export const refreshPublicEvents = () => {
  revalidateTag(TAG);
  revalidatePath("/[lang]", "page");
};
