export type ThemeId = "nocturne" | "tidewater" | "porcelain";

export interface ThemeDef {
  id: ThemeId;
  label: string;
  name: string;
  mode: "dark" | "light";
  fonts: string;
  /** two primaries + one odd-one-out, as hex, for canvas/shader/favicons */
  ground: string;
  primary: string;
  odd: string;
  ink: string;
}

export const THEMES: ThemeDef[] = [
  { id: "nocturne", label: "A", name: "Nocturne", mode: "dark", fonts: "Bodoni Moda + Plus Jakarta Sans", ground: "#140c1d", primary: "#b48cf0", odd: "#dff26b", ink: "#f1ebf7" },
  { id: "tidewater", label: "B", name: "Tidewater", mode: "dark", fonts: "Fraunces + Quicksand", ground: "#06191d", primary: "#6fd8c0", odd: "#ff7a5c", ink: "#e7f3ee" },
  { id: "porcelain", label: "C", name: "Porcelain", mode: "light", fonts: "Instrument Serif + Plus Jakarta Sans", ground: "#f5f4fb", primary: "#2a35d4", odd: "#ffb300", ink: "#11113a" },
];

export const DEFAULT_THEME: ThemeId = "nocturne";

export function faviconFor(t: ThemeDef) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='16' fill='${t.mode === "dark" ? t.ground : t.primary}'/><path d='M18 16v32M40 16v32M18 34h22' stroke='${t.mode === "dark" ? t.ink : "#fff"}' stroke-width='7' stroke-linecap='round' fill='none'/><circle cx='47' cy='20' r='6.5' fill='${t.odd}'/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
