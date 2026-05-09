import { createFileRoute, Link } from "@tanstack/react-router";
import { StatCard, AIBadge, MatchRing } from "@/components/ui-bits";
import { JOBS, CATEGORIES, NOTIFICATIONS } from "@/lib/demo-data";
import {
  Briefcase, Wallet, ShieldCheck, TrendingUp, MapPin, Clock, Bell,
  CheckCircle2, Zap, Calendar, Award, Target, MessageCircle, Phone,
  FileText, GraduationCap, Languages, Headphones, Wifi, BatteryCharging,
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const EARNINGS: { day: string; amount: number }[] = [];
const SHIFTS: { id: string; title: string; time: string; location: string }[] = [];
const ACHIEVEMENTS: { id: string; title: string; desc: string; icon: React.ReactNode }[] = [];
const SKILLS_PROG: { name: string; level: number }[] = [];

export const Route = createFileRoute("/_app/dashboard/worker")({
  head: () => ({ meta: [{ title: "Worker Dashboard — ProHands" }] }),
  component: WorkerDashboard,
});

function WorkerDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Welcome 👋</h1>
          <p className="text-sm text-muted-foreground">Here are AI-matched jobs near you today.</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1.5 glass rounded-full text-xs"><AIBadge>AI Active</AIBadge></span>
          <Link to="/jobs/map" className="px-4 py-2 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow">View on map</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Trust Score" value="—" icon={<ShieldCheck className="size-5" />} />
        <StatCard label="Daily Wage Prediction" value="—" icon={<Wallet className="size-5" />} accent="accent" />
        <StatCard label="Profile Completion" value="—" icon={<TrendingUp className="size-5" />} accent="secondary" />
        <StatCard label="Active Applications" value="—" icon={<Briefcase className="size-5" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Nearby Jobs */}
        <div className="lg:col-span-2 glass rounded-2xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg flex items-center gap-2"><MapPin className="size-4 text-primary" /> Nearby AI-Matched Jobs</h2>
            <button className="text-xs text-muted-foreground hover:text-foreground">See all</button>
          </div>
          <div className="space-y-3">
            {JOBS.slice(0, 5).map((j) => (
              <div key={j.id} className="flex items-center gap-4 p-4 rounded-xl bg-background/40 border border-border hover:border-primary/40 transition group">
                <MatchRing value={j.matchScore} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold truncate">{j.title}</h3>
                    {j.urgent && <span className="text-[10px] px-1.5 py-0.5 rounded bg-destructive/20 text-destructive font-semibold uppercase">Urgent</span>}
                    <AIBadge>Match</AIBadge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-3 flex-wrap">
                    <span>{j.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="size-3" /> {j.location} · {j.distanceKm} km</span>
                    <span className="flex items-center gap-1"><Clock className="size-3" /> {j.postedAgo}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-gradient">{j.wage}</div>
                  <button className="mt-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold gradient-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition">
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg flex items-center gap-2 mb-4"><Bell className="size-4 text-primary" /> Notifications</h2>
          <div className="space-y-3">
            {NOTIFICATIONS.map((n) => (
              <div key={n.id} className="flex gap-3 p-3 rounded-lg bg-background/40 border border-border">
                <div className={`size-8 shrink-0 rounded-lg grid place-items-center ${n.type === "ai" ? "gradient-accent" : n.type === "success" ? "bg-primary/20 text-primary" : "bg-muted"}`}>
                  {n.type === "ai" ? <Zap className="size-4 text-primary-foreground" /> : <CheckCircle2 className="size-4" />}
                </div>
                <div className="text-sm">
                  <p className="leading-snug">{n.text}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="glass rounded-2xl p-5 card-shadow">
        <h2 className="font-semibold text-lg mb-4">Job Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((c) => (
            <button key={c.name} className="p-4 rounded-xl bg-background/40 border border-border hover:border-primary/40 hover:-translate-y-0.5 transition text-left">
              <div className="text-2xl">{c.icon}</div>
              <div className="mt-2 font-semibold text-sm">{c.name}</div>
              <div className="text-xs text-muted-foreground">{c.count} open</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
