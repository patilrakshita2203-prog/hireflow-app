import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Briefcase, Mail, Lock, Hammer, Building2 } from "lucide-react";
import { useState } from "react";
import { ref, set } from "firebase/database";
import { db } from "../firebase";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — ProHands" }] }),
  component: Login,
});

function Login() {
  return <AuthForm mode="login" />;
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [role, setRole] = useState<"worker" | "employer">("worker");
  const isLogin = mode === "login";
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await set(ref(db, "workers/" + Date.now()), {
      name,
      email,
      password,
      role,
    });

    alert("Profile Saved Successfully!");

    if (role === "worker") {
      navigate({ to: "/dashboard/worker" });
    } else {
      navigate({ to: "/dashboard/employer" });
    }

  } catch (error) {
    console.log(error);
    alert("Error saving profile");
  }
};
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Visual */}
      <div className="hidden lg:flex relative overflow-hidden p-12 flex-col justify-between">
        <div className="absolute inset-0 gradient-primary opacity-30" />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <Link to="/" className="relative flex items-center gap-2.5">
          <div className="size-9 rounded-xl gradient-primary grid place-items-center glow">
            <Briefcase className="size-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">ProHands</span>
        </Link>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-bold leading-tight">
            India's <span className="text-gradient">AI-powered</span> labor
            network.
          </h2>

          <p className="mt-4 text-muted-foreground">
            Verified workers. Trusted employers. Hyper-local jobs in minutes.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              ["180K+", "Workers"],
              ["42K", "Active jobs"],
              ["96%", "Match rate"],
            ].map(([v, l]) => (
              <div
                key={l}
                className="glass rounded-xl p-3 text-center"
              >
                <div className="text-xl font-bold text-gradient">{v}</div>
                <div className="text-[11px] text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative text-xs text-muted-foreground">
          © 2026 ProHands
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md animate-fade-in-up">

          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 mb-8"
          >
            <div className="size-9 rounded-xl gradient-primary grid place-items-center">
              <Briefcase className="size-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">ProHands</span>
          </Link>

          <h1 className="text-3xl font-bold tracking-tight">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>

          <p className="text-sm text-muted-foreground mt-1.5">
            {isLogin
              ? "Sign in to continue to your dashboard"
              : "Join ProHands and start matching today"}
          </p>

          {/* Role Tabs */}
          <div className="mt-6 grid grid-cols-2 gap-2 p-1 glass rounded-xl">
            {(
              [
                ["worker", Hammer, "Worker"],
                ["employer", Building2, "Employer"],
              ] as const
            ).map(([v, Icon, l]) => (
              <button
                key={v}
                type="button"
                onClick={() => setRole(v)}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition ${
                  role === v
                    ? "gradient-primary text-primary-foreground glow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="size-4" />
                {l}
              </button>
            ))}
          </div>

          {/* Form */}
          <form
            className="mt-6 space-y-4"
            onSubmit={handleSubmit}
          >
            {!isLogin && (
              <Field
                icon={<Briefcase className="size-4" />}
                placeholder="Full name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}

            <Field
              icon={<Mail className="size-4" />}
              placeholder="Email or phone"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Field
              icon={<Lock className="size-4" />}
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="block text-center w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold glow hover:scale-[1.01] transition"
            >
              {isLogin ? "Sign in" : "Create account"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            OR
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="py-2.5 glass rounded-xl text-sm font-medium hover:bg-muted/60 transition">
              Google
            </button>

            <button className="py-2.5 glass rounded-xl text-sm font-medium hover:bg-muted/60 transition">
              Apple
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isLogin ? "New to ProHands? " : "Already have an account? "}

            <Link
              to={isLogin ? "/signup" : "/login"}
              className="text-primary font-semibold hover:underline"
            >
              {isLogin ? "Create account" : "Sign in"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  icon: React.ReactNode;
}) {
  return (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
        {icon}
      </span>

      <input
        {...rest}
        className="w-full pl-11 pr-4 py-3 bg-input/40 border border-border rounded-xl outline-none focus:ring-2 focus:ring-ring text-sm"
      />
    </div>
  );
}