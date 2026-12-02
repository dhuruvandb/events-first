# Capital Governance Forum UAE — Landing Page

Executive, invitation-only event landing page for the **Capital Governance Forum UAE**, hosted by
IFS Copperleaf. Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

All non-route modules are co-located in `app/`:

- `app/page.tsx` — section composition inside the invitation provider
- `app/event-content.ts` — single source of truth for event copy, speakers, agenda, contact and the
  co-host flag
- `app/*-section.tsx`, `app/site-header.tsx`, `app/site-footer.tsx` — page sections
- `app/invitation-*.tsx` — modal provider, form and CTA button
- `app/globals.css` — brand tokens (`midnight`, `accent`, `mist`, `graphite`, `muted`) and base styles

## Invitation form

The registration destination is not final yet. The form posts JSON to
`NEXT_PUBLIC_INVITATION_ENDPOINT` when that variable is set:

```bash
# .env.local
NEXT_PUBLIC_INVITATION_ENDPOINT=https://example.com/invitations
```

While it is unset, submitting shows a fallback panel that composes a pre-filled `mailto:` to the
events contact rather than pretending the request was captured.

## Brand assets

- The IFS Copperleaf wordmark in `app/brand-logo.tsx` is code-drawn. Replace it with the official
  lockup when available.
- Speaker headshots fall back to monogram avatars; add an `image` path to any speaker in
  `app/event-content.ts` to use a photo.
- The co-host slot is controlled by `partner.enabled` in `app/event-content.ts`.

## Typography

Inter is loaded through `next/font/google` (weights 200/400/500 via the variable axis). The CSS
fallback chain is `"Aptos", ui-sans-serif, system-ui, …`, so an offline build can drop `next/font`
without changing the layout.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint

