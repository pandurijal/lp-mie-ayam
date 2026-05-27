# AGENTS.md — Mie Ayam Premium Landing Page

## Identity

Single-page landing page for a premium mie ayam restaurant in Yogyakarta. Built with React 18 + TypeScript + Vite 6 + Tailwind CSS 3. No router needed — all sections render directly in `App.tsx`.

## Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | `tsc -b && vite build` — typecheck **before** build. Run both separately if build fails inexplicably. |
| `npm run lint` | ESLint on all files |
| `npm run check` | `tsc -b --noEmit` — type-check only |
| `npm run preview` | Preview production build locally |

## Architecture

- **App.tsx** is the real entrypoint — renders 7 sections in order: Navbar → Hero → Story → Menu → Gallery → Testimonial → Location → Reservation → Footer.
- **Home.tsx** (in `pages/`) is empty and unused. Do not route through it.
- **No React Router** used in practice — `react-router-dom` is a dep but unused. Navigation uses anchor `href="#section"` and `scrollIntoView()`.
- All sections live in `src/components/sections/`, named exports like `export const Hero = () => ...`.
- Layout components in `src/components/layout/` (Navbar, Footer).
- Single reusable UI component: `Button` with 3 variants (`primary|outline|ghost`) and 3 sizes (`sm|md|lg`), uses `forwardRef`.

## Key Dependencies & Usage

| Dependency | How it's used |
|------------|---------------|
| **Supabase** | Reservation form inserts into `reservations` table. Client initialized in `src/lib/supabase.ts`. |
| **Framer Motion** | Scroll-triggered entry animations via `whileInView` + `viewport={{ once: true }}`. Also used for gallery lightbox (AnimatePresence). |
| **react-hook-form** | Reservation form validation & submission. |
| **react-intersection-observer** | Via `useScrollAnimation` hook. |
| **react-masonry-css** | Gallery section masonry layout. |
| **lucide-react** | Icons throughout. |
| **clsx + tailwind-merge** | `cn()` utility in `src/lib/utils.ts` for conditional class merging. |
| **@fontsource** | Playfair Display (serif, for headings) + Inter (sans, for body) imported in `main.tsx`. |

**Note**: `zustand` is in `package.json` but **unused** in any source file. Don't add it without reason.

## Data Layer

- **Supabase project**: `cerszuuknhzmjboqwrgz` — connected via env vars `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- **Reservations table** (Supabase migration at `supabase/migrations/001_create_reservations.sql`):
  - Columns: `id`, `name`, `phone`, `date`, `time`, `guests`, `notes`, `status` (default `'pending'`), `created_at`.
  - **RLS critical**: `anon` can only **INSERT**. Only `authenticated` (admin) can SELECT or UPDATE. Agent cannot read reservations via anon key.
- Reservation component (`src/components/sections/Reservation.tsx`) uses `supabase.from('reservations').insert(...)`. No EmailJS or WhatsApp integration is wired up despite being in the docs/PRD — only Supabase insert.

## Design System

Defined in `tailwind.config.js`:

- **Colors**: `primary.gold` (#D4AF37), `primary.cream` (#F5F5DC), `primary.maroon` (#800020), `secondary.black` (#1C1C1C), `secondary.white` (#FAFAFA).
- **Fonts**: `font-serif` → Playfair Display (headings), `font-sans` → Inter (body).
- **Dark mode**: Always on via `darkMode: "class"` — site is dark-themed by default. `useTheme` hook in `src/hooks/` manages `localStorage` persistence but the site is always in dark variant.
- **Global base styles**: `body` uses `bg-secondary-black text-secondary-white font-sans antialiased`; all `h1-h6` inherit `font-serif`; `html` has `scroll-behavior: smooth`.
- **Container**: Tailwind `container` is centered with `padding: 2rem`; `2xl` max width is `1400px`. Most sections still add `px-4` on top of container usage.
- **Custom animation**: `animate-fade-in` keyframe (fadeIn).
- **Buttons**: Reusable `Button` uses `rounded-lg`, `font-medium`, `transition-all duration-300`, gold focus ring, and three variants: `primary` (gold fill), `outline` (gold border), `ghost` (text-only). Sizes are `sm|md|lg`.
- **Section headings**: Standard pattern is a gold uppercase eyebrow label with wide tracking, followed by a large serif title using `text-primary-cream` and one italicized gold accent word.
- **Surface style**: Content cards and panels typically use dark translucent surfaces like `bg-white/5`, subtle borders such as `border-white/10` or `border-primary-gold/20`, rounded corners (`rounded-xl` or `rounded-2xl`), and soft hover transitions.
- **Imagery**: Hero and gallery/menu visuals rely on full-bleed external Unsplash images with dark overlays, `object-cover`, and gentle zoom-on-hover interactions.
- **Forms**: Inputs/selects/textarea use the same dark glass style: `bg-white/5`, `border-white/10`, `rounded-lg`, and gold focus states via `focus:border-primary-gold` plus `focus:ring-primary-gold`.

## Conventions & Gotchas

- **Use `@/` path alias** — maps to `./src/*` via both tsconfig paths and `vite-tsconfig-paths` plugin.
- **postcss.config.js** has a 3-line warning: "DON'T EDIT THIS FILE". Respect it.
- **Sourcemaps** are `hidden` in production build (`vite.config.ts`). Errors in prod won't show source paths to users but sourcemaps exist.
- **All images** are external Unsplash URLs — no local images in `src/assets/images/`.
- **`cn()` utility** from `src/lib/utils.ts` should be used for conditional class merging instead of manual template strings.
- **Section pattern**: Each section is an `<section id="name">` with consistent structure — gold label <h2>, serif heading <h3> with an italic gold word, then content. Follow this when adding new sections.
- **Story section** uses `useScrollAnimation` custom hook (framer-motion controls + intersection-observer). Other sections use inline `whileInView` directly. Either approach is acceptable.
- **Framer Motion `viewport={{ once: true }}`** is used consistently — animations play once on scroll into view, not on every scroll pass.
- **Gallery lightbox**: Uses `AnimatePresence` with a fixed overlay. State is simple `useState<string | null>`.
- **Form success/error**: Reservation shows inline banner, not toast or modal.
- **Trae IDE artifacts**: `.trae/documents/` contains PRD and architecture docs — useful for understanding original intent but may be stale (e.g., mentions EmailJS/WhatsApp not actually wired).

## Build & Deploy

- Build output goes to `dist/` (already present).
- No CI/CD config in repo — deploy manually by uploading `dist/` to any static host.
- `vite-plugin-trae-solo-badge` adds a "built with Trae" badge in production build only (`prodOnly: true`).
