"use client";

import { useState } from "react";
import { site } from "@/data/site";

interface NewsletterSignupProps {
  variant?: "block" | "inline";
}

export default function NewsletterSignup({
  variant = "block",
}: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // No backend yet. Wire this to ConvertKit / Mailchimp / Supabase later.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  const dark = variant === "block";

  return (
    <div
      className={
        dark
          ? "rounded-sm border border-ink bg-ink px-6 py-10 text-paper md:px-12 md:py-14"
          : ""
      }
    >
      <span
        className={`label block ${dark ? "text-terracotta-soft" : "text-terracotta"}`}
      >
        {site.newsletter.name}
      </span>
      <h3
        className={`mt-3 font-serif text-2xl font-medium leading-tight md:text-3xl ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        A weekly brief on development, capital, cities, and AI.
      </h3>
      <p
        className={`mt-3 max-w-prose text-sm leading-relaxed ${
          dark ? "text-paper/70" : "text-slate"
        }`}
      >
        {site.newsletter.positioning} No noise, no spam — unsubscribe anytime.
      </p>

      {submitted ? (
        <p
          className={`mt-6 text-sm ${dark ? "text-terracotta-soft" : "text-terracotta"}`}
          role="status"
        >
          Thank you — you&apos;re on the list. Watch your inbox for the next issue.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor={`nl-${variant}`} className="sr-only">
            Email address
          </label>
          <input
            id={`nl-${variant}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={`w-full rounded-sm border px-4 py-3 text-sm outline-none sm:max-w-xs ${
              dark
                ? "border-paper/30 bg-transparent text-paper placeholder:text-paper/40 focus:border-terracotta-soft"
                : "border-field bg-paper-bright text-ink placeholder:text-slate/60 focus:border-terracotta"
            }`}
          />
          <button
            type="submit"
            className={`label rounded-sm px-6 py-3 transition-colors ${
              dark
                ? "bg-terracotta text-paper hover:bg-terracotta-soft hover:text-ink"
                : "bg-ink text-paper hover:bg-terracotta"
            }`}
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
