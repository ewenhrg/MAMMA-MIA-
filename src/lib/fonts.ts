import { preload } from "react-dom";

/**
 * Asks the browser for these files of public/fonts right away, before it has
 * read the CSS (see app/fonts.css). Called by each layout for the fonts it uses.
 */
export const preloadFonts = (...names: string[]) =>
  names.forEach((name) =>
    preload(`/fonts/${name}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }),
  );
