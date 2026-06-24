import Link from "next/link";
import type { EssayBlock } from "@/lib/types";

const linkCls =
  "text-terracotta underline decoration-line underline-offset-2 hover:decoration-terracotta";

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const href = m[2];
      if (href.startsWith("/") || href.startsWith("#")) {
        nodes.push(
          <Link key={key} href={href} className={linkCls}>
            {m[1]}
          </Link>,
        );
      } else {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkCls}
          >
            {m[1]}
          </a>,
        );
      }
    } else {
      nodes.push(
        <strong key={key} className="font-medium text-ink">
          {m[3]}
        </strong>,
      );
    }
    last = regex.lastIndex;
    key++;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function EssayBody({ blocks }: { blocks: EssayBlock[] }) {
  return (
    <div className="mt-12 max-w-prose">
      {blocks.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h2
              key={i}
              className="mt-12 font-serif text-2xl font-medium leading-snug text-ink md:text-3xl"
            >
              {b.text}
            </h2>
          );
        }
        if (b.type === "p") {
          return (
            <p key={i} className="mt-5 text-base leading-relaxed text-ink-soft">
              {renderInline(b.text)}
            </p>
          );
        }
        if (b.type === "quote") {
          return (
            <blockquote
              key={i}
              className="my-8 border-l-2 border-terracotta pl-5 font-serif text-xl italic leading-snug text-ink"
            >
              {renderInline(b.text)}
            </blockquote>
          );
        }
        if (b.type === "list") {
          return (
            <ul key={i} className="mt-5 space-y-2.5">
              {b.items.map((it) => (
                <li
                  key={it}
                  className="flex gap-3 text-base leading-relaxed text-ink-soft"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                    aria-hidden
                  />
                  <span>{renderInline(it)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === "stat") {
          return (
            <div
              key={i}
              className="my-8 rounded-sm border border-line bg-paper-bright p-6"
            >
              <p className="font-serif text-3xl font-medium text-terracotta">
                {b.value}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {b.label}
              </p>
              {b.source && (
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-slate">
                  {b.source}
                </p>
              )}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
