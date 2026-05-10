# Muscle Mint — Marketing Website (PRD)

## Original Problem Statement
Build a modern, premium, responsive marketing website (NOT e-commerce) for **Muscle Mint**, a local supplement & fitness nutrition store in Nashik. Theme: black / white / grey / neon green per brand logo. Owner: Shivam Nagre. Phone: 8668694153. Address: Shop No. 3, Gaurav Complex, Shiv Shakti Nagar, Jail Road, Nashik.

## Architecture
- **Frontend:** React 19 + Tailwind, single-page (`/`) at `/app/frontend/src/pages/MuscleMint.jsx`. Fonts: Bebas Neue + Manrope. Icons: lucide-react. Toasts: sonner.
- **Backend:** FastAPI + Motor/MongoDB. Endpoints: `GET /api/`, `POST /api/contact`, `GET /api/contact`, status-check legacy.
- **DB collections:** `contacts`, `status_checks`.

## User Personas
- Local lifters / gym goers in Nashik browsing on mobile, looking for genuine supplements + a way to call/WhatsApp/visit the store.
- Walk-in customers verifying authenticity & directions before visiting.

## Core Requirements (Static)
- Sections: Navbar, Hero, Marquee, About, Categories (7), Why Us (6), Gallery, Instagram Reel embed, Contact (phone/WhatsApp/map/callback form), Footer, floating WhatsApp.
- Brand assets: provided logo + owner photo + 3 shop interior images.
- Theme: solid #0A0A0A bg, neon #A3E635 accent, sharp edges.

## Implemented (2026-05-10)
- Backend `/api/contact` POST/GET with validation, MongoDB persistence (UUID id, ISO datetime).
- Full marketing site: navbar w/ smooth-scroll + mobile menu, hero w/ stats, animated marquee, owner About, 7-category bento grid, 6-card Why-Us, 4-tile gallery bento (uses uploaded shop images), Instagram reel embed (DWG64oXkQyC), Contact w/ tel:, wa.me, embedded Google Maps + callback form, footer w/ socials & timings, floating WhatsApp button.
- All data-testids in place; testing agent: 100% backend + 100% frontend pass.

## Backlog
- **P1:** Add admin auth to `GET /api/contact` (currently public — leaks lead PII).
- **P2:** Split `MuscleMint.jsx` into per-section components (file is ~750 lines).
- **P2:** Migrate FastAPI `on_event('shutdown')` to lifespan handler.
- **P2:** Tighten Google Maps iframe filter for better attribution legibility.
- **P3:** Add testimonials/reviews carousel; add per-category detail pages or deep-link to WhatsApp pre-filled message per category.
- **P3:** SEO meta tags + Open Graph image; schema.org `LocalBusiness` JSON-LD for Google.
