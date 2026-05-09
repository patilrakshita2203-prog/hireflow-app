import { createFileRoute } from "@tanstack/react-router";
import { StatCard, AIBadge } from "@/components/ui-bits";
import { Users, Briefcase, Clock, Brain, Activity } from "lucide-react";
import { HIRING_TREND, CATEGORY_DIST } from "@/lib/demo-data";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line, RadialBarChart, RadialBar,
} from "recharts";

export const Route = createFileRoute("/_app/admin")({
  head: () => ({ meta: [{ title: "Admin Analytics — ProHands" }] }),
  component: Admin,
});

const PERF = [
  { name: "Match Accuracy", value: 96, fill: "oklch(0.74 0.18 165)" },
  { name: "Trust Coverage", value: 88, fill: "oklch(0.72 0.2 220)" },
  { name: "Response Rate", value: 81, fill: "oklch(0.68 0.2 285)" },
];

function Admin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight flex items-center gap-3">
          Admin Analytics <AIBadge>Live</AIBadge>
        </h1>
        <p className="text-sm text-muted-foreground">Platform-wide performance and AI matching metrics.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Workers" value="184,302" sub="+2,418 this week" icon={<Users className="size-5" />} />
        <StatCard label="Active Jobs" value="42,118" sub="Live now" icon={<Briefcase className="size-5" />} accent="accent" />
        <StatCard label="Avg. Hiring Speed" value="11 min" sub="−24% MoM" icon={<Clock className="size-5" />} accent="secondary" />
        <StatCard label="AI Match Accuracy" value="96.2%" sub="+1.4 pts" icon={<Brain className="size-5" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4">System Activity</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={HIRING_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="day" stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <YAxis stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="applications" stroke="oklch(0.72 0.2 220)" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="hires" stroke="oklch(0.74 0.18 165)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4">AI Performance</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <RadialBarChart innerRadius="30%" outerRadius="100%" data={PERF} startAngle={90} endAngle={-270}>
                <RadialBar background dataKey="value" cornerRadius={10} />
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5 text-xs">
            {PERF.map((p) => (
              <div key={p.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: p.fill }} /> {p.name}</span>
                <span className="font-semibold">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4">Jobs by Category</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={CATEGORY_DIST}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.05)" />
                <XAxis dataKey="name" stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <YAxis stroke="oklch(0.7 0.03 260)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Bar dataKey="value" fill="url(#barG)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.74 0.18 165)" />
                    <stop offset="100%" stopColor="oklch(0.72 0.2 220)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 card-shadow">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2"><Activity className="size-4 text-primary" /> Recent Events</h2>
          <ul className="space-y-3 text-sm">
            {[
              "Ravi Kumar matched at 96% — BrightHomes",
              "12 new workers verified in Mumbai",
              "Trust score recalibrated for HVAC category",
              "WhatsApp bot served 1,204 queries today",
              "AI model v2.3 deployed (+1.4% accuracy)",
            ].map((e, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 size-2 rounded-full gradient-primary shrink-0" />
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
