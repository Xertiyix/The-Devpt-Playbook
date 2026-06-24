import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-page flex-col items-start px-5 py-32 md:px-8">
      <span className="label text-terracotta">404</span>
      <h1 className="mt-4 font-serif text-5xl font-medium tracking-tight text-ink">
        This page hasn&apos;t been built yet.
      </h1>
      <p className="mt-4 max-w-prose text-base leading-relaxed text-slate">
        The link may be out of date, or the page is still on the drawing board.
        Head back to the start and pick up the thread.
      </p>
      <Link
        href="/"
        className="label mt-8 rounded-sm bg-ink px-7 py-3.5 text-paper transition-colors hover:bg-terracotta"
      >
        Back to home
      </Link>
    </section>
  );
}
