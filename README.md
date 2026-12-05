# MS Web Solution – Website (Frontend)

Agency website with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · framer-motion · lucide-react**.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # all pages are statically pre-rendered
npm start
```

## Pages

| Route | Notes |
|---|---|
| `/` | Hero, stats, services, tech stack, products, why-us, portfolio, testimonials, CTA |
| `/about`, `/contact` | |
| `/services/{web-development,ui-ux-design,graphics-design,software-development,video-editing,digital-marketing}` | Shared service section components + per-page content in `src/data/services` |
| `/products/{ecommerce,custom-website,custom-ecommerce,ai-chatbot,landing-page,ecommerce-saas}` | Catalogue in `src/data/products/catalog.ts`; new products use `ProductPageTemplate` + a content file in `src/data/products/` |
| `/ecommerce-dokan` | Bangla landing page, own chrome (`(landing)` route group) |
| `/portfolio`, `/portfolio/[slug]` | SSG via `generateStaticParams` |
| `/book-call` | Multi-step booking with calendar |
| `/privacy-policy`, `/terms-of-service` | Shared legal layout |

## Structure

See [CONVENTIONS.md](CONVENTIONS.md) for the full folder layout and coding rules. In short:

- `src/app` – thin route files (metadata + section composition)
- `src/components/{ui,layout,shared,sections/<page>}` – primitives → chrome → reusable blocks → page sections
- `src/config` – site settings (contact info, socials) and navigation
- `src/data` – page content and **placeholder data** for DB-backed content
- `src/types/content.ts` – content models (mirror the original DB tables)

## Backend hand-off

Everything that will come from the backend/dashboard is isolated:

- **Content getters** in `src/data/*.ts` (`getPortfolioProjects`, `getTestimonials`,
  `getTrustedLogos`, `getSiteStats`, `getPricingPlans`) – currently return placeholder data; swap for API calls.
- **Site settings** in `src/config/site.ts` (`siteSettings`) – email, phone, WhatsApp, socials, office hours.
- **Forms** (contact, book-call, newsletter, dokan) – client-side validation + simulated submit, marked `TODO(backend)`.
