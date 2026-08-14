"use client";

import { useEffect, useState, ReactNode } from "react";

/**
 * Simple password gate for the admin dashboard.
 *
 * ⚠ SECURITY NOTE: this checks the password entirely in the browser
 * against NEXT_PUBLIC_ADMIN_PASSWORD. That's fine to keep unwanted
 * visitors from casually poking around, but it is NOT real security —
 * anyone who reads the site's JavaScript can find the password. Before
 * handling real customer/order data, replace this with proper
 * authentication (e.g. NextAuth.js, Clerk, or your database provider's
 * auth) gated on the server, not the client.
 *
 * Set the password in a `.env.local` file (see .env.example):
 *   NEXT_PUBLIC_ADMIN_PASSWORD=your-password-here
 */

const SESSION_KEY = "skzm-admin-session";
const FALLBACK_PASSWORD = "skzm-admin"; // used only if no env var is set

export default function AdminGate({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const correctPassword =
    process.env.NEXT_PUBLIC_ADMIN_PASSWORD || FALLBACK_PASSWORD;

  useEffect(() => {
    const session = window.sessionStorage.getItem(SESSION_KEY);
    if (session === "true") setAuthed(true);
    setChecked(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input === correctPassword) {
      window.sessionStorage.setItem(SESSION_KEY, "true");
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!checked) return null;

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5 bg-void">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm border border-line p-8"
        >
          <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-2">
            SKZM Admin
          </p>
          <h1 className="font-display text-2xl text-bone uppercase mb-6">
            Enter Password
          </h1>
          <input
            type="password"
            autoFocus
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError(false);
            }}
            className="w-full bg-transparent border border-line px-4 py-3 text-sm text-bone focus:outline-none focus-visible:ring-1 focus-visible:ring-blood mb-2"
            placeholder="Password"
          />
          {error && (
            <p className="text-blood text-xs font-mono mb-3">
              Incorrect password.
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-bone text-void px-6 py-3 text-xs font-mono uppercase tracking-widest2 hover:bg-blood hover:text-bone transition-colors mt-4"
          >
            Enter
          </button>
          {!process.env.NEXT_PUBLIC_ADMIN_PASSWORD && (
            <p className="text-ash text-[11px] mt-4 leading-relaxed">
              No password set yet — using the default. Add
              NEXT_PUBLIC_ADMIN_PASSWORD to your environment variables to set
              your own (see README).
            </p>
          )}
        </form>
      </div>
    );
  }

  return <>{children}</>;
}
