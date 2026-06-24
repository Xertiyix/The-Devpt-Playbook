import Link from "next/link";
import { site, footerLinks } from "@/data/site";
import NewsletterSignup from "./NewsletterSignup";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold text-ink">
              {site.name}
            </p>
            <p className="mt-2 text-sm text-slate">
              Founded by {site.founder.name}.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate">
              {site.description}
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <span className="label text-slate">Explore</span>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <NewsletterSignup variant="inline" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-slate">
            &copy; {new Date().getFullYear()} {site.name}. Nairobi.
          </p>
          <ul className="flex flex-wrap gap-5">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="label text-slate transition-colors hover:text-terracotta"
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
    </footer>
  );
}
