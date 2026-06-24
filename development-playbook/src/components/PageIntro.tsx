import ArchMotif from "./ArchMotif";

type MotifName =
  | "essays"
  | "playbooks"
  | "tools"
  | "products"
  | "cases"
  | "about"
  | "newsletter"
  | "contact"
  | "library";

interface PageIntroProps {
  label: string;
  title: string;
  description?: string;
  motif?: MotifName;
}

export default function PageIntro({
  label,
  title,
  description,
  motif,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 grid-lines opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className={motif ? "md:col-span-8" : "md:col-span-12"}>
            <span className="label text-terracotta">{label}</span>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate">
                {description}
              </p>
            )}
          </div>
          {motif && (
            <div className="hidden md:col-span-4 md:block">
              <ArchMotif name={motif} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
