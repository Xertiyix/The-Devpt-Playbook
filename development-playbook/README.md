# The Development Playbook

A field-guide website for **The Development Playbook** — a thought-leadership and digital-products platform founded by **Raphael Mwito** (architect, CFA charterholder, real estate executive, AI practitioner, Nairobi). It teaches professionals how real estate is conceived, financed, underwritten, delivered, and operated — across development, capital, architecture, urban growth, and AI.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**. No backend required; content lives in type-safe local data files. The codebase is structured so it can later connect to a CMS, Stripe, ConvertKit/Mailchimp, or Supabase.

---

## Run it locally

Requires **Node.js 18.18+** (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # next lint
```

---

## Project structure

```
src/
├─ app/                     # App Router pages (one folder per route)
│  ├─ layout.tsx            # Root layout: fonts, <Header>, <Footer>, SEO + Open Graph
│  ├─ page.tsx              # Home
│  ├─ globals.css           # Tailwind layers + brand CSS (.label, .grid-lines, focus ring)
│  ├─ about/                # About
│  ├─ essays/               # Essays archive (+ EssaysIndex filter, [slug] detail)
│  ├─ playbooks/            # Playbooks
│  ├─ tools/                # Tools & calculators
│  ├─ products/             # Digital products store preview
│  ├─ case-studies/         # Case studies (+ [slug] detail)
│  ├─ newsletter/           # The Development Brief signup
│  ├─ contact/              # Contact (+ ContactForm)
│  ├─ not-found.tsx         # 404
│  ├─ robots.ts             # robots.txt
│  └─ sitemap.ts            # sitemap.xml
├─ components/              # Reusable UI
│  ├─ Header.tsx  Footer.tsx  Hero.tsx  SectionHeader.tsx  PageIntro.tsx
│  ├─ EssayCard.tsx  ToolCard.tsx  ProductCard.tsx  CaseStudyCard.tsx
│  ├─ PillarCard.tsx  CTASection.tsx  FounderCard.tsx  NewsletterSignup.tsx
├─ data/                    # Type-safe content (edit these to change the site)
│  ├─ essays.ts  tools.ts  products.ts  caseStudies.ts  playbooks.ts  pillars.ts
│  └─ site.ts               # Site name, founder, navigation, footer, social, newsletter
└─ lib/
   ├─ types.ts              # Content type definitions
   └─ format.ts             # Date formatting helper
```

---

## Where to edit things

| You want to change… | Edit… |
|---|---|
| **Essays, tools, products, case studies, playbooks, pillars** | the matching file in `src/data/` |
| **Site name, founder bio, newsletter copy, social links** | `src/data/site.ts` |
| **Navigation menu** | `nav` in `src/data/site.ts` (Header reads it automatically) |
| **Footer links** | `footerLinks` in `src/data/site.ts` |
| **Colors** | `theme.extend.colors` in `tailwind.config.ts` |
| **Fonts** | `src/app/layout.tsx` (`next/font`) + `fontFamily` in `tailwind.config.ts` |
| **SEO / Open Graph defaults** | `metadata` in `src/app/layout.tsx` (and `site.url`) |
| **Essay / case-study full body** | `src/app/essays/[slug]/page.tsx` and `src/app/case-studies/[slug]/page.tsx` |

### Brand tokens (already wired)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#f4efe3` | Warm off-white background |
| `paper-bright` | `#faf7ee` | Card / surface |
| `ink` | `#15191f` | Primary text |
| `ink-soft` | `#2d333d` | Secondary text |
| `slate` | `#4a5364` | Captions / body grey |
| `terracotta` | `#b84a2d` | Primary accent |
| `terracotta-soft` | `#d87a5f` | Hover / lighter accent |
| `ochre` | `#a88b47` | Detail |
| `line` | `#ebe4d2` | Hairlines / soft grid |

Fonts: **Fraunces** (serif headings), **IBM Plex Sans** (body), **IBM Plex Mono** (labels/figures) — loaded via `next/font/google`, no network call at runtime.

---

## Future integrations (prepared, not yet wired)

The interactive pieces are isolated client components with a clear `handleSubmit` to replace:

- **Newsletter** — `src/components/NewsletterSignup.tsx`. Swap the local `handleSubmit` for a ConvertKit / Mailchimp form action or an API route.
- **Contact form** — `src/app/contact/ContactForm.tsx`. Point at an email service, form endpoint, or Supabase insert.
- **Products / checkout** — `src/data/products.ts` carries a display `price`. Replace with Stripe price IDs and add a checkout route + the "Get template" button handler in `src/components/ProductCard.tsx`.
- **Essays / case studies** — currently file-based. Swap the `src/data/*` reads for a CMS or MDX loader; the `[slug]` routes already use `generateStaticParams` and `generateMetadata`.

---

## Deployment (Vercel)

This project imports into Vercel with no configuration — Vercel detects Next.js and fills in the build settings automatically.

**1. Put it in a Git repo and push to GitHub**

```bash
cd development-playbook
git init
git add .
git commit -m "The Development Playbook"
git branch -M main
git remote add origin https://github.com/<you>/development-playbook.git
git push -u origin main
```

(`node_modules` and `.next` are already gitignored, so only source is pushed.)

**2. Import to Vercel**

- Go to https://vercel.com and sign in (GitHub login is easiest).
- **Add New → Project**, then import the `development-playbook` repo.
- Leave the auto-detected settings as-is — Framework: **Next.js**, Build Command: `next build`, Install: `npm install`, Output: handled by Next. No environment variables are needed.
- Click **Deploy**. You get a live `https://<project>.vercel.app` URL in about a minute.

**3. Add your custom domain**

- Project → **Settings → Domains** → add `thedevelopmentplaybook.com`.
- Vercel shows the DNS records to set at your registrar (an `A` record, or a `CNAME` for `www`). Once DNS propagates, HTTPS is provisioned automatically.

**4. One required edit before (or right after) deploy**

Set `site.url` in `src/data/site.ts` to your real domain. It drives the canonical tags, Open Graph metadata, `sitemap.xml`, and `robots.txt`:

```ts
url: "https://thedevelopmentplaybook.com",
```

Commit and push — every push to `main` redeploys automatically, and pull requests get their own preview URLs.

### Deployment (Netlify)

Netlify runs Next.js natively via its Next Runtime — no static export required. A `netlify.toml` is committed for full-runtime mode, so import is zero-click:

1. Push the repo to GitHub (see the Vercel steps above).
2. On https://netlify.com: **Add new site → Import an existing project** → pick the repo.
3. Netlify reads `netlify.toml` — build command `next build`, Node 20, and the `@netlify/plugin-nextjs` plugin are already set. Accept and **Deploy**.
4. Add your domain under **Domain management** and set the DNS records Netlify shows. Pushes to `main` auto-redeploy, with deploy previews on pull requests.

As with Vercel, set `site.url` in `src/data/site.ts` to your real domain first.

### Other hosts

The site is fully static (no server code, no `next/image`), so it can also be exported to plain HTML for Netlify, Cloudflare Pages, GitHub Pages, or any static host: add `output: "export"` to `next.config.mjs`, run `npm run build`, and upload the generated `out/` folder. Or run it on any Node host with `npm run build && npm run start`. When you later add server features (Stripe checkout, newsletter API, a CMS), prefer Vercel — it runs those natively without extra setup.
