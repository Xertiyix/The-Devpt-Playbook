"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-baseline gap-2" aria-label={site.name}>
          <span className="font-serif text-lg font-semibold tracking-tight text-ink">
            The Development Playbook
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-terracotta ${
                isActive(item.href)
                  ? "text-terracotta"
                  : "text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/newsletter"
            className="label rounded-sm border border-ink bg-ink px-4 py-2 text-paper transition-colors hover:border-terracotta hover:bg-terracotta"
          >
            Subscribe
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden"
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-ink" />
            <span className="block h-0.5 w-6 bg-ink" />
            <span className="block h-0.5 w-6 bg-ink" />
          </div>
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block py-2 text-base ${
                    isActive(item.href) ? "text-terracotta" : "text-ink-soft"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/newsletter"
                onClick={() => setOpen(false)}
                className="label inline-block rounded-sm bg-ink px-4 py-2 text-paper"
              >
                Subscribe
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
