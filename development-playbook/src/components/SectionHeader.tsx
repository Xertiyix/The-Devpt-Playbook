import Link from "next/link";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  href,
  hrefLabel = "View all",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {label && (
          <span className="label block text-terracotta">{label}</span>
        )}
        <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-slate">
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="label group inline-flex shrink-0 items-center gap-2 text-ink transition-colors hover:text-terracotta"
        >
          {hrefLabel}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </Link>
      )}
    </div>
  );
}
