<p align="center">
  <img src="app/icon.svg" alt="RealGarden logo" width="96" height="96">
</p>

<h1 align="center">RealGarden</h1>

<p align="center">
  <strong>A beautiful Florida garden of your own: planned, watched and looked after.</strong>
</p>

<p align="center">
  <a href="https://real-garden.vercel.app/"><strong>🌐 Live demo</strong></a> ·
  <a href="https://www.mlh.com/events/hackjam-26/submissions"><strong>🏆 Winner of Best Use of The Google Gemini API, MLH HackJam 2026</strong></a>
</p>

---

## About

RealGarden helps everyday people in Florida, from first-time homeowners to apartment renters with a balcony, grow a
garden that thrives. 

**You pick a gardening style (butterfly garden, salad bed, herbs, fruit, or a balcony of pots) and Pin your address on the Florida map**
and RealGarden then:

1. **Picks the plants** that fit your hardiness zone, region, sun, soil and salt exposure, with Florida natives first and invasive plants never shown.
2. **Shows the garden growing**: a drag-and-drop layout, bloom colors month by month, and growth over 10 years.
3. **Tells you what to buy**: plant counts, bags of soil and mulch.
4. **Looks after it with you**: a short "This week" care list, live weather alerts that turn into checklists, and a Garden AI assistant that knows your garden.

