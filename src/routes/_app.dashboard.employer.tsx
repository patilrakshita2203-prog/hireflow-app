import { createFileRoute, Link } from "@tanstack/react-router";
import { StatCard, AIBadge } from "@/components/ui-bits";
import { APPLICANTS, HIRING_TREND, CATEGORY_DIST } from "@/lib/demo-data";
import { Plus, Users, Briefcase, Clock, Target, Star } from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";

export const Route = createFileRoute("/_app/dashboard/employer")({
  head: () => ({ meta: [{ title: "Employer Dashboard — ProHands" }] }),
  component: EmployerDashboard,
});

const COLORS = ["oklch(0.74 0.18 165)", "oklch(0.72 0.2 220)", "oklch(0.68 0.2 285)", "oklch(0.8 0.18 90)", "oklch(0.7 0.2 25)", "oklch(0.6 0.15 200)"];

function EmployerDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Employer Dashboard</h1>
          <p className="text-sm text-muted-foreground">AI-recommended hires, live applicants, and analytics.</p>
        </div>
        <Link to="/jobs/post" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-primary-foreground font-semibold glow">
          <Plus className="size-4" /> Post a New Job
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Jobs" value="12" sub="3 closing today" icon={<Briefcase className="size-5" />} />
        <StatCard label="Total Applicants" value="284" sub="+38 this week" icon={<Users className="size-5" />} accent="accent" />
        <StatCard label="Avg. Hiring Speed" value="11m" sub="−24% vs last month" icon={<Clock className="size-5" />} accent="secondary" />
        <StatCard label="Match Accuracy" value="96%" sub="AI score" icon={<Target className="size-5" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4">Hiring Activity</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={HIRING_TREND}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.74 0.18 165)" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="oklch(0.74 0.18 165)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.2 220)" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="oklch(0.72 0.2 220)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="day" stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <YAxis stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="applications" stroke="oklch(0.72 0.2 220)" fill="url(#g2)" strokeWidth={2} />
                <Area type="monotone" dataKey="hires" stroke="oklch(0.74 0.18 165)" fill="url(#g1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4">Category Mix</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={CATEGORY_DIST} dataKey="value" innerRadius={50} outerRadius={90} paddingAngle={3}>
                  {CATEGORY_DIST.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Applicants */}
      <div className="glass rounded-2xl p-5 card-shadow">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">AI Recommended Workers</h2>
          <AIBadge>Top Picks</AIBadge>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {APPLICANTS.map((a) => (
            <div key={a.id} className="flex items-center gap-4 p-4 rounded-xl bg-background/40 border border-border hover:border-primary/40 transition">
              <div className="size-12 rounded-full gradient-accent grid place-items-center font-bold text-primary-foreground">{a.name.split(" ").map(n => n[0]).join("")}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold">{a.name}</h3>
                  <span className="text-xs text-muted-foreground">· {a.skill}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1 flex gap-4 flex-wrap">
                  <span className="flex items-center gap-1"><Star className="size-3 text-primary fill-current" /> {a.rating}</span>
                  <span>{a.jobs} jobs</span>
                  <span>Trust {a.trust}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Match</div>
                <div className="font-bold text-gradient text-lg">{a.match}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
