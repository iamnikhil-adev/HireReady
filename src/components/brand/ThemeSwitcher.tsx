import { THEMES } from "@/themes/themes";
import { useTheme } from "@/themes/ThemeProvider";
import { cn } from "@/lib/utils";

/** Compare-the-samples control. Remove once a direction is chosen. */
export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("clean")) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-1 rounded-full border border-border bg-card/80 p-1 shadow-2xl backdrop-blur-md" role="radiogroup" aria-label="Design sample">
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={t.id === theme.id}
          onClick={() => setTheme(t.id)}
          className={cn("flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors", t.id === theme.id ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
        >
          <span className="flex -space-x-1">
            {[t.ground, t.primary, t.odd].map((c, i) => (
              <span key={i} className="h-3 w-3 rounded-full ring-1 ring-black/20" style={{ background: c }} />
            ))}
          </span>
          {t.label} · {t.name}
        </button>
      ))}
    </div>
  );
}
