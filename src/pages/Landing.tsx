import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Github, Instagram, Linkedin, Mail, RotateCcw, FileText, Target, Crosshair, Sparkles, ClipboardPaste, CloudUpload } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Logo } from "@/components/brand/Logo";
import Backdrop from "@/components/landing/Backdrop";
import ResumeMock from "@/components/landing/ResumeMock";
import SplitText from "@/components/bits/SplitText";
import ShinyText from "@/components/bits/ShinyText";
import ScrollReveal from "@/components/bits/ScrollReveal";
import SpotlightCard from "@/components/bits/SpotlightCard";
import CountUp from "@/components/bits/CountUp";
import Magnet from "@/components/bits/Magnet";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const keywords = ["React", "Led a team of 6", "Stakeholder management", "TypeScript", "Roadmap ownership", "Cut costs by 22%", "OKRs", "Python", "Shipped to 40k users", "A/B testing", "Mentoring", "SQL", "Incident response", "Design systems"];

const features = [
  { icon: FileText, title: "Resume builder with a live page", body: "Edit on the left, watch the finished page on the right. Reorder sections by dragging, then export a print-ready PDF in one click.", span: "md:col-span-2" },
  { icon: Target, title: "ATS score out of 100", body: "Keywords, formatting, achievements and action verbs scored separately, with the keywords found and missing.", span: "" },
  { icon: Crosshair, title: "Lens: match a job description", body: "Paste the posting. Get a match score, a skill-gap roadmap, project ideas and quick wins for that exact role.", span: "" },
  { icon: Sparkles, title: "Polish the wording", body: "Rewrite summaries and bullets into sharper, action-verb-led lines that read well to people and software.", span: "" },
  { icon: ClipboardPaste, title: "Paste an old resume, skip the retyping", body: "Drop in plain text and it is split into fields you can edit.", span: "" },
  { icon: CloudUpload, title: "Versions saved to your account", body: "Keep one resume per role, come back later, and re-run the analysis whenever you change it.", span: "md:col-span-3" },
];

const steps = [
  { t: "Write it, or paste what you have", d: "Start from a blank page or paste an existing resume. Fields fill themselves." },
  { t: "See the score the software sees", d: "An ATS read-out with found and missing keywords, ranked fixes, and weak verbs flagged in place." },
  { t: "Point it at the job", d: "Lens compares your resume with the posting and lists the gaps worth closing first." },
  { t: "Export and apply", d: "One click gives a clean PDF that parses the way you built it." },
];

