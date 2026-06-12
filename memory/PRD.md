# Ugly Duckling Growth — Landing Page

## Original problem statement
Premium, fast, mobile-first marketing landing page for a local-business growth agency named **Ugly Duckling Growth**. The single goal is to convert local business owners into booked free "Growth Audit" calls or WhatsApp enquiries. Brand-new business, no real testimonials/clients. Strict design system, exact copy must be used verbatim, no lifestyle/stock photography, no price table, gold accent reserved for CTAs only, Bone background (never pure white).

## User choices captured
- Audit form: save to MongoDB **+ email notification** (Resend) — currently in graceful-skip mode (no `RESEND_API_KEY` set yet). Submission saves either way.
- WhatsApp number: placeholder `15550000000` in `frontend/src/lib/contact.js`.
- Contact email: placeholder `hello@uglyducklinggrowth.com`.
- Brand mark: gold-line swan in hero, solid-gold-on-emerald badge in header/footer.
- Routing: multi-page React Router (`/`, `/services`, `/about`, `/contact`).

## Architecture
- **Backend** — FastAPI + MongoDB (Motor). Endpoints under `/api`:
  - `GET /api/health` — health + email-config status.
  - `POST /api/audit-submissions` — saves form, attempts Resend email if configured.
  - `GET /api/audit-submissions` — list (no auth — internal/agency use; secure later).
- **Frontend** — React 19, React Router, Tailwind, Shadcn UI, Lucide icons, Sonner toasts.
  - Pages: `Home`, `Services`, `About`, `Contact` (audit form).
  - Shared shell: sticky `Header` (collapses on scroll), `Footer`, floating WhatsApp, mobile sticky CTA bar, gold scroll-progress bar.
  - Motion: `Reveal` component (Intersection-Observer fade-up with stagger); respects `prefers-reduced-motion`.

## Design tokens
- Colors: Ink #1A1714, Forest #143F31, Emerald #1F6F54, Bone #F7F3EC, Paper #FDFCFA, Swan Gold #C9A24B, Gold Deep #A8822F, Stone #6B6258, Sand #E4DCCD, Success #3FA776.
- Fonts: Fraunces (display) + Inter (body) via Google Fonts.

## What's implemented (2026-06-12)
- All 10 homepage sections (Hero → Final CTA), copy verbatim.
- Services page with 7 service blocks (benefit → kills → includes → result → CTA).
- About page with founder note + photo placeholder slot.
- Contact page with 5-step audit form + delightful success state.
- Sticky header with scroll collapse, floating WhatsApp, mobile sticky bar, scroll-progress bar.
- Backend audit submission endpoint with graceful Resend fallback.
- Hidden `<SelectedWork />` component built and ready to switch on when real client work exists.

## Backlog
- P0: nothing blocking — site is launch-ready.
- P1: Provide real WhatsApp number + contact email + Resend API key (update `frontend/src/lib/contact.js` and `backend/.env`).
- P1: Replace `data-slot="work-mockup"` placeholder with real screenshot once first client launches.
- P1: Replace `data-slot="founder-photo"` placeholder with real founder photo.
- P2: Subtle parallax on hero background.
- P2: Add LocalBusiness/Service JSON-LD schema once real address/region is finalised.
- P2: Admin view for `/api/audit-submissions` (currently public — protect when ready).
- P2: Switch on `<SelectedWork />` from `Home.jsx` once the first real portfolio entry exists.

## Next tasks
1. Collect Resend API key + notification email and wire them into `backend/.env`.
2. Supply real WhatsApp number and contact email.
3. Add real founder photo + first client screenshot.
EOF
