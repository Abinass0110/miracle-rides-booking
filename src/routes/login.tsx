import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createEmailAccount, listenToAuth, signInWithEmail, signInWithGoogle } from "@/lib/firebase-auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in – MIRACLE RIDES" },
      { name: "description", content: "Sign in to MIRACLE RIDES with email or Google." },
    ],
  }),
  component: LoginPage,
});

type Mode = "sign-in" | "sign-up";

function getAuthErrorMessage(error: unknown): string {
  const code =
    error && typeof error === "object" && "code" in error ? String(error.code) : "";

  switch (code) {
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Email or password is incorrect.";
    case "auth/email-already-in-use":
      return "An account already uses this email. Sign in instead.";
    case "auth/weak-password":
      return "Choose a password with at least 6 characters.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was closed before it finished.";
    case "auth/popup-blocked":
      return "Your browser blocked the Google sign-in window. Allow pop-ups and try again.";
    case "auth/operation-not-allowed":
      return "This sign-in method is not enabled for the Firebase project yet.";
    default:
      return "We couldn't sign you in. Check your connection and try again.";
  }
}

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    void listenToAuth((user) => {
      if (user) void navigate({ to: "/" });
    })
      .then((stopListening) => {
        if (active) unsubscribe = stopListening;
        else stopListening();
      })
      .catch(() => undefined);

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [navigate]);

  const finishSignIn = async (action: () => Promise<unknown>) => {
    setIsBusy(true);
    setError(null);
    try {
      await action();
      await navigate({ to: "/" });
    } catch (authError) {
      setError(getAuthErrorMessage(authError));
    } finally {
      setIsBusy(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const action =
      mode === "sign-in"
        ? () => signInWithEmail(email.trim(), password)
        : () => createEmailAccount(email.trim(), password);
    void finishSignIn(action);
  };

  return (
    <main className="flex min-h-screen flex-col bg-secondary">
      <header className="flex h-16 items-center border-b border-border bg-background px-4 sm:px-6">
        <Link to="/" className="font-display text-lg font-extrabold tracking-wide text-primary-deep">
          MIRACLE RIDES
        </Link>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <section className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-elegant sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Your account</p>
          <h1 className="mt-3 text-3xl font-extrabold text-primary-deep">
            {mode === "sign-in" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "sign-in" ? "Sign in to continue." : "Use your email to get started."}
          </p>

          <Button
            type="button"
            variant="outline"
            className="mt-7 h-11 w-full rounded-xl bg-background font-semibold"
            disabled={isBusy}
            onClick={() => void finishSignIn(signInWithGoogle)}
          >
            Continue with Google
          </Button>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            OR CONTINUE WITH EMAIL
            <span className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-11 rounded-xl bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
                minLength={6}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-11 rounded-xl bg-background"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" className="h-11 w-full rounded-xl font-bold" disabled={isBusy}>
              {isBusy ? "Please wait..." : mode === "sign-in" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "sign-in" ? "New here?" : "Already have an account?"}{" "}
            <button
              type="button"
              className="font-bold text-primary underline underline-offset-4"
              onClick={() => {
                setError(null);
                setMode((current) => (current === "sign-in" ? "sign-up" : "sign-in"));
              }}
            >
              {mode === "sign-in" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </section>
      </div>
    </main>
  );
}