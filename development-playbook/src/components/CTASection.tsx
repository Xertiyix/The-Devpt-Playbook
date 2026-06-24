import Link from "next/link";

interface CTASectionProps {
  label?: string;
  title: string;
  description?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}

export default function CTASection({
  label = "Start here",
  title,
  description,
  primary = { href: "/essays", label: "Start reading" },
  secondary,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden rounded-sm border border-line bg-paper-bright px-6 py-14 text-center md:px-12 md:py-20">
      <div className="absolute inset-0 grid-lines opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-2xl">
        <span className="label text-terracotta">{label}</span>
        <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-ink md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-prose text-base leading-relaxed text-slate">
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={primary.href}
            className="label rounded-sm bg-ink px-7 py-3.5 text-paper transition-colors hover:bg-terracotta"
          >
            {primary.label}
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="label rounded-sm border border-ink px-7 py-3.5 text-ink transition-colors hover:border-terracotta hover:text-terracotta"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
