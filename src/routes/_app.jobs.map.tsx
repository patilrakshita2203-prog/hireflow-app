import { createFileRoute } from "@tanstack/react-router";
import { JOBS } from "@/lib/demo-data";
import { MapPin, Navigation } from "lucide-react";

export const Route = createFileRoute("/_app/jobs/map")({
  head: () => ({ meta: [{ title: "Nearby Jobs Map — ProHands" }] }),
  component: JobsMap,
});

function JobsMap() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Nearby Jobs</h1>
        <p className="text-sm text-muted-foreground">Hyper-local opportunities within 10 km of your location.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 glass rounded-2xl card-shadow overflow-hidden h-[520px] relative">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          {/* Concentric rings */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {[120, 200, 300, 420].map((s, i) => (
              <div key={s} className="absolute rounded-full border border-primary/30" style={{
                width: s, height: s, left: -s/2, top: -s/2, opacity: 0.5 - i*0.1,
              }} />
            ))}
            <div className="absolute -left-3 -top-3 size-6 rounded-full gradient-primary glow animate-pulse-glow grid place-items-center">
              <Navigation className="size-3 text-primary-foreground" />
            </div>
          </div>
          {/* Pins */}
          {JOBS.slice(0, 6).map((j, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const r = 80 + j.distanceKm * 18;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            return (
              <div
                key={j.id}
                className="absolute left-1/2 top-1/2 group"
                style={{ transform: `translate(${x - 16}px, ${y - 16}px)` }}
              >
                <div className="size-8 rounded-full gradient-accent grid place-items-center glow cursor-pointer hover:scale-110 transition">
                  <MapPin className="size-4 text-primary-foreground" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-44 glass rounded-lg p-2 text-[11px] opacity-0 group-hover:opacity-100 pointer-events-none transition">
                  <div className="font-semibold truncate">{j.title}</div>
                  <div className="text-muted-foreground">{j.distanceKm} km · {j.wage}</div>
                </div>
              </div>
            );
          })}
          <div className="absolute bottom-4 left-4 glass rounded-lg px-3 py-2 text-xs">
            📍 Your area · 5–10 km radius
          </div>
        </div>

        {/* Job list */}
        <div className="space-y-3 overflow-y-auto max-h-[520px] pr-1">
          {JOBS.map((j) => (
            <div key={j.id} className="glass rounded-xl p-4 card-shadow hover:border-primary/40 transition">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-semibold truncate">{j.title}</h3>
                  <div className="text-xs text-muted-foreground mt-0.5">{j.company} · {j.location}</div>
                </div>
                <span className="text-xs px-2 py-1 rounded-md bg-primary/15 text-primary font-semibold whitespace-nowrap">{j.distanceKm} km</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-bold text-gradient">{j.wage}</span>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold gradient-primary text-primary-foreground">Apply</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
