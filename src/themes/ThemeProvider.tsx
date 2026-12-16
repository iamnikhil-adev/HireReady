import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_THEME, THEMES, faviconFor, type ThemeDef, type ThemeId } from "./themes";

interface Ctx { theme: ThemeDef; setTheme: (id: ThemeId) => void }
const ThemeCtx = createContext<Ctx>({ theme: THEMES[0], setTheme: () => {} });
export const useTheme = () => useContext(ThemeCtx);

function initial(): ThemeId {
  try {
    const q = new URLSearchParams(window.location.search).get("theme");
    const hit = THEMES.find((t) => t.id === q || t.label.toLowerCase() === q?.toLowerCase());
    if (hit) return hit.id;
    const saved = localStorage.getItem("hr-theme") as ThemeId | null;
    if (saved && THEMES.some((t) => t.id === saved)) return saved;
  } catch { /* storage may be unavailable */ }
  return DEFAULT_THEME;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<ThemeId>(initial);
  const theme = THEMES.find((t) => t.id === id)!;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme.id;
    root.classList.toggle("dark", theme.mode === "dark");
    root.style.colorScheme = theme.mode;
    document.body.classList.add("grain");
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.type = "image/svg+xml";
    link.href = faviconFor(theme);
    try { localStorage.setItem("hr-theme", theme.id); } catch { /* ignore */ }
  }, [theme]);

  return <ThemeCtx.Provider value={{ theme, setTheme: setId }}>{children}</ThemeCtx.Provider>;
}
