// Body fonts users can choose on the Preference page; the first one is the default.
// Each needs a matching `--font-<name>` entry in app/globals.css.
export const fonts = ["archivo", "inter", "system"] as const;

export const fontLabels: Record<(typeof fonts)[number], string> = {
  archivo: "Archivo",
  inter: "Inter",
  system: "System",
};
