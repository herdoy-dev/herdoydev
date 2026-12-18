/**
 * Palette as plain hex values, for places that cannot read CSS variables
 * (Open Graph images, icons, the web manifest, the viewport theme colour).
 * Keep in sync with the @theme block in app/globals.css.
 */
export const palette = {
  ink: "#121212",
  white: "#ffffff",
  blue: "#0057e0",
  yellow: "#ffd92e",
  pink: "#ff9ec6",
  orange: "#ffa247",
  lime: "#b4e04e",
  teal: "#7fdccb",
  sky: "#a8d4ff",
} as const;
