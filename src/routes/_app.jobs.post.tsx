import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AIBadge } from "@/components/ui-bits";
import {
  Briefcase, MapPin, Wallet, Sparkles, CheckCircle2,
  ChevronLeft, ChevronRight, Users, Send, Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { APPLICANTS } from "@/lib/demo-data";

export const Route = createFileRoute("/_app/jobs/post")({
  head: () => ({ meta: [{ title: "Post a Job — ProHands" }] }),
  component: PostJob,
});

const STEPS = [
  { n: 1, label: "Job Details", icon: Briefcase },
  { n: 2, label: "Location & Wage", icon: MapPin },
  { n: 3, label: "AI Matching", icon: Sparkles },
  { n: 4, label: "Review & Publish", icon: Send },
] as const;

const CATS = ["Electrical", "Plumbing", "Carpentry", "Painting", "HVAC", "Masonry"];

function PostJob() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "Electrician — Residential",
    category: "Electrical",
    description: "Need 2 electricians for a 3BHK rewiring project. 2-day work.",
    location: "Indiranagar, Bengaluru",
    radius: 8,
    wage: 1000,
    urgent: true,
  });
  const [published, setPublished] = useState(false);

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  if (published) return <Published />;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center gap-3">
        <Link to="/dashboard/employer" className="text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-5" />
        </Link>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Post a New Job</h1>
          <p className="text-sm text-muted-foreground">AI will auto-match the best workers within minutes.</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="glass rounded-2xl p-4 card-shadow">
        <div className="flex items-center justify-between gap-2">
          {STEPS.map((s, i) => {
            const done = step > s.n, active = step === s.n;
            return (
              <div key={s.n} className="flex items-center flex-1 last:flex-initial">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={cn(
                    "size-9 rounded-xl grid place-items-center shrink-0 transition",
                    done ? "gradient-primary text-primary-foreground glow"
                    : active ? "gradient-accent text-primary-foreground glow"
                    : "bg-muted text-muted-foreground"
                  )}>
                    {done ? <CheckCircle2 className="size-5" /> : <s.icon className="size-4" />}
                  </div>
                  <div className="hidden sm:block min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Step {s.n}</div>
                    <div className={cn("text-sm font-semibold truncate", active && "text-gradient")}>{s.label}</div>
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={cn("h-px flex-1 mx-3", done ? "bg-primary/60" : "bg-border")} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass rounded-2xl p-6 card-shadow">
        {step === 1 && (
          <div className="space-y-4">
            <Field label="Job Title">
              <input value={form.title} onChange={(e) => update("title", e.target.value)} className={inp} />
            </Field>
            <Field label="Category">
              <div className="flex flex-wrap gap-2">
                {CATS.map((c) => (
                  <button key={c} onClick={() => update("category", c)} className={cn(
                    "px-3 py-1.5 rounded-full text-xs border transition",
                    form.category === c
                      ? "gradient-primary text-primary-foreground border-transparent glow"
                      : "border-border text-muted-foreground hover:text-foreground"
                  )}>{c}</button>
                ))}
              </div>
            </Field>
            <Field label="Description">
              <textarea rows={4} value={form.description} onChange={(e) => update("description", e.target.value)} className={inp} />
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.urgent} onChange={(e) => update("urgent", e.target.checked)} className="size-4 accent-primary" />
              Mark as urgent (priority match)
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <Field label="Location">
              <div className="relative">
                <MapPin className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input value={form.location} onChange={(e) => update("location", e.target.value)} className={cn(inp, "pl-9")} />
              </div>
            </Field>
            <Field label={`Search Radius — ${form.radius} km`}>
              <input type="range" min={1} max={20} value={form.radius} onChange={(e) => update("radius", +e.target.value)} className="w-full accent-primary" />
            </Field>
            <Field label={`Daily Wage — ₹${form.wage}/day`}>
              <input type="range" min={400} max={2500} step={50} value={form.wage} onChange={(e) => update("wage", +e.target.value)} className="w-full accent-primary" />
              <div className="mt-2 text-xs text-muted-foreground flex items-center gap-2">
                <Sparkles className="size-3 text-primary" />
                AI suggests <span className="font-semibold text-foreground">₹950 – ₹1,100/day</span> for this category & area.
              </div>
            </Field>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Workers AI matched for this job</h3>
              <AIBadge>Live</AIBadge>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {APPLICANTS.map((a) => (
                <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-background/40 border border-border">
                  <div className="size-10 rounded-full gradient-accent grid place-items-center text-sm font-bold text-primary-foreground">
                    {a.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{a.name}</div>
                    <div className="text-xs text-muted-foreground">{a.skill} · Trust {a.trust}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase text-muted-foreground">Match</div>
                    <div className="font-bold text-gradient">{a.match}%</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Clock className="size-3" /> Typical first applicant in <b className="text-foreground">~7 minutes</b>.
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-semibold">Review</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <Row k="Title" v={form.title} />
              <Row k="Category" v={form.category} />
              <Row k="Location" v={form.location} />
              <Row k="Radius" v={`${form.radius} km`} />
              <Row k="Wage" v={`₹${form.wage}/day`} />
              <Row k="Urgent" v={form.urgent ? "Yes" : "No"} />
            </div>
            <div className="rounded-xl border border-border p-3 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{form.description}</span>
            </div>
          </div>
        )}

        {/* Nav */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            className="px-4 py-2 rounded-lg text-sm border border-border disabled:opacity-40 hover:bg-muted"
          >
            <span className="inline-flex items-center gap-1"><ChevronLeft className="size-4" /> Back</span>
          </button>
          {step < 4 ? (
            <button onClick={() => setStep((s) => s + 1)} className="px-5 py-2 rounded-lg text-sm font-semibold gradient-primary text-primary-foreground glow inline-flex items-center gap-1">
              Continue <ChevronRight className="size-4" />
            </button>
          ) : (
            <button onClick={() => setPublished(true)} className="px-5 py-2 rounded-lg text-sm font-semibold gradient-primary text-primary-foreground glow inline-flex items-center gap-2">
              <Send className="size-4" /> Publish Job
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Published() {
  return (
    <div className="max-w-2xl mx-auto text-center py-16 space-y-6 animate-fade-in-up">
      <div className="size-20 rounded-full gradient-primary grid place-items-center mx-auto glow animate-pulse-glow">
        <CheckCircle2 className="size-10 text-primary-foreground" />
      </div>
      <h1 className="text-3xl font-bold">Your job is live!</h1>
      <p className="text-muted-foreground">AI is notifying matched workers via app, WhatsApp, and IVR right now.</p>
      <div className="grid sm:grid-cols-3 gap-3 text-left">
        <Mini k="Notified" v="48 workers" icon={<Users className="size-4" />} />
        <Mini k="ETA first applicant" v="~7 min" icon={<Clock className="size-4" />} />
        <Mini k="Match strength" v="96%" icon={<Sparkles className="size-4" />} />
      </div>
      <div className="flex justify-center gap-3 pt-2">
        <Link to="/dashboard/employer" className="px-5 py-2.5 rounded-xl text-sm font-semibold gradient-primary text-primary-foreground glow">View Dashboard</Link>
        <Link to="/matching" className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-muted">See AI Matches</Link>
      </div>
    </div>
  );
}

const inp = "w-full bg-input/40 border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{label}</div>
      {children}
    </div>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg border border-border p-3 bg-background/30">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className="font-semibold">{v}</div>
    </div>
  );
}
function Mini({ k, v, icon }: { k: string; v: string; icon: React.ReactNode }) {
  return (
    <div className="glass rounded-xl p-4 card-shadow">
      <div className="size-8 rounded-lg gradient-accent grid place-items-center mb-2 text-primary-foreground">{icon}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className="font-bold text-gradient">{v}</div>
    </div>
  );
}
