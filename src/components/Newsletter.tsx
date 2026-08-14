"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to your email provider (Klaviyo, Mailchimp, Shopify, etc.)
    // Example: await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) })
    setStatus("submitted");
    setEmail("");
  };

  return (
    <section className="py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-[700px] px-5 sm:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-5xl text-bone uppercase tracking-tight mb-4">
          Join The Movement.
        </h2>
        <p className="text-ash text-sm sm:text-base mb-8">
          Get first access to new drops, limited releases and SKZM updates.
        </p>

        {status === "submitted" ? (
          <p className="font-mono text-sm uppercase tracking-widest2 text-blood">
            You&rsquo;re in. Welcome to SKZM.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 sm:gap-0 sm:border sm:border-bone/30"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="EMAIL ADDRESS"
              className="flex-1 bg-transparent border border-bone/30 sm:border-0 px-5 py-4 text-sm font-mono uppercase tracking-widest2 text-bone placeholder:text-ash focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
            />
            <button
              type="submit"
              className="bg-bone text-void px-8 py-4 text-xs font-mono uppercase tracking-widest2 hover:bg-blood hover:text-bone transition-colors duration-300"
            >
              Join SKZM
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
