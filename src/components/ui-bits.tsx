import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export function StatCard({
  label, value, sub, icon, accent,
}: {
  label: string; value: string | number; sub?: string;
  icon?: React.ReactNode; accent?: "primary" | "accent" | "secondary";
}) {
  const grad =
    accent === "secondary" ? "from-secondary/30 to-transparent"
    : accent === "accent" ? "from-accent/30 to-transparent"
    : "from-primary/30 to-transparent";
  return (
    <div className={cn("relative glass rounded-2xl p-5 card-shadow overflow-hidden group hover:-translate-y-0.5 transition")}>
      <div className={cn("absolute -top-12 -right-12 size-40 rounded-full blur-3xl opacity-60 bg-gradient-to-br", grad)} />
      <div className="flex items-start justify-between relative">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-2xl lg:text-3xl font-bold tracking-tight">{value}</div>
          {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
        </div>
        {icon && <div className="size-10 rounded-xl gradient-primary grid place-items-center text-primary-foreground glow">{icon}</div>}
      </div>
    </div>
  );
}

export function AIBadge({ children = "AI" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider gradient-accent text-primary-foreground">
      <Sparkles className="size-3" /> {children}
    </span>
  );
}

export function MatchRing({ value }: { value: number }) {
  const r = 22, c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <div className="relative size-14 grid place-items-center">
      <svg className="rotate-[-90deg]" width="56" height="56">
        <circle cx="28" cy="28" r={r} stroke="currentColor" strokeWidth="4" className="text-muted/50" fill="none" />
        <circle
          cx="28" cy="28" r={r} stroke="url(#g)" strokeWidth="4" fill="none"
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
        />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.74 0.18 165)" />
            <stop offset="100%" stopColor="oklch(0.72 0.2 220)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute text-xs font-bold">{value}%</span>
    </div>
  );
}
