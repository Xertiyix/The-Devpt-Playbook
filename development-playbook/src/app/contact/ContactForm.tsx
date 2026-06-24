"use client";

import { useState } from "react";

const topics = ["Speaking", "Advisory", "Collaboration", "Products", "Other"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  // No backend yet. Wire to an email service / form endpoint / Supabase later.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const field =
    "mt-2 w-full rounded-sm border border-field bg-paper-bright px-4 py-3 text-sm text-ink outline-none placeholder:text-slate/60 focus:border-terracotta";

  if (submitted) {
    return (
      <div className="rounded-sm border border-line bg-paper-bright p-8" role="status">
        <span className="label text-terracotta">Message received</span>
        <h2 className="mt-3 font-serif text-2xl font-medium text-ink">
          Thank you — your note is in.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate">
          This is a demo form with no backend connected yet. In production, wire
          this to your email service or form endpoint and you&apos;ll receive
          enquiries here.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-slate">
            Name
          </label>
          <input id="name" name="name" required className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="label text-slate">
            Email
          </label>
          <input id="email" name="email" type="email" required className={field} placeholder="you@email.com" />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="label text-slate">
          Topic
        </label>
        <select id="topic" name="topic" className={field} defaultValue="Speaking">
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="label text-slate">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className={field}
          placeholder="A sentence or two on what you have in mind."
        />
      </div>

      <button
        type="submit"
        className="label rounded-sm bg-ink px-7 py-3.5 text-paper transition-colors hover:bg-terracotta"
      >
        Send message
      </button>
    </form>
  );
}
