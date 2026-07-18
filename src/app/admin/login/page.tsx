"use client";

import { useState } from "react";
import { siteConfig } from "@/data/content";

export default function AdminLoginPage() {
  const [email, setEmail] = useState<string>(siteConfig.email);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      window.location.href = "/admin";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md border border-border bg-white p-8 md:p-10">
        <p className="text-[10px] tracking-[0.4em] uppercase text-text-secondary mb-4">
          Admin
        </p>
        <h1 className="font-display text-3xl tracking-[-0.02em] mb-2">
          Portfolio console
        </h1>
        <p className="text-sm text-text-secondary mb-8">
          Private console — use the password from your env file.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-xs tracking-wide uppercase text-text-secondary"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-text-primary/40"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-xs tracking-wide uppercase text-text-secondary"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-text-primary/40"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-text-primary/20 bg-text-primary text-white py-3 text-sm tracking-wide disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          {error && <p className="text-xs text-red-600">{error}</p>}
        </form>
      </div>
    </div>
  );
}
