# MS Web Solution – Frontend Conventions

Next.js 15 (App Router) · TypeScript · Tailwind CSS v3 · framer-motion · lucide-react.

## Folder structure

```
src/
  app/
    layout.tsx               Root layout (fonts, global metadata, JSON-LD)
    (site)/layout.tsx        Wraps pages with Navbar + Footer + FloatingContact
    (site)/<route>/page.tsx  Public pages (thin: metadata + section composition)
    (landing)/…              Pages WITHOUT the standard chrome (e.g. /ecommerce-dokan)
  components/
    ui/                      Generic primitives (Button, Input, Textarea, Label, …)
    layout/                  Navbar, Footer, FloatingContact, SiteShell
    shared/                  Cross-page building blocks (Reveal, motion re-exports, CTASection, …)
    sections/<page>/         Page-specific sections (e.g. sections/home/hero.tsx)
  config/                    site.ts (settings/contact info), navigation.ts
  data/                      Static content + placeholder data for DB-backed content
  lib/                       utils (cn), seo (createMetadata), validation
  types/                     Shared TypeScript models (content.ts)
public/images/               All images (logo.png, logo-white.png, hero-*.jpg, theme-*.webp, tech/*.svg)
```

## Rules

- **Pages are Server Components.** `page.tsx` exports `metadata` via `createMetadata()` from `@/lib/seo`
  and composes section components. Do not render Navbar/Footer in pages – the `(site)` layout does that.
- **Client only where needed.** Add `"use client"` only to components using state, effects, event handlers
  or framer-motion APIs directly. For simple scroll-reveal use `<Reveal>` (`@/components/shared/reveal`) or
  `MotionDiv` etc. from `@/components/shared/motion` inside Server Components.
- **Content as data.** Repeated content (cards, features, FAQs, process steps) lives in typed arrays –
  either at the top of the section file or in `src/data/<page>.ts` when shared.
- **Icons**: import from `lucide-react` by real name.
- **Links**: `next/link`. Buttons that navigate: `<Button asChild><Link href=…>…</Link></Button>`.
- **Images**: `/images/<name>` from `public/`. `next/image` or `<img>` are both fine; keep the original classes.
- **Styling**: copy Tailwind classes from the original exactly; use `cn()` for conditional classes.
  Theme tokens: `bg-accent`, `text-muted-foreground`, `font-heading`, `container` etc. are configured.
- **Contact info / settings**: always from `siteSettings` in `@/config/site` – never hard-code.
- **DB-backed content** (portfolio, testimonials, logos, stats, pricing) uses the types in
  `@/types/content` and placeholder data in `src/data/*`, exposed through async getters
  (e.g. `getPortfolioProjects()`), so the future backend only has to change the getter.
- **Forms**: client-side validation + simulated submit with a `// TODO(backend)` note. No network calls.
