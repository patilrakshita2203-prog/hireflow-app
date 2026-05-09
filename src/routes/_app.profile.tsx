import { createFileRoute } from "@tanstack/react-router";
import { AIBadge } from "@/components/ui-bits";
import { Star, Award, ShieldCheck, MapPin, Briefcase, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Worker Profile — ProHands" }] }),
  component: Profile,
});

const SKILLS = [
  { name: "Residential Wiring", level: 95 },
  { name: "Switchboard Install", level: 90 },
  { name: "Inverter Setup", level: 82 },
  { name: "Fault Diagnosis", level: 88 },
];

const TIMELINE = [
  { date: "Apr 2026", title: "BrightHomes — Electrician", desc: "5-day residential wiring project. ⭐ 5.0 review." },
  { date: "Mar 2026", title: "FlowPro Services — Backup work", desc: "Inverter installation, 12 units." },
  { date: "Feb 2026", title: "CoolBreeze — Site electrician", desc: "AC commissioning support across 3 sites." },
  { date: "Jan 2026", title: "BuildRight — Electrical wiring", desc: "New construction, 4-week contract." },
];

const REVIEWS = [
  { from: "BrightHomes", rating: 5, text: "Punctual, skilled, and respectful. Will hire again." },
  { from: "FlowPro Services", rating: 5, text: "Finished ahead of schedule. Excellent fault diagnosis." },
  { from: "CoolBreeze", rating: 4, text: "Great work, communication could be slightly faster." },
];

function Profile() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-3xl p-6 lg:p-8 card-shadow relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="size-24 rounded-2xl gradient-accent grid place-items-center text-3xl font-bold text-primary-foreground glow">RK</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl lg:text-3xl font-bold">Ravi Kumar</h1>
              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-primary/20 text-primary font-semibold">
                <CheckCircle2 className="size-3" /> Verified
              </span>
              <AIBadge>Top 5%</AIBadge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">Senior Electrician · 8 years experience</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><MapPin className="size-4" /> Bengaluru, KA</span>
              <span className="flex items-center gap-1.5"><Briefcase className="size-4" /> 142 jobs done</span>
              <span className="flex items-center gap-1.5"><Star className="size-4 text-primary fill-current" /> 4.9 (128 reviews)</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
            <Card label="Trust Score" value="92" icon={<ShieldCheck className="size-5" />} />
            <Card label="Reputation" value="A+" icon={<Award className="size-5" />} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Skills */}
        <div className="glass rounded-2xl p-6 card-shadow">
          <h2 className="font-semibold text-lg mb-4">Skills</h2>
          <div className="space-y-4">
            {SKILLS.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{s.name}</span>
                  <span className="text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full gradient-primary rounded-full" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="lg:col-span-2 glass rounded-2xl p-6 card-shadow">
          <h2 className="font-semibold text-lg mb-4">Work History</h2>
          <ol className="relative border-l border-border pl-6 space-y-5">
            {TIMELINE.map((t, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[33px] top-1 size-4 rounded-full gradient-primary glow grid place-items-center">
                  <span className="size-1.5 rounded-full bg-primary-foreground" />
                </span>
                <div className="text-xs text-muted-foreground">{t.date}</div>
                <div className="font-semibold">{t.title}</div>
                <p className="text-sm text-muted-foreground mt-0.5">{t.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Reviews */}
      <div className="glass rounded-2xl p-6 card-shadow">
        <h2 className="font-semibold text-lg mb-4">Reviews</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {REVIEWS.map((r, i) => (
            <div key={i} className="p-4 rounded-xl bg-background/40 border border-border">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
              </div>
              <p className="text-sm mt-3">"{r.text}"</p>
              <div className="text-xs text-muted-foreground mt-3">— {r.from}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Card({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="glass rounded-xl p-3 min-w-[120px]">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">{icon} {label}</div>
      <div className="mt-1 text-2xl font-bold text-gradient">{value}</div>
    </div>
  );
}
