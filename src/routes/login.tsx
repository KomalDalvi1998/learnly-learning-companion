
import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import { ensureParentProfile } from "@/lib/learnly/persistence";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

type AuthMode = "signin" | "signup" | "forgot" | "reset";

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "reset" || window.location.hash.includes("type=recovery")) {
        return "reset";
      }
    }
    return "signin";
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setMode("reset");
        setErrorMessage("");
        setMessage("Enter a new password for your parent account.");
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setErrorMessage("");

    if (!supabaseConfigured) {
      setErrorMessage(
        "Supabase environment variables are not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.",
      );
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const cleanName = fullName.trim();
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: cleanName },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });

        if (error) throw error;

        if (data.session && data.user) {
          await ensureParentProfile(data.user, cleanName);
          navigate({ to: "/welcome", replace: true });
        } else {
          setMessage(
            "Account created! Check your email for a confirmation link before signing in.",
          );
        }
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/login?mode=reset`,
        });
        if (error) throw error;
        setMessage(
          "If an account matches that email, a password reset link has been sent. Open the link to choose a new password.",
        );
      } else if (mode === "reset") {
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setMessage("Password updated. Taking you to your workspace...");
        navigate({ to: "/", replace: true });
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;
        if (data.user) {
          await ensureParentProfile(data.user);
        }
        navigate({ to: "/", replace: true });
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md space-y-6 rounded-2xl border bg-card p-8 shadow-sm">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to Learnly</h1>
          <p className="text-sm text-muted-foreground">
            {mode === "signup"
              ? "Create an account for your family's learning journey."
              : mode === "forgot"
                ? "Reset your parent account password."
                : mode === "reset"
                  ? "Choose a new password for your account."
                  : "Sign in to continue your family's learning journey."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="space-y-1">
              <label htmlFor="fullName" className="text-sm font-medium">
                Parent's name
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="Your name"
              />
            </div>
          )}

          {mode !== "reset" && (
            <div className="space-y-1">
              <label htmlFor="email" className="text-sm font-medium">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="you@example.com"
              />
            </div>
          )}

          {mode !== "forgot" && (
            <div className="space-y-1">
              <label htmlFor="password" className="text-sm font-medium">
                {mode === "reset" ? "New password" : "Password"}
              </label>
              <input
                id="password"
                type="password"
                autoComplete={mode === "signup" || mode === "reset" ? "new-password" : "current-password"}
                minLength={6}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="At least 6 characters"
              />
            </div>
          )}

          {mode === "reset" && (
            <div className="space-y-1">
              <label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="Re-enter your new password"
              />
            </div>
          )}

          {errorMessage && (
            <p role="alert" className="text-sm text-destructive">
              {errorMessage}
            </p>
          )}

          {message && (
            <p role="status" className="text-sm text-muted-foreground">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "signup"
                ? "Create account"
                : mode === "forgot"
                  ? "Send reset link"
                  : mode === "reset"
                    ? "Update password"
                    : "Sign in"}
          </button>
        </form>

        <div className="space-y-2 text-center text-sm text-muted-foreground">
          {mode === "signin" && (
            <p>
              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setMessage("");
                  setErrorMessage("");
                }}
                className="font-medium text-primary underline underline-offset-4"
              >
                Forgot password?
              </button>
            </p>
          )}

          <p>
            {mode === "signup"
              ? "Already have an account?"
              : mode === "forgot" || mode === "reset"
                ? "Remembered your password?"
                : "New to Learnly?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setMessage("");
                setErrorMessage("");
              }}
              className="font-medium text-primary underline underline-offset-4"
            >
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="text-sm text-primary underline underline-offset-4"
          >
            Return to Learnly
          </Link>
        </div>
      </section>
    </main>
  );
}