RealGarden won **MLH HackJam 2026**. See the [submission page](https://www.mlh.com/events/hackjam-26/submissions).

## Features

### Plan
- **Garden Starter**: pin your address on a Florida map, choose one or more garden styles, and get a starting layout.
- **Plant recommendations by location** using USDA hardiness zone, Florida region, sun, soil, space and salt tolerance, with a reason for each pick.
- **Native-first catalog** of Florida natives, ornamentals, vegetables and herbs. Search for a non-native and you get a native alternative.
- **Soil profile** from the USDA Soil Survey (e.g. "sandy, drains fast → use a raised bed").
- **Balcony mode**: models sun hours from the balcony's facing and overhang, then gives pot sizes, a watering plan and a weight estimate.

### Design
- **Design studio**: drag-and-drop canvas, a bed-fill tool with plant spacing, one-click themed templates, and crowding and shade warnings.
- **Colors and Timeline**: see what blooms each month, color-harmony partners, and plant growth over 10 years.
- **3D plant inspector** (WebGL) with a scale stake, and a 2D fallback.

### Shop and care
- **Shopping list** with quantities of plants, soil and mulch.
- **Planting and care calendar**: works back from a harvest date and follows local summer fertilizer bans.
- **"This week" care list**: water, skip (rain is coming), protect from cold.

### Watch
- **Real-time weather alerts** from the National Weather Service and nearby tropical storms from the National Hurricane Center. Each alert creates tasks right away, appears in a site-wide banner and is sent as a **Web Push notification**.
- **Photo check-ins**: plant identification and problem diagnosis from a photo.
- **Community map** of nearby plant-problem reports, to spot disease clusters early.

### Ask
- **Garden AI assistant** (Gemini) on every page. It answers questions about *your* garden's plants, weather, alerts and tasks, accepts photos, and proposes tasks or plants that you confirm before anything changes.

### Sustainable
- **Impact tracking**: water saved compared with a lawn, months in bloom and a pollinator score.

## Tech stack

**Languages:** TypeScript, SQL (PostgreSQL), CSS (Tailwind), Markdown prompt templates

| Area | Tools |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack), [React 19](https://react.dev) |
| UI | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com), [Lucide](https://lucide.dev) icons |
| Canvas, 3D and charts | [Konva](https://konvajs.org) / react-konva, [Three.js](https://threejs.org) + React Three Fiber / Drei, [Recharts](https://recharts.org) |
| Maps | [Leaflet](https://leafletjs.com) / react-leaflet with [OpenStreetMap](https://www.openstreetmap.org) tiles |
| State and validation | [Zustand](https://zustand.docs.pmnd.rs), [Zod](https://zod.dev) |
| Database | [PostgreSQL on Supabase](https://supabase.com), [Prisma 7](https://www.prisma.io) ORM |
| Realtime and storage | Supabase Realtime (alert banner), Supabase Storage (check-in photos) |
| Notifications | Web Push (VAPID) with a service worker |
| AI | [Google Gemini](https://ai.google.dev) via `@google/genai` (assistant, diagnosis, suggestions) |
| Testing and quality | [Vitest](https://vitest.dev), ESLint, TypeScript |
| Hosting and jobs | [Vercel](https://vercel.com), GitHub Actions (monthly alert check) |

### External APIs and data sources

| Source | Used for |
|---|---|
| [National Weather Service API](https://www.weather.gov/documentation/services-web-api) | Active weather alerts and forecasts |
| [Open-Meteo](https://open-meteo.com) | Forecasts, weather history and evapotranspiration for watering |
| [NOAA National Hurricane Center](https://www.nhc.noaa.gov) | Active tropical storms near the garden |
| [USDA Soil Survey (SDM)](https://sdmdataaccess.sc.egov.usda.gov) | Soil type at the garden's location |
| [phzmapi.org](https://phzmapi.org) | USDA plant hardiness zone by ZIP code |
| [Pl@ntNet](https://my.plantnet.org) | Plant identification from photos |
| [Google Gemini](https://ai.google.dev) | Garden AI chat, photo diagnosis, plant suggestions |
| [Permapeople](https://permapeople.org) | Plant size, light and water data (CC BY-SA 4.0) |
| [UF/IFAS Extension](https://sfyl.ifas.ufl.edu) | Florida planting guidance used for the catalog |

## Getting started

**Prerequisites:** Node.js 20+ and a PostgreSQL database (Supabase, or Prisma's local server).

```bash
git clone https://github.com/hoacacao07/RealGarden.git
cd RealGarden
cp .env.example .env        # fill in the values below
npm install                 # also runs `prisma generate`
npm run db:setup            # migrations + seed data (plants and demo gardens); safe to re-run
npm run dev                 # http://localhost:3000
```

No Supabase project yet? Run `npm run db:local` to start Prisma's local Postgres. Put the URL it prints in both
`DATABASE_URL` and `DIRECT_URL`, then run `npm run db:setup`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | `prisma generate` + production build |
| `npm test` | Run the engine tests (Vitest) |
| `npm run lint` | Run ESLint |
| `npm run db:setup` | Apply migrations and seed the database |
| `npm run fetch-scenarios` | Re-download the bundled Tampa weather scenarios |

### Environment variables

| Variable | Purpose |
|---|---|
| `DEMO_MODE` | `true` uses saved API responses in `data/fixtures/`; `false` makes live calls and falls back to fixtures on error |
| `DATABASE_URL`, `DIRECT_URL` | Supabase pooled (port 6543, `?pgbouncer=true`) and direct (port 5432) connections |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Photo storage (bucket `checkins`); the service key is server-only |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional realtime alert banner (falls back to polling) |
| `CRON_SECRET` | Protects `/api/cron/check-alerts` |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Web Push (`npx web-push generate-vapid-keys`) |
| `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_MODEL_LITE` | Garden AI and photo diagnosis |
| `PLANTNET_API_KEY`, `PLANTNET_PROJECT` | Plant identification |
| `NWS_USER_AGENT` | Required by api.weather.gov |
| `DEMO_RESET_TOKEN` | Protects `POST /api/demo/reset` |

### Deploying

1. Create a Supabase project and a public-read Storage bucket named `checkins`.
2. Run `npm run db:setup` once against the Supabase database.
3. Import the repository into Vercel, add the environment variables and deploy.
4. Under **GitHub → Settings → Secrets and variables → Actions**, add the repository secrets `APP_URL` (the deployed URL) and `CRON_SECRET` (the same value as on Vercel). The `check-alerts` workflow then calls the alert checker once a month (on the 1st, 12:00 UTC), and you can run it by hand from the Actions tab.

## Project structure

```
app/            Next.js routes: landing, /start, /design, /garden/[id]/..., /plants, /map, API routes
components/     UI: garden canvas, balcony, 3D inspector, alerts, assistant, dashboard
lib/engine/     Recommendation, water, sun position, spacing and bloom models (unit tested)
lib/ai/         Gemini client, assistant tools and prompts
lib/clients/    Weather, soil, hardiness zone and plant-ID API clients
prisma/         Database schema, migrations and seed
data/           Plant catalog, demo gardens, weather scenarios and API fixtures
prompts/        Prompt templates for Gemini
tests/          Vitest suites
```

## Limitations

- **No accounts.** Every garden has a shareable link, and anyone with the link can view and edit it.
- **Plant data needs checking.** Florida plant details are marked unverified until they are checked against UF/IFAS Extension and the Florida Native Plant Society.
- **Predictions are estimates.** Confirm plant problems with your local UF/IFAS Extension office, and follow official instructions in a weather emergency.
- Florida region is taken from latitude, and growing-degree-day bloom predictions use Tampa climate normals only.

## Credits

Plant information from [Permapeople.org](https://permapeople.org), licensed under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Weather from the National Weather Service and
Open-Meteo. Map tiles © OpenStreetMap contributors.