export default function Landing() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const go = () => navigate(user ? "/dashboard" : "/auth");
  const bar = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    const raf = (t: number) => lenis?.raf(t * 1000);
    lenis?.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      setScrolled(scrollY > 40);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { removeEventListener("scroll", onScroll); gsap.ticker.remove(raf); lenis?.destroy(); };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // parallax on the hero resume
  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-parallax]");
    if (!el) return;
    const tween = gsap.to(el, { yPercent: -10, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom top", scrub: true } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-clip">
      <div ref={bar} className="fixed left-0 top-0 z-[55] h-[3px] w-full origin-left bg-odd" style={{ transform: "scaleX(0)" }} />

      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "py-2" : "py-4")}>
        <div className={cn("mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-500", scrolled && "mx-3 rounded-full border border-border bg-background/70 py-2 shadow-xl backdrop-blur-xl md:mx-auto md:max-w-4xl")}>
          <Logo markClassName="h-7 w-7 text-primary" />
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
            <a href="#start" className="transition-colors hover:text-foreground">Start</a>
          </nav>
          <div className="flex items-center gap-2">
            {!user && <button onClick={() => navigate("/auth")} className="hidden px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:block">Sign in</button>}
            <button onClick={go} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.04] active:scale-95">{user ? "Dashboard" : "Get started"}</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate min-h-[100svh] overflow-hidden pt-28">
        <Backdrop />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-28 pt-8 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-odd" style={{ animation: "hr-pulse 2s infinite" }} />
              <ShinyText text="Resume builder, ATS scorer and job matcher" color="#5d5e86" shineColor="#11113a" speed={4} />
            </div>
            <SplitText text="A resume that gets read." tag="h1" className="text-[clamp(2.9rem,7.4vw,5.8rem)] font-medium leading-[0.98]" splitType="words" trigger="load" delay={70} duration={1.1} textAlign="left" />
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted-foreground">
              Build it with a live preview, score it the way an applicant tracking system would, then match it to the exact job you want.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnet padding={60} magnetStrength={4}>
                <button onClick={go} className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_50px_-14px_hsl(var(--primary)/.8)] transition-transform active:scale-95">
                  Build my resume <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Magnet>
              <button onClick={go} className="inline-flex items-center gap-1.5 px-2 py-4 text-base font-medium text-foreground underline decoration-odd decoration-2 underline-offset-8 transition-colors hover:text-primary">
                Score a resume I already have <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div data-parallax className="px-2 pt-6 sm:px-10"><ResumeMock /></div>
        </div>
      </section>

      {/* Visual break: the odd colour as a band */}
      <section aria-label="Keywords an ATS looks for" className="relative z-10 -rotate-1 overflow-hidden bg-odd py-4 text-odd-foreground shadow-2xl">
        <div className="flex w-max gap-10 whitespace-nowrap font-display text-3xl" style={{ animation: "hr-marquee 38s linear infinite" }}>
          {[...keywords, ...keywords].map((k, i) => <span key={i} className="flex items-center gap-10">{k}<span className="h-2 w-2 rounded-full bg-odd-foreground/60" /></span>)}
        </div>
      </section>

      {/* Statement */}
      <section className="mx-auto max-w-5xl px-5 py-36">
        <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={6} containerClassName="" textClassName="font-display text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.15]">
          Many resumes are filtered by software before a person reads a word. HireReady shows you what that software sees, and what to change.
        </ScrollReveal>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 pb-32">
        <h2 className="max-w-2xl text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02]">Everything between a blank page and a sent application</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <SpotlightCard key={f.title} theme="light" spotlightColor="#2a35d433" className={cn("!rounded-2xl !p-7", f.span, i === 0 && "md:!p-9")}>
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-8 text-xl font-semibold leading-snug">{f.title}</h3>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">{f.body}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* How it works: a real sequence, so numbered */}
      <section id="how" className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-28 lg:grid-cols-[.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02]">Four steps, one tab</h2>
            <p className="mt-5 max-w-sm text-muted-foreground">From a rough draft to a resume tuned for a specific job.</p>
            <div className="mt-10 font-display text-[8rem] leading-none text-primary tabular-nums" aria-hidden="true">0{active + 1}</div>
          </div>
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <li key={s.t} ref={(el) => (stepRefs.current[i] = el)} data-i={i} className={cn("rounded-2xl border p-8 transition-all duration-500", active === i ? "border-primary/60 bg-card shadow-2xl lg:scale-[1.02]" : "border-border bg-transparent opacity-50")}>
                <h3 className="text-2xl font-semibold">{s.t}</h3>
                <p className="mt-2 max-w-lg text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Numbers, all true to the product */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-28 text-center sm:grid-cols-3">
        {[{ n: 100, l: "point ATS score" }, { n: 4, l: "areas scored on their own" }, { n: 1, l: "click to a PDF" }].map((s) => (
          <div key={s.l}>
            <div className="font-display text-[clamp(4rem,9vw,7rem)] leading-none text-primary"><CountUp to={s.n} duration={1.6} /></div>
            <p className="mt-2 text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section id="start" className="px-3 pb-24 sm:px-5">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-odd px-8 py-20 text-center text-odd-foreground sm:px-16">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,4.8rem)] leading-[1]">Your next resume is one paste away.</h2>
          <button onClick={go} className="group mt-10 inline-flex items-center gap-2 rounded-full bg-odd-foreground px-8 py-4 text-base font-semibold text-odd transition-transform hover:scale-105 active:scale-95">
            Start free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Logo markClassName="h-7 w-7 text-primary" />
            <p className="mt-5 max-w-sm text-muted-foreground">Build the resume, score it, match it to the job. Made for people between one role and the next.</p>
            <button
              onClick={() => window.dispatchEvent(new Event("hr:splash"))}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Replay the intro
            </button>
          </div>
          <div>
            <h3 className="font-sans text-base font-semibold">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/nikhil-chandwani/" },
                { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/i.am.nikhil._/" },
                { icon: Github, label: "GitHub", href: "https://github.com/iamnikhil-adev" },
                { icon: Mail, label: "chandwani.n.m@gmail.com", href: "mailto:chandwani.n.m@gmail.com" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground">
                    <l.icon className="h-4 w-4 text-primary" /> {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} HireReady. Released under the MIT License.</p>
            <a href="https://github.com/iamnikhil-adev" target="_blank" rel="noopener noreferrer" className="signature group inline-flex items-baseline gap-2 text-muted-foreground">
              Built by
              <span className="relative font-display text-3xl italic text-foreground">
                Nikhil Chandwani
                <span className="absolute -bottom-0.5 left-0 h-[3px] w-full origin-left scale-x-0 bg-odd transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
