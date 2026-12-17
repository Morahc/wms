import { fonts } from "./fonts";

export const themes = ["dark", "light", "system"] as const;

export const themeStorageKey = "ui-theme";
export const fontStorageKey = "font";

// Runs before the page paints (see app/layout.tsx) so saved preferences don't flash in after hydration.
// The theme and font providers take over from here once React loads.
export const preferenceScript = `(function () {
  try {
    var theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme !== "light" && theme !== "dark") {
      theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.classList.add(theme);

    var font = localStorage.getItem(${JSON.stringify(fontStorageKey)});
    var fonts = ${JSON.stringify(fonts)};
    document.body.classList.add("font-" + (fonts.indexOf(font) === -1 ? fonts[0] : font));
  } catch (e) {}
})();`;
