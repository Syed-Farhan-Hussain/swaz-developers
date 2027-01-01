"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buttonClasses } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Invalid credentials.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <section className="min-h-[80vh] bg-navy py-24 text-ivory">
      <Container className="max-w-md">
        <div className="border border-ivory/15 bg-navy-deep/80 p-8 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
            SWAZ Developers
          </p>
          <h1 className="mt-3 font-display text-3xl text-ivory">Admin Sign In</h1>
          <p className="mt-2 text-sm text-mist">
            Manage client enquiries and portfolio projects.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-medium uppercase tracking-[0.2em] text-mist"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 block w-full border border-ivory/20 bg-navy px-4 py-3 text-sm text-ivory placeholder:text-mist/50 focus:border-gold focus:outline-none"
                placeholder="admin@swazdevelopers.com"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium uppercase tracking-[0.2em] text-mist"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 block w-full border border-ivory/20 bg-navy px-4 py-3 text-sm text-ivory placeholder:text-mist/50 focus:border-gold focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={buttonClasses("gold", "w-full justify-center")}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 border-t border-ivory/10 pt-5 text-center">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.2em] text-mist hover:text-gold"
            >
              Return to website
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
