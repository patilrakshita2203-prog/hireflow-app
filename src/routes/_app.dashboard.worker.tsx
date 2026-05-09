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

      {/* Quick Actions */}
      <div className="glass rounded-2xl p-5 card-shadow">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2"><Zap className="size-4 text-primary" /> Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { icon: <FileText className="size-5" />, label: "Update Resume", to: "/profile" },
            { icon: <MessageCircle className="size-5" />, label: "WhatsApp Apply", to: "/support" },
            { icon: <Phone className="size-5" />, label: "IVR Call", to: "/support" },
            { icon: <MapPin className="size-5" />, label: "Jobs Map", to: "/jobs/map" },
            { icon: <Target className="size-5" />, label: "AI Matching", to: "/matching" },
            { icon: <Headphones className="size-5" />, label: "Get Support", to: "/support" },
          ].map((a) => (
            <Link key={a.label} to={a.to} className="p-4 rounded-xl bg-background/40 border border-border hover:border-primary/40 hover:-translate-y-0.5 transition flex flex-col gap-2">
              <span className="size-9 rounded-lg gradient-primary grid place-items-center text-primary-foreground">{a.icon}</span>
              <span className="text-sm font-semibold">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Earnings + Upcoming Shifts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg flex items-center gap-2"><Wallet className="size-4 text-primary" /> Weekly Earnings</h2>
            <AIBadge>Forecast</AIBadge>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={EARNINGS}>
                <defs>
                  <linearGradient id="earnG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.74 0.18 165)" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="oklch(0.74 0.18 165)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="day" stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <YAxis stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="amount" stroke="oklch(0.74 0.18 165)" fill="url(#earnG)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2"><Calendar className="size-4 text-primary" /> Upcoming Shifts</h2>
          <div className="space-y-3">
            {SHIFTS.length === 0 && (
              <div className="text-sm text-muted-foreground text-center py-8">No upcoming shifts scheduled.</div>
            )}
            {SHIFTS.map((s) => (
              <div key={s.id} className="p-3 rounded-lg bg-background/40 border border-border">
                <div className="font-semibold text-sm">{s.title}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-3 flex-wrap">
                  <span className="flex items-center gap-1"><Clock className="size-3" /> {s.time}</span>
                  <span className="flex items-center gap-1"><MapPin className="size-3" /> {s.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Progress + Achievements */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2"><GraduationCap className="size-4 text-primary" /> Skill Progress</h2>
          <div className="space-y-4">
            {SKILLS_PROG.length === 0 && (
              <div className="text-sm text-muted-foreground text-center py-8">Add skills to your profile to track progress.</div>
            )}
            {SKILLS_PROG.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted/40 overflow-hidden">
                  <div className="h-full gradient-primary" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2"><Award className="size-4 text-primary" /> Achievements</h2>
          <div className="grid grid-cols-2 gap-3">
            {ACHIEVEMENTS.length === 0 && (
              <div className="col-span-2 text-sm text-muted-foreground text-center py-8">Complete jobs to unlock achievements.</div>
            )}
            {ACHIEVEMENTS.map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-background/40 border border-border flex gap-3">
                <span className="size-10 shrink-0 rounded-lg gradient-accent grid place-items-center text-primary-foreground">{a.icon}</span>
                <div className="min-w-0">
                  <div className="font-semibold text-sm truncate">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Availability + Connectivity */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-2xl p-5 card-shadow flex items-center gap-4">
          <span className="size-11 rounded-xl gradient-primary grid place-items-center text-primary-foreground"><CheckCircle2 className="size-5" /></span>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Availability</div>
            <div className="font-bold">Available Today</div>
          </div>
        </div>
        <div className="glass rounded-2xl p-5 card-shadow flex items-center gap-4">
          <span className="size-11 rounded-xl gradient-accent grid place-items-center text-primary-foreground"><Languages className="size-5" /></span>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Languages</div>
            <div className="font-bold">—</div>
          </div>
        </div>
        <div className="glass rounded-2xl p-5 card-shadow flex items-center gap-4">
          <span className="size-11 rounded-xl gradient-primary grid place-items-center text-primary-foreground"><Wifi className="size-5" /></span>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Connection</div>
            <div className="font-bold">Online</div>
          </div>
        </div>
        <div className="glass rounded-2xl p-5 card-shadow flex items-center gap-4">
          <span className="size-11 rounded-xl gradient-accent grid place-items-center text-primary-foreground"><BatteryCharging className="size-5" /></span>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">AI Assistant</div>
            <div className="font-bold">Active</div>
          </div>
        </div>
      </div>
    </div>
  );
}
