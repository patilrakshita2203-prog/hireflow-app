import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone, Languages, Volume2, Accessibility, Headphones } from "lucide-react";

export const Route = createFileRoute("/_app/support")({
  head: () => ({ meta: [{ title: "WhatsApp & IVR Support — ProHands" }] }),
  component: Support,
});

function Support() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">WhatsApp & IVR Support</h1>
        <p className="text-sm text-muted-foreground">Apply for jobs, get matches, and respond — even without a smartphone.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-8 card-shadow relative overflow-hidden">
          <div className="absolute -top-10 -right-10 size-40 rounded-full bg-primary/30 blur-3xl" />
          <div className="size-14 rounded-2xl gradient-primary grid place-items-center glow">
            <MessageCircle className="size-7 text-primary-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Chat on WhatsApp</h2>
          <p className="mt-2 text-sm text-muted-foreground">Get AI-matched jobs delivered to your WhatsApp. Apply by replying with a number — no app needed.</p>
          <button className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold glow">
            <MessageCircle className="size-4" /> Open WhatsApp Bot
          </button>
        </div>

        <div className="glass rounded-2xl p-8 card-shadow relative overflow-hidden">
          <div className="absolute -top-10 -right-10 size-40 rounded-full bg-accent/30 blur-3xl" />
          <div className="size-14 rounded-2xl gradient-accent grid place-items-center glow">
            <Phone className="size-7 text-primary-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Call our IVR</h2>
          <p className="mt-2 text-sm text-muted-foreground">Dial in, hear today's jobs in your language, and apply via voice. Built for low-data and feature phones.</p>
          <div className="mt-6 px-5 py-3 rounded-xl glass inline-flex items-center gap-3">
            <Volume2 className="size-5 text-accent" />
            <span className="font-mono font-bold tracking-wider">1800-PROHANDS</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Languages, title: "12 Regional Languages", desc: "Hindi, Tamil, Telugu, Kannada, Bengali, Marathi & more." },
          { icon: Accessibility, title: "Accessible by Design", desc: "Voice-first, large text, high-contrast — usable for all." },
          { icon: Headphones, title: "Always-on Support", desc: "Human agents available 24/7 when AI isn't enough." },
        ].map((c) => (
          <div key={c.title} className="glass rounded-2xl p-6 card-shadow">
            <div className="size-11 rounded-xl gradient-primary grid place-items-center mb-3">
              <c.icon className="size-5 text-primary-foreground" />
            </div>
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1.5">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 card-shadow">
        <h2 className="font-semibold text-lg mb-4">Supported Regional Languages</h2>
        <div className="flex flex-wrap gap-2">
          {["हिन्दी", "தமிழ்", "తెలుగు", "ಕನ್ನಡ", "বাংলা", "मराठी", "ગુજરાતી", "മലയാളം", "ਪੰਜਾਬੀ", "ଓଡ଼ିଆ", "অসমীয়া", "اردو"].map((l) => (
            <span key={l} className="px-3 py-1.5 rounded-full text-sm glass border border-primary/30">{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
