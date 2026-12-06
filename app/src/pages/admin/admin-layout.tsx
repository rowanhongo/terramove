import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { supabase } from "@/lib/supabase";
import { useAdmin } from "@/pages/admin/use-admin";

/** Keeps admin pages out of search results. */
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const title = document.title;
    document.title = "Admin · TerraMove Tours";
    return () => {
      meta.remove();
      document.title = title;
    };
  }, []);
}

function Frame({ children, signedIn }: { children: React.ReactNode; signedIn?: boolean }) {
  return (
    <div className="min-h-svh bg-cream">
      <header className="border-b border-ink/10 bg-white">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/admin" className="flex items-center gap-3">
            <Logo className="h-10" withText={false} />
            <span className="font-display text-lg font-bold text-ink">Trips admin</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/" target="_blank">
                <ExternalLink className="h-4 w-4" />
                <span className="hidden sm:inline">View site</span>
              </Link>
            </Button>
            {signedIn && (
              <Button variant="outline" size="sm" onClick={() => supabase?.auth.signOut()}>
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="container py-8 md:py-10">{children}</main>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto mt-6 max-w-md rounded-2xl bg-white p-6 shadow-card md:p-8">
      <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
      {children}
    </div>
  );
}

function ErrorText({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{children}</p>;
}

function SignIn() {
  const [mode, setMode] = useState<"signin" | "forgot">("signin");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email")).trim();
    setBusy(true);
    setError("");
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: String(form.get("password")),
      });
      if (error) setError("That email and password don't match. Try again or reset your password.");
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin`,
      });
      if (error) setError(error.message);
      else setSent(true);
    }
    setBusy(false);
  };

  return (
    <Card title={mode === "signin" ? "Sign in" : "Reset your password"}>
      {sent ? (
        <p className="mt-4 text-ink/70">
          If that email belongs to an admin, a reset link is on its way. Open it on this device.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <Field label="Email" htmlFor="email">
            <Input id="email" name="email" type="email" autoComplete="email" required />
          </Field>
          {mode === "signin" && (
            <Field label="Password" htmlFor="password">
              <Input id="password" name="password" type="password" autoComplete="current-password" required />
            </Field>
          )}
          {error && <ErrorText>{error}</ErrorText>}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Send reset link"}
          </Button>
        </form>
      )}
      <button
        type="button"
        className="mt-4 text-sm font-medium text-brand hover:underline"
        onClick={() => {
          setMode(mode === "signin" ? "forgot" : "signin");
          setError("");
          setSent(false);
        }}
      >
        {mode === "signin" ? "Forgot your password?" : "Back to sign in"}
      </button>
    </Card>
  );
}

function SetNewPassword({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) return;
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("confirm"))) {
      setError("The two passwords don't match.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError(error.message);
    else onDone();
  };

  return (
    <Card title="Choose a new password">
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <Field label="New password" htmlFor="password" hint="At least 8 characters.">
          <Input id="password" name="password" type="password" minLength={8} autoComplete="new-password" required />
        </Field>
        <Field label="Type it again" htmlFor="confirm">
          <Input id="confirm" name="confirm" type="password" minLength={8} autoComplete="new-password" required />
        </Field>
        {error && <ErrorText>{error}</ErrorText>}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Saving…" : "Save password"}
        </Button>
      </form>
    </Card>
  );
}

/**
 * Wraps every admin page: shows setup help, sign-in, password reset or
 * "not an admin" as needed, and only renders `children` for real admins.
 */
export function AdminGate({ children }: { children: React.ReactNode }) {
  useNoIndex();
  const { loading, session, isAdmin, recovery, clearRecovery } = useAdmin();

  if (!supabase) {
    return (
      <Frame>
        <Card title="Admin isn't connected yet">
          <p className="mt-4 text-ink/70">
            Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> (see{" "}
            <code>app/.env.example</code>) and redeploy.
          </p>
        </Card>
      </Frame>
    );
  }
  if (loading) {
    return (
      <Frame>
        <p className="text-center text-ink/60" role="status">Loading…</p>
      </Frame>
    );
  }
  if (recovery && session) {
    return (
      <Frame signedIn>
        <SetNewPassword onDone={clearRecovery} />
      </Frame>
    );
  }
  if (!session) {
    return (
      <Frame>
        <SignIn />
      </Frame>
    );
  }
  if (!isAdmin) {
    return (
      <Frame signedIn>
        <Card title="No admin access">
          <p className="mt-4 text-ink/70">
            You're signed in as {session.user.email}, but this account isn't an admin. Ask the site
            owner to add you.
          </p>
        </Card>
      </Frame>
    );
  }
  return <Frame signedIn>{children}</Frame>;
}
