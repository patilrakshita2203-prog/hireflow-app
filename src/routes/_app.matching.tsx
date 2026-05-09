import { createFileRoute } from "@tanstack/react-router";
import { AIBadge, MatchRing } from "@/components/ui-bits";
import { Brain, CheckCircle2, Wallet, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_app/matching")({
  head: () => ({ meta: [{ title: "AI Matching — ProHands" }] }),
  component: Matching,
});

const SKILLS = ["Wiring", "Switchboard install", "Electrical safety", "Inverter setup", "Fault diagnosis"];
const REQS = ["Residential wiring", "Switchboards", "Safety certified", "Inverter knowledge", "Local language"];

function Matching() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight flex items-center gap-3">
          AI Matching <AIBadge>Live</AIBadge>
        </h1>
        <p className="text-sm text-muted-foreground">How our model matched Ravi Kumar to "Electrician — Residential" at BrightHomes.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 card-shadow">
          <h3 className="font-semibold mb-4">Worker Skills</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => <span key={s} className="px-3 py-1 rounded-full text-xs bg-primary/15 text-primary border border-primary/30">{s}</span>)}
          </div>
        </div>

        <div className="glass rounded-2xl p-6 card-shadow text-center flex flex-col items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 gradient-primary blur-2xl opacity-50" />
            <div className="relative size-32 rounded-full gradient-primary grid place-items-center glow animate-pulse-glow">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-foreground">96%</div>
                <div className="text-[10px] uppercase tracking-widest text-primary-foreground/80">AI Match</div>
              </div>
            </div>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <CheckCircle2 className="size-4" /> Strongly Recommended
          </div>
        </div>

        <div className="glass rounded-2xl p-6 card-shadow">
          <h3 className="font-semibold mb-4">Job Requirements</h3>
          <div className="flex flex-wrap gap-2">
            {REQS.map((s) => <span key={s} className="px-3 py-1 rounded-full text-xs bg-accent/15 text-accent border border-accent/30">{s}</span>)}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Brain, title: "Skill Overlap", value: "5 / 5", desc: "All required skills present in worker profile." },
          { icon: Sparkles, title: "Reputation", value: "Trust 92", desc: "Above local average for this category." },
          { icon: Wallet, title: "Suggested Fair Wage", value: "₹950 – ₹1,100/day", desc: "Based on demand, distance & history." },
        ].map((c) => (
          <div key={c.title} className="glass rounded-2xl p-5 card-shadow">
            <div className="size-10 rounded-xl gradient-primary grid place-items-center mb-3">
              <c.icon className="size-5 text-primary-foreground" />
            </div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.title}</div>
            <div className="text-2xl font-bold mt-1 text-gradient">{c.value}</div>
            <p className="text-xs text-muted-foreground mt-2">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 card-shadow">
        <h3 className="font-semibold mb-4 flex items-center gap-2">Other AI-Matched Workers <AIBadge /></h3>
        <div className="space-y-3">
          {[
            { name: "Mohammed Iqbal", skill: "Plumber", score: 95 },
            { name: "Sunita Devi", skill: "Painter", score: 91 },
            { name: "Anjali Sharma", skill: "Carpenter", score: 89 },
          ].map((w) => (
            <div key={w.name} className="flex items-center gap-4 p-3 rounded-xl bg-background/40 border border-border">
              <MatchRing value={w.score} />
              <div className="flex-1">
                <div className="font-semibold">{w.name}</div>
                <div className="text-xs text-muted-foreground">{w.skill}</div>
              </div>
              <button className="px-3 py-1.5 rounded-lg text-xs font-semibold gradient-primary text-primary-foreground">View</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
