"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";

const field =
  "w-full rounded-[5px] border border-ink/25 bg-cream/60 px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-ink focus:ring-2 focus:ring-accent/40";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // No backend wired up yet — fall back to the user's mail client so the
    // form is functional out of the box. Replace with a real API route later.
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[8px] border border-ink/15 bg-cream-deep p-8">
        <h3 className="text-xl">Thanks — your message is on its way.</h3>
        <p className="mt-2 text-sm text-ink/70">
          Your email client should have opened. If it didn&apos;t, reach me
          directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="underline decoration-1 underline-offset-4"
          >
            {profile.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" required className={field} placeholder="Jane Doe" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={field}
          placeholder="jane@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${field} resize-y`}
          placeholder="Tell me a bit about what you're working on…"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-[6px] border border-ink/70 px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
      >
        Send message
      </button>
    </form>
  );
}
