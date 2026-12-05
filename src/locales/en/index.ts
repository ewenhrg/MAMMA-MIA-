import { meta } from "./meta";
import { site } from "./site";

export const en = { meta, site } as const;

export type Dictionary = typeof en;
