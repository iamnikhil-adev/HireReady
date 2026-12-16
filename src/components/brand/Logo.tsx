import { cn } from "@/lib/utils";

/** Two uprights joined by a rising crossbar, ending in the odd-colour dot: an H that points up. */
export function LogoMark({ className, draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("h-8 w-8", className)} fill="none" aria-hidden="true">
      <path
        d="M16 14v36M42 14v36M16 36h26"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        style={draw ? { strokeDasharray: 140, strokeDashoffset: 140, animation: "hr-draw 1.1s .15s cubic-bezier(.65,0,.2,1) forwards" } : undefined}
      />
      <circle cx="50" cy="17" r="6.5" fill="hsl(var(--odd))" style={draw ? { transformOrigin: "50px 17px", animation: "hr-pop .5s 1s cubic-bezier(.3,1.6,.5,1) both" } : undefined} />
    </svg>
  );
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <LogoMark className={markClassName} />
      <span className="font-display text-[1.45rem] leading-none tracking-tight">
        Hire<span className="italic text-primary">Ready</span>
      </span>
    </span>
  );
}
