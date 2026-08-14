"use client";

import { useState } from "react";
import Button from "./Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire this up to your email/CRM provider or an API route,
    // e.g. POST to /api/contact and send via Resend, SendGrid, etc.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="font-mono text-sm uppercase tracking-widest2 text-blood">
        Message sent. We&rsquo;ll be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-widest2 text-ash">
          Name
        </label>
        <input
          id="name"
          required
          className="bg-transparent border border-line px-4 py-3 text-sm text-bone focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-widest2 text-ash">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          className="bg-transparent border border-line px-4 py-3 text-sm text-bone focus:outline-none focus-visible:ring-1 focus-visible:ring-blood"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-widest2 text-ash">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          className="bg-transparent border border-line px-4 py-3 text-sm text-bone focus:outline-none focus-visible:ring-1 focus-visible:ring-blood resize-none"
        />
      </div>
      <Button type="submit" variant="primary" className="self-start mt-2">
        Send Message
      </Button>
    </form>
  );
}
