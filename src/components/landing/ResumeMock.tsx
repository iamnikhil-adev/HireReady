import CountUp from "@/components/bits/CountUp";

const found = ["React", "TypeScript", "Led a team of 6", "Roadmap"];
const missing = ["OKRs", "A/B testing"];

/** Sample resume with an ATS read-out laid over it. Content is illustrative. */
export default function ResumeMock() {
  const R = 38, C = 2 * Math.PI * R;
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="rounded-xl bg-[#fbfaf7] p-7 text-[#1b1b2a] shadow-[0_40px_90px_-30px_rgba(0,0,0,.65)] ring-1 ring-black/10" style={{ transform: "rotate(-2.2deg)" }}>
        <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
          <p className="font-display text-2xl">Priya Raman</p>
          <p className="text-[11px] text-black/50">Product engineer · Pune</p>
        </div>
        <p className="mt-4 text-[11px] font-semibold text-black/45">Summary</p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-black/75">
          Product engineer who ships. Built a hiring dashboard in <mark className="rounded bg-[hsl(var(--odd))] px-1 text-black">React</mark> and <mark className="rounded bg-[hsl(var(--odd))] px-1 text-black">TypeScript</mark>, cut review time by 38%.
        </p>
        <p className="mt-4 text-[11px] font-semibold text-black/45">Experience</p>
        <div className="mt-1 space-y-2 text-[12.5px] leading-relaxed text-black/75">
          <p><b>Senior Engineer, Lattice Co.</b> <span className="text-black/45">2022 – now</span></p>
          <p><mark className="rounded bg-[hsl(var(--odd))] px-1 text-black">Led a team of 6</mark> through a rebuild; owned the <mark className="rounded bg-[hsl(var(--odd))] px-1 text-black">roadmap</mark> and release plan.</p>
          <p className="relative">Responsible for various tasks and helping the team.<span className="ml-1 rounded bg-red-500/15 px-1.5 text-[10.5px] font-medium text-red-700">weak verb</span></p>
        </div>
        <div className="mt-4 space-y-1.5">
          {[88, 100, 72, 94].map((w, i) => <div key={i} className="h-1.5 rounded-full bg-black/10" style={{ width: `${w}%` }} />)}
        </div>
      </div>

      <div className="absolute -right-3 -top-12 w-[210px] rounded-2xl border border-border bg-card/90 p-4 shadow-2xl backdrop-blur-md sm:-right-16" style={{ transform: "rotate(2deg)" }}>
        <div className="flex items-center gap-3">
          <div className="relative h-[84px] w-[84px] shrink-0">
            <svg viewBox="0 0 100 100" className="-rotate-90">
              <circle cx="50" cy="50" r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="9" />
              <circle cx="50" cy="50" r={R} fill="none" stroke="hsl(var(--primary))" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * 0.14} style={{ animation: "hr-ring 1.8s .6s cubic-bezier(.16,1,.3,1) backwards" }} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-display text-3xl text-foreground">
              <CountUp to={86} duration={1.8} delay={0.6} trigger="load" />
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">ATS score</p>
            <p className="text-sm font-semibold text-foreground">Strong match</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {found.map((k) => <span key={k} className="rounded-full bg-primary/15 px-2 py-0.5 text-[10.5px] font-medium text-primary">{k}</span>)}
          {missing.map((k) => <span key={k} className="rounded-full border border-dashed border-odd/70 px-2 py-0.5 text-[10.5px] font-medium text-foreground/80">+ {k}</span>)}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">Sample resume and score, for illustration</p>
    </div>
  );
}
