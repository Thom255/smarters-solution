# Smarter Solution

The website for **Smarter Solution**, the digital technology brand of **Smarters Company Limited**.

> Technology That Makes Life Smarter.

## Tech stack

| Layer      | Choice                                   | Why                                                                 |
| ---------- | ---------------------------------------- | ------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack)       | Server-rendered, SEO-friendly, fast builds, file-based routing       |
| UI         | React 19 + TypeScript                    | Typed, component-driven UI with a strict compiler                   |
| Styling    | Tailwind CSS v4                          | Design tokens in CSS, no config file to maintain, tiny output        |
| Icons      | lucide-react                             | Consistent, tree-shakeable SVG icon set                             |
| Utilities  | clsx + tailwind-merge (`cn()`)            | Conditional class names without Tailwind conflicts                  |
| Fonts      | Sora (display) + Inter (body)            | `next/font` self-hosting, no layout shift, no third-party requests  |

No backend, database or external API is used at this stage — every page is statically rendered.

## Scripts

```bash
npm run dev     # start the dev server on http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint (Next.js core-web-vitals + TypeScript)
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx        # root layout: fonts, SEO metadata, header + footer
│   ├── page.tsx          # home page
│   ├── not-found.tsx     # branded 404
│   ├── robots.ts         # /robots.txt
│   ├── sitemap.ts        # /sitemap.xml
│   └── globals.css       # design tokens, base styles, custom utilities
├── components/
│   ├── layout/           # logo, site header, site footer
│   └── ui/               # reusable primitives (button, badge, container, section…)
├── config/
│   ├── site.ts           # brand identity, navigation, contact details
│   └── services.ts       # all ten services with icons and capabilities
└── lib/
    └── utils.ts          # cn() class merge helper
```

## Design system

All tokens live in `src/app/globals.css` under `@theme`:

- **Brand** — `brand-50…950` (electric indigo) for primary actions and accents.
- **Accent** — `accent-*` (cyan) for highlights and gradient endings.
- **Ink** — `ink-50…950` (deep navy) for text, borders and dark surfaces.
- **Utility classes** — `text-gradient`, `bg-grid`, `bg-grid-invert`, `mask-fade-bottom`.
- **Motion** — `animate-fade-up`, `animate-float`, `animate-pulse-soft`; all animations respect `prefers-reduced-motion`.

Use the primitives in `src/components/ui` rather than repeating utility strings.

## Configuration

Update these before launch:

1. `src/config/site.ts` — canonical URL, contact email, location, navigation labels.
2. `NEXT_PUBLIC_SITE_URL` — set in the hosting environment so metadata, `robots.txt` and `sitemap.xml` use the real domain.

## Roadmap

1. **Foundation** — stack, tokens, layout shell, primitives. ✅
2. Home page sections: services, why us, process, work, about, contact CTA.
3. Services pages and individual service detail routes.
4. Portfolio / case studies, about page, contact form.
5. Polish: OG images, analytics, performance and accessibility audit.
