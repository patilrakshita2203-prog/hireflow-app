import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Briefcase, MapPin, Sparkles, MessageCircle,
  User, BarChart3, Bell, Search, Menu, X, LogOut, Building2,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard/worker", label: "Worker Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/employer", label: "Employer Dashboard", icon: Building2 },
  { to: "/matching", label: "AI Matching", icon: Sparkles },
  { to: "/jobs/map", label: "Nearby Jobs", icon: MapPin },
  { to: "/profile", label: "Worker Profile", icon: User },
  { to: "/support", label: "WhatsApp & IVR", icon: MessageCircle },
  { to: "/admin", label: "Admin Analytics", icon: BarChart3 },
] as const;

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen flex w-full">
      {/* Sidebar */}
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

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 glass border-b h-16 flex items-center gap-3 px-4 lg:px-8">
          <button
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <div className="relative flex-1 max-w-md">
            <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search jobs, workers, skills…"
              className="w-full bg-input/40 border border-border rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="relative p-2 rounded-md hover:bg-muted">
            <Bell className="size-5" />
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary animate-pulse" />
          </button>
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
