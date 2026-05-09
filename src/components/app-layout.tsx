import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Briefcase, MapPin, Sparkles, MessageCircle,
  User, BarChart3, Bell, Search, Menu, X, LogOut, Building2,
  CheckCircle2, Info, Plus,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { JOBS, NOTIFICATIONS, APPLICANTS, CATEGORIES } from "@/lib/demo-data";

const NAV = [
  { to: "/dashboard/worker", label: "Worker Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/employer", label: "Employer Dashboard", icon: Building2 },
  { to: "/jobs/post", label: "Post a Job", icon: Plus },
  { to: "/matching", label: "AI Matching", icon: Sparkles },
  { to: "/jobs/map", label: "Nearby Jobs", icon: MapPin },
  { to: "/profile", label: "Worker Profile", icon: User },
  { to: "/support", label: "WhatsApp & IVR", icon: MessageCircle },
  { to: "/admin", label: "Admin Analytics", icon: BarChart3 },
] as const;

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [q, setQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const popRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);

  // close popovers on outside click
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (popRef.current && !popRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return { jobs: [], workers: [], cats: [] };
    return {
      jobs: JOBS.filter((j) => (j.title + j.company + j.category + j.location).toLowerCase().includes(t)).slice(0, 4),
      workers: APPLICANTS.filter((a) => (a.name + a.skill).toLowerCase().includes(t)).slice(0, 3),
      cats: CATEGORIES.filter((c) => c.name.toLowerCase().includes(t)).slice(0, 4),
    };
  }, [q]);

  return (
    <div className="min-h-screen flex w-full">
      <aside
        className={cn(
          "fixed lg:static z-40 h-screen w-72 shrink-0 glass border-r flex flex-col transition-transform",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6 flex items-center gap-3 border-b border-border/60">
          <div className="size-10 rounded-xl gradient-primary grid place-items-center glow">
            <Briefcase className="size-5 text-primary-foreground" />
          </div>
          <div>
            <div className="text-lg font-bold tracking-tight">ProHands</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">AI Labor Network</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => {
            const active = path === to || path.startsWith(to + "/");
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all group",
                  active
                    ? "gradient-primary text-primary-foreground glow"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                <Icon className="size-4" />
                <span className="font-medium">{label}</span>
                {active && <span className="ml-auto size-1.5 rounded-full bg-primary-foreground/80" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border/60">
          <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/60">
            <LogOut className="size-4" /> Sign out
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 glass border-b h-16 flex items-center gap-3 px-4 lg:px-8">
          <button
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>

          {/* Search */}
          <div className="relative flex-1 max-w-md" ref={searchRef}>
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search jobs, workers, skills…"
              className="w-full bg-input/40 border border-border rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
            {searchOpen && q.trim() && (
              <div className="absolute top-12 left-0 right-0 glass rounded-xl border card-shadow p-2 max-h-96 overflow-y-auto animate-fade-in-up">
                {results.jobs.length === 0 && results.workers.length === 0 && results.cats.length === 0 && (
                  <div className="p-4 text-sm text-muted-foreground text-center">No results for "{q}"</div>
                )}
                {results.jobs.length > 0 && (
                  <Section title="Jobs">
                    {results.jobs.map((j) => (
                      <button
                        key={j.id}
                        onClick={() => { navigate({ to: "/jobs/map" }); setSearchOpen(false); setQ(""); }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted/60 flex items-center gap-3"
                      >
                        <Briefcase className="size-4 text-primary" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{j.title}</div>
                          <div className="text-xs text-muted-foreground truncate">{j.company} · {j.location}</div>
                        </div>
                        <span className="text-xs text-primary font-semibold">{j.wage}</span>
                      </button>
                    ))}
                  </Section>
                )}
                {results.workers.length > 0 && (
                  <Section title="Workers">
                    {results.workers.map((w) => (
                      <button
                        key={w.id}
                        onClick={() => { navigate({ to: "/profile" }); setSearchOpen(false); setQ(""); }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted/60 flex items-center gap-3"
                      >
                        <User className="size-4 text-accent" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{w.name}</div>
                          <div className="text-xs text-muted-foreground">{w.skill} · Trust {w.trust}</div>
                        </div>
                      </button>
                    ))}
                  </Section>
                )}
                {results.cats.length > 0 && (
                  <Section title="Categories">
                    <div className="flex flex-wrap gap-2 px-2 py-1">
                      {results.cats.map((c) => (
                        <span key={c.name} className="px-2 py-1 rounded-full text-xs bg-primary/15 text-primary border border-primary/30">
                          {c.icon} {c.name}
                        </span>
                      ))}
                    </div>
                  </Section>
                )}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative" ref={popRef}>
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative p-2 rounded-md hover:bg-muted"
              aria-label="Notifications"
            >
              <Bell className="size-5" />
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary animate-pulse" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-12 w-80 glass rounded-xl border card-shadow overflow-hidden animate-fade-in-up">
                <div className="p-4 border-b border-border/60 flex items-center justify-between">
                  <div className="font-semibold">Notifications</div>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{NOTIFICATIONS.length} new</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {NOTIFICATIONS.map((n) => (
                    <div key={n.id} className="flex gap-3 p-3 hover:bg-muted/40 border-b border-border/40 last:border-0">
                      <div className={cn(
                        "size-8 rounded-lg grid place-items-center shrink-0",
                        n.type === "success" && "gradient-primary text-primary-foreground",
                        n.type === "ai" && "gradient-accent text-primary-foreground",
                        n.type === "info" && "bg-muted text-foreground"
                      )}>
                        {n.type === "success" ? <CheckCircle2 className="size-4" />
                          : n.type === "ai" ? <Sparkles className="size-4" />
                          : <Info className="size-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm">{n.text}</div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full p-3 text-xs font-semibold text-primary hover:bg-muted/40 border-t border-border/60">
                  Mark all as read
                </button>
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-border">
            <div className="size-9 rounded-full gradient-accent grid place-items-center text-sm font-bold text-primary-foreground">RK</div>
            <div className="text-xs leading-tight">
              <div className="font-semibold">Ravi Kumar</div>
              <div className="text-muted-foreground">Electrician</div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 animate-fade-in-up">
          <Outlet />
        </main>
      </div>

      {open && (
        <div className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-1">
      <div className="px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">{title}</div>
      {children}
    </div>
  );
}
