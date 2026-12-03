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

## Metadata and the share card

`metadataBase` is derived from `NEXT_PUBLIC_SITE_URL`, because Open Graph and Twitter
images must be absolute URLs. Without it Next warns at build time and falls back to
`http://localhost:3000`, which produces a broken preview once deployed.

```bash
NEXT_PUBLIC_SITE_URL=https://your-deployment.example.com
```

After deploying, verify the card with LinkedIn Post Inspector.

## Invitation form

The registration destination is not final yet. The form posts JSON to
`NEXT_PUBLIC_INVITATION_ENDPOINT` when that variable is set:

```bash
# .env.local
NEXT_PUBLIC_INVITATION_ENDPOINT=https://example.com/invitations
```

While it is unset, submitting shows a fallback panel that composes a pre-filled `mailto:` to the
events contact rather than pretending the request was captured.

## AI feature: capital planning maturity check

The `#maturity` section runs an eight-question self-assessment across the planning areas covered at
the forum and returns an indicative maturity stage, a per-area profile, the three gaps worth
prioritising, and a personalised agenda recommendation.

It is deliberately split so the feature can never be wrong or unavailable:

- [`app/maturity-model.ts`](./app/maturity-model.ts) — questions, scoring and the deterministic
  narrative. Pure functions, no I/O. **Scores are only ever computed here**, from the answers.
- [`app/maturity-actions.ts`](./app/maturity-actions.ts) — a server action that asks a model to
  rewrite the narrative and suggest three next steps. It returns `null` when no key is configured
  or the call fails, and the UI keeps the deterministic text it already rendered.
- [`app/maturity-section.tsx`](./app/maturity-section.tsx) — the client-side flow: intro → eight
  questions → profile. Stage, ladder and area scores are computed locally and render instantly.
  When a model key is configured, the summary shows a loading placeholder and swaps in the model
  narrative once; without one, the deterministic summary is final. The key is detected on the
  server and passed down as `aiEnabled`, so the client never shows a pointless spinner.

Enable the model-backed narrative with any OpenAI-compatible endpoint. DeepSeek is the
default (see `.env.local`):

```bash
# .env.local
AI_API_KEY=sk-...                          # DeepSeek key
AI_BASE_URL=https://api.deepseek.com/v1    # any OpenAI-compatible base URL
AI_MODEL=deepseek-chat                     # supports JSON output mode
```

For OpenAI instead:

```bash
AI_API_KEY=sk-...
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

`OPENAI_API_KEY`, `OPENAI_BASE_URL` and `OPENAI_MODEL` are still read as fallbacks if the
`AI_*` names are absent. Keys are read server-side only, in a server action — never exposed to
the browser. Without them the feature is fully functional, so a reviewer can run it cold.

> Answers are used to generate the profile and are not persisted. The assessment is indicative and
> says so in the UI.

## Brand assets

Assets live in `public/`:

| File | Notes |
| --- | --- |
| `ifs-copper-leaf.png` | Official full-colour lockup. The header and footer are midnight, and the mark is purple, so `Logo` renders it on a white plate (`tone="light"`). A reversed/white SVG would let us drop the plate. |
| `andy-sutherland.jpeg`, `dylan-behrmann.jpeg`, `brad-hocking.jpeg` | Square-ish speaker portraits. The avatar uses `object-cover object-top`, so a top-anchored square crop keeps the full head and trims the shoulders — the correct framing for a circular avatar. Portrait sources need headroom above the head, which these have. |

Replacing a portrait **in place** (same filename) requires two steps, because both the Next image
optimiser and the browser cache by URL:

1. Bump `PORTRAIT_VERSION` in `app/speakers-section.tsx`.
2. Update the matching `images.localPatterns` entry in `next.config.ts` to the same `?v=` value —
   Next rejects unlisted query strings on local images, and that must match exactly.

Adding a **new** portrait also needs a `localPatterns` entry for its pathname. Restart the dev
server after changing `next.config.ts`.
| `image.png` | Social share card (1200 × 630 target). Midnight field, violet sunburst, event title, date and location. Referenced from `openGraph` and `twitter` metadata in `app/layout.tsx`. |

To use a different photo, replace the file in `public/` and update the `image` path for that
speaker in `app/event-content.ts`. Any speaker without an `image` automatically falls back to a
monogram avatar.

The co-host slot is controlled by `partner.enabled` in `app/event-content.ts`.

## Typography

Inter is loaded through `next/font/google` (weights 200/400/500 via the variable axis). The CSS
fallback chain is `"Aptos", ui-sans-serif, system-ui, …`, so an offline build can drop `next/font`
without changing the layout.

## Deploying

The app is a standard Next.js App Router project and deploys to Vercel with no extra
configuration. It is **not** eligible for `output: "export"` — the maturity check uses a
Server Action to call the model, so it needs a Node runtime.

1. Import the repository at [vercel.com/new](https://vercel.com/new). The framework preset,
   build command and output directory are detected automatically.
2. Add the environment variables from `.env.example` under **Settings → Environment Variables**,
   scoped to Production *and* Preview:

   | Variable | Required | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | yes | Deployed origin, no trailing slash. Drives `metadataBase`. |
   | `AI_API_KEY` | no | Without it the maturity check uses the deterministic narrative. |
   | `AI_BASE_URL` | no | Defaults to DeepSeek; must include `/v1`. |
   | `AI_MODEL` | no | Defaults to `deepseek-chat`. |
   | `NEXT_PUBLIC_INVITATION_ENDPOINT` | no | While unset, the form falls back to a mailto. |

3. On the first deploy the domain is not yet known, so leave `NEXT_PUBLIC_SITE_URL` empty or
   set it to the assigned `*.vercel.app` origin, then **redeploy** once you know it. Social
   share images resolve against this value, so a stale value breaks link previews.

`aiEnabled` is resolved at build time, so changing `AI_API_KEY` requires a redeploy rather than
just a restart.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint

