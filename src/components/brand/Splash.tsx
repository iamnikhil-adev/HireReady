import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

/** Once-per-session splash: mark draws itself, counter runs to 100, two panels part. Force with ?splash=1. */
export default function Splash() {
  const force = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("splash");
  const seen = typeof window !== "undefined" && sessionStorage.getItem("hr-splash") === "1";
  const [phase, setPhase] = useState<"run" | "open" | "gone">(seen && !force ? "gone" : "run");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (phase !== "run") return;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1900;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else { setPhase("open"); setTimeout(() => { setPhase("gone"); document.body.style.overflow = ""; try { sessionStorage.setItem("hr-splash", "1"); } catch { /* ignore */ } }, 950); }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = ""; };
  }, [phase === "run"]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const replay = () => { setN(0); setPhase("run"); window.scrollTo({ top: 0 }); };
    window.addEventListener("hr:splash", replay);
    return () => window.removeEventListener("hr:splash", replay);
  }, []);

  if (phase === "gone") return null;
  const open = phase === "open";
  const ease = "cubic-bezier(.76,0,.24,1)";
  return (
    <div className="fixed inset-0 z-[100]" role="status" aria-label="Loading HireReady">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-background" style={{ transform: open ? "translateY(-101%)" : "none", transition: `transform .9s ${ease}` }} />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-background" style={{ transform: open ? "translateY(101%)" : "none", transition: `transform .9s ${ease}` }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-foreground" style={{ opacity: open ? 0 : 1, transition: "opacity .35s ease" }}>
        <LogoMark draw className="h-20 w-20 text-primary" />
        <div className="font-display text-4xl tracking-tight overflow-hidden pb-2">
          <span className="inline-block" style={{ animation: "hr-rise .9s .5s cubic-bezier(.16,1,.3,1) both" }}>
            Hire<span className="italic text-primary">Ready</span>
          </span>
        </div>
      </div>
      <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-foreground" style={{ opacity: open ? 0 : 1, transition: "opacity .3s ease" }}>
        <span className="text-sm text-muted-foreground">
          Built by <span className="font-display text-lg italic text-foreground">Nikhil Chandwani</span>
        </span>
        <span className="font-display text-7xl leading-none tabular-nums">{n}</span>
      </div>
      <div className="absolute bottom-0 left-0 h-1 bg-odd" style={{ width: `${n}%`, opacity: open ? 0 : 1 }} />
    </div>
  );
}
