# Jha Jee Photowale Studio

A full-stack photography and cinematography website built with Next.js App Router, TypeScript, PostgreSQL, and Drizzle ORM.

## Configuration

Studio contact information, services, packages, imagery, navigation, optional verified team members, and optional verified testimonials are centralized in `src/lib/studio.ts`.

All currently displayed photographs are clearly labeled editorial inspiration and credited in the gallery. Replace them with approved studio photographs before presenting them as client work. Do not add unverified reviews or team claims.

## Local setup

1. Install dependencies with `npm install`.
2. Set `DATABASE_URL` in `.env` to a PostgreSQL connection string.
3. Apply the schema with `npx drizzle-kit push` (configure `drizzle.config.json` for your database).
4. Run `npm run dev` for development.

## Validation

- `npx next typegen`
- `npm exec tsc -- --noEmit --pretty false`
- `npm run build`
- `node scripts/smoke-test.mjs` with the application running on port 3000. Install Chromium using `npx playwright install chromium` and `npx playwright install-deps chromium` if needed.

## Enquiry flow

`POST /api/enquiries` validates and sanitizes submissions, checks a honeypot, prevents duplicate submission keys, applies per-phone rate limiting, and stores enquiries in PostgreSQL. It returns an enquiry reference, not a booking confirmation. No public endpoint exposes customer information.

Selections and customization options persist in localStorage. The contact form combines selected services and packages into one enquiry. WhatsApp links include the selected services and basic enquiry details.

## Design

The interface uses Cormorant Garamond and Manrope from Google Fonts, Pexels imagery, Framer Motion reveals, and lightweight CSS 3D photographic frames. Reduced-motion preferences and mobile fallbacks are supported.
