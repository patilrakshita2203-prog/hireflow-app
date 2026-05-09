import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles, MapPin, ShieldCheck, MessageCircle, ArrowRight,
  Briefcase, Star, Brain, Zap, Users, TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ProHands — Connecting Skills to Opportunities with AI" },
      { name: "description", content: "AI-powered digital labor platform for hyper-local hiring, trust scoring, and fair wages." },
      { property: "og:title", content: "ProHands — AI Digital Labor Platform" },
      { property: "og:description", content: "Connecting skilled workers with employers using AI matching and trust scoring." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-40 glass border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="size-9 rounded-xl gradient-primary grid place-items-center glow">
              <Briefcase className="size-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight">ProHands</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#stats" className="hover:text-foreground transition">Impact</a>
            <a href="#testimonials" className="hover:text-foreground transition">Stories</a>
            <Link to="/support" className="hover:text-foreground transition">Support</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="px-4 py-2 text-sm rounded-lg hover:bg-muted">Sign in</Link>
            <Link to="/signup" className="px-4 py-2 text-sm font-semibold rounded-lg gradient-primary text-primary-foreground glow hover:opacity-90 transition">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-36 relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs">
              <Sparkles className="size-3 text-primary" />
              <span className="text-muted-foreground">Powered by next-gen AI matching</span>
            </span>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
              Connecting <span className="text-gradient">Skills</span> to <br />
              <span className="text-gradient">Opportunities</span> with AI
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              ProHands is the digital labor platform where verified workers and employers meet through
              AI-driven matching, transparent trust scores, and hyper-local hiring.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link to="/signup" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold glow hover:scale-[1.02] transition">
                Find Work <ArrowRight className="size-4" />
              </Link>
              <Link to="/dashboard/employer" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold hover:bg-muted/60 transition">
                Hire Talent
              </Link>
            </div>
          </div>

          {/* Floating preview card */}
          <div className="mt-20 max-w-5xl mx-auto relative">
            <div className="absolute inset-0 gradient-primary blur-3xl opacity-20 rounded-[2rem]" />
            <div className="relative glass rounded-3xl p-2 card-shadow">
              <div className="rounded-2xl bg-card/60 p-6 lg:p-10 grid md:grid-cols-3 gap-6">
                {[
                  { icon: Brain, title: "AI Match Score", value: "96%", note: "Electrician · 2.4 km" },
                  { icon: ShieldCheck, title: "Trust Score", value: "94", note: "Reputation Passport" },
                  { icon: Zap, title: "Fair Wage", value: "₹950/day", note: "AI predicted" },
                ].map((c) => (
                  <div key={c.title} className="rounded-xl bg-background/50 border border-border p-5 hover:-translate-y-1 transition">
                    <div className="size-10 rounded-lg gradient-primary grid place-items-center mb-3">
                      <c.icon className="size-5 text-primary-foreground" />
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{c.title}</div>
                    <div className="text-3xl font-bold mt-1 text-gradient">{c.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{c.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight">Built for the modern workforce</h2>
          <p className="mt-3 text-muted-foreground">Everything you need to find work or hire skilled labor — instantly.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Brain, title: "AI Job Matching", desc: "Our model scores every job against your skills, distance, and history in real time." },
            { icon: MapPin, title: "Hyper-Local Hiring", desc: "Discover opportunities within 5–10 km on an interactive map view." },
            { icon: ShieldCheck, title: "Reputation Passport", desc: "A portable trust score earned through verified jobs and reviews." },
            { icon: Zap, title: "Fair Wage Predictions", desc: "AI suggests fair daily wages based on skill, demand, and location." },
            { icon: MessageCircle, title: "WhatsApp & IVR", desc: "Apply, get notified, and respond — even without a smartphone." },
            { icon: Users, title: "Community Verified", desc: "Workers and employers vouch for each other through reviews and badges." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 hover:-translate-y-1 transition card-shadow group">
              <div className="size-11 rounded-xl gradient-primary grid place-items-center mb-4 group-hover:scale-110 transition">
                <f.icon className="size-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { v: "180K+", l: "Verified Workers", i: Users },
            { v: "42K", l: "Active Jobs Today", i: Briefcase },
            { v: "96%", l: "Match Accuracy", i: Brain },
            { v: "11min", l: "Avg. Hiring Speed", i: TrendingUp },
          ].map((s) => (
            <div key={s.l} className="glass rounded-2xl p-6 text-center">
              <s.i className="size-6 mx-auto text-primary" />
              <div className="text-4xl font-bold mt-3 text-gradient">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold tracking-tight">Trusted across India</h2>
          <p className="mt-3 text-muted-foreground">From single-day gigs to long-term contracts.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {[
            { name: "Ravi Kumar", role: "Electrician, Bengaluru", text: "I get 3–4 jobs a week now, all within 5 km. The AI Match Score is scary accurate." },
            { name: "Priya Mehra", role: "Site Manager, ConstructPro", text: "We hired 12 verified workers in under 20 minutes. Trust scores save us from bad hires." },
            { name: "Mohammed Iqbal", role: "Plumber, Mumbai", text: "The reputation passport finally gives us credit for years of good work." },
          ].map((t) => (
            <div key={t.name} className="glass rounded-2xl p-6 card-shadow">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="size-10 rounded-full gradient-accent grid place-items-center font-bold text-primary-foreground">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl glass p-10 lg:p-16 text-center">
          <div className="absolute inset-0 gradient-primary opacity-15" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to find your next opportunity?</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Join thousands of workers and employers building India's digital labor economy.</p>
            <Link to="/signup" className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold glow hover:scale-[1.02] transition">
              Create your free account <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-6 items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-lg gradient-primary grid place-items-center">
              <Briefcase className="size-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">ProHands</span>
            <span>· © 2026</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
