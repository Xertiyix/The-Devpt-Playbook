import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ContactForm from "./ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Get in touch about speaking, advisory, collaborations, and product enquiries for The Development Playbook.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro motif="contact"
        label="Contact"
        title="Start a conversation."
        description="Speaking, advisory, collaborations, or a question about a tool or template — this reaches the right place."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm />
          </div>
          <aside className="md:col-span-5">
            <div className="space-y-8">
              <div>
                <span className="label text-terracotta">Direct</span>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Prefer email? Reach the studio at{" "}
                  <a
                    href="mailto:hello@thedevelopmentplaybook.com"
                    className="text-terracotta underline-offset-2 hover:underline"
                  >
                    hello@thedevelopmentplaybook.com
                  </a>
                  .
                </p>
              </div>
              <div>
                <span className="label text-terracotta">What to expect</span>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate">
                  <li>Speaking & keynotes — development, capital, and AI.</li>
                  <li>Advisory — feasibility, strategy, and underwriting.</li>
                  <li>Collaborations — research, writing, and tools.</li>
                  <li>Products — template and licensing enquiries.</li>
                </ul>
              </div>
              <div>
                <span className="label text-terracotta">Elsewhere</span>
                <ul className="mt-3 flex flex-wrap gap-4">
                  {site.social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        className="label text-ink-soft transition-colors hover:text-terracotta"
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
