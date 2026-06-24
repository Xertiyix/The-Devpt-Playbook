// Restrained architectural "field journal" figures — one per page.
// Decorative line diagrams in the brand palette; thin strokes, transparent fills.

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

const INK = "#2d333d";
const ACCENT = "#b84a2d";
const FAINT = "#cabfa6";

const figures: Record<MotifName, { caption: string; svg: React.ReactNode }> = {
  essays: {
    caption: "Fig. — The page",
    svg: (
      <>
        <line x1="34" y1="14" x2="34" y2="138" stroke={FAINT} />
        <line x1="48" y1="30" x2="150" y2="30" stroke={ACCENT} strokeWidth="3" />
        <line x1="48" y1="54" x2="188" y2="54" />
        <line x1="48" y1="68" x2="188" y2="68" />
        <line x1="48" y1="82" x2="168" y2="82" />
        <line x1="48" y1="104" x2="188" y2="104" />
        <line x1="48" y1="118" x2="138" y2="118" />
      </>
    ),
  },
  playbooks: {
    caption: "Fig. — The sequence",
    svg: (
      <>
        <polyline points="22,128 58,128 58,100 98,100 98,72 138,72 138,44 182,44" />
        <circle cx="58" cy="100" r="4" fill="#faf7ee" />
        <circle cx="98" cy="72" r="4" fill="#faf7ee" />
        <circle cx="138" cy="44" r="4" fill="#faf7ee" />
        <circle cx="182" cy="44" r="5" fill={ACCENT} stroke={ACCENT} />
      </>
    ),
  },
  tools: {
    caption: "Fig. — Sensitivity",
    svg: (
      <>
        <line x1="34" y1="20" x2="34" y2="128" />
        <line x1="34" y1="128" x2="196" y2="128" />
        <line x1="34" y1="92" x2="196" y2="92" stroke={FAINT} />
        <line x1="34" y1="56" x2="196" y2="56" stroke={FAINT} />
        <polyline points="46,116 86,96 122,74 158,52 188,36" stroke={ACCENT} strokeWidth="1.6" />
        <circle cx="86" cy="96" r="3" fill={INK} stroke="none" />
        <circle cx="122" cy="74" r="3" fill={INK} stroke="none" />
        <circle cx="188" cy="36" r="4" fill={ACCENT} stroke={ACCENT} />
      </>
    ),
  },
  products: {
    caption: "Fig. — The stack",
    svg: (
      <>
        <rect x="58" y="34" width="118" height="74" rx="2" stroke={FAINT} />
        <rect x="46" y="48" width="118" height="74" rx="2" stroke={INK} />
        <rect x="34" y="62" width="118" height="74" rx="2" stroke={INK} fill="#faf7ee" />
        <line x1="34" y1="62" x2="152" y2="62" stroke={ACCENT} strokeWidth="3" />
        <path d="M134 62 L152 62 L152 80 Z" fill={FAINT} stroke="none" />
      </>
    ),
  },
  cases: {
    caption: "Fig. — The section",
    svg: (
      <>
        <rect x="38" y="92" width="30" height="40" fill="#faf7ee" />
        <rect x="74" y="58" width="34" height="74" fill="#faf7ee" />
        <rect x="114" y="80" width="30" height="52" fill="#faf7ee" />
        <rect x="150" y="48" width="36" height="84" stroke={ACCENT} fill="none" />
        <line x1="80" y1="72" x2="102" y2="72" stroke={FAINT} />
        <line x1="80" y1="88" x2="102" y2="88" stroke={FAINT} />
        <line x1="156" y1="64" x2="180" y2="64" stroke={FAINT} />
        <line x1="156" y1="84" x2="180" y2="84" stroke={FAINT} />
        <line x1="26" y1="132" x2="200" y2="132" stroke={ACCENT} strokeWidth="1.6" />
      </>
    ),
  },
  about: {
    caption: "Fig. — The plan",
    svg: (
      <>
        <rect x="32" y="24" width="150" height="104" />
        <line x1="100" y1="24" x2="100" y2="128" />
        <line x1="100" y1="80" x2="182" y2="80" />
        <path d="M32 56 A24 24 0 0 1 56 32" stroke={FAINT} fill="none" />
        <line x1="158" y1="44" x2="158" y2="20" stroke={ACCENT} strokeWidth="1.6" />
        <path d="M158 18 L154 26 L162 26 Z" fill={ACCENT} stroke="none" />
      </>
    ),
  },
  newsletter: {
    caption: "Fig. — The brief",
    svg: (
      <>
        <rect x="44" y="22" width="132" height="108" fill="#faf7ee" />
        <line x1="44" y1="58" x2="176" y2="58" stroke={FAINT} strokeDasharray="4 4" />
        <line x1="44" y1="94" x2="176" y2="94" stroke={FAINT} strokeDasharray="4 4" />
        <line x1="60" y1="40" x2="150" y2="40" />
        <line x1="60" y1="76" x2="150" y2="76" />
        <line x1="60" y1="112" x2="120" y2="112" />
        <circle cx="160" cy="112" r="6" fill={ACCENT} stroke={ACCENT} />
      </>
    ),
  },
  contact: {
    caption: "Fig. — The node",
    svg: (
      <>
        <line x1="110" y1="76" x2="46" y2="34" stroke={FAINT} />
        <line x1="110" y1="76" x2="176" y2="34" stroke={FAINT} />
        <line x1="110" y1="76" x2="46" y2="120" stroke={FAINT} />
        <line x1="110" y1="76" x2="176" y2="120" stroke={FAINT} />
        <circle cx="46" cy="34" r="4" fill="#faf7ee" />
        <circle cx="176" cy="34" r="4" fill="#faf7ee" />
        <circle cx="46" cy="120" r="4" fill="#faf7ee" />
        <circle cx="176" cy="120" r="4" fill="#faf7ee" />
        <circle cx="110" cy="76" r="8" fill={ACCENT} stroke={ACCENT} />
      </>
    ),
  },
  library: {
    caption: "Fig. — The shelf",
    svg: (
      <>
        <line x1="28" y1="132" x2="192" y2="132" stroke={INK} />
        <rect x="36" y="44" width="16" height="88" />
        <rect x="54" y="58" width="14" height="74" />
        <rect x="70" y="40" width="18" height="92" stroke={ACCENT} />
        <rect x="92" y="52" width="14" height="80" />
        <rect x="108" y="66" width="20" height="66" stroke={FAINT} />
        <rect x="132" y="46" width="15" height="86" />
        <rect x="149" y="60" width="17" height="72" />
        <rect x="168" y="50" width="14" height="82" stroke={FAINT} />
        <line x1="70" y1="60" x2="88" y2="60" stroke={ACCENT} />
      </>
    ),
  },
};

export default function ArchMotif({ name }: { name: MotifName }) {
  const fig = figures[name];
  if (!fig) return null;
  return (
    <figure
      className="rounded-sm border border-line bg-paper-bright p-5"
      aria-hidden
    >
      <svg
        viewBox="0 0 220 150"
        className="h-auto w-full"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {fig.svg}
      </svg>
      <figcaption className="label mt-4 text-slate">{fig.caption}</figcaption>
    </figure>
  );
}
