# VC Intelligence Interface

A Harmonic-style VC discovery workflow built with Next.js.

## What is shipped

- App shell with sidebar + global search
- `/companies`: searchable/filterable table with sort + pagination + save search
- `/companies/[id]`: profile view with signals timeline, notes, save-to-list, and **live enrichment**
- `/lists`: create/edit lists, remove companies, export CSV/JSON
- `/saved`: saved searches (localStorage)
- Server-side enrichment route (`/api/enrich`) with in-memory cache and Firecrawl scraping

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- CSS (custom tokens/components)
- Firecrawl API for AI scraping/public-page text extraction

## Environment variables

Create `.env.local`:

```bash
FIRECRAWL_API_KEY=fc-xxxxxxxxxxxxxxxx
```

No API keys are exposed to the client. Enrichment runs server-side inside `app/api/enrich/route.ts`.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Enrichment flow (MVP)

1. Open any company profile.
2. Click **Enrich**.
3. Server route scrapes public pages (home/blog/careers/changelog) via Firecrawl.
4. UI displays:
   - Summary
   - What they do bullets
   - Keywords
   - Derived signals
   - Source URLs + timestamps

## Deploy (Vercel preferred)

```bash
npm i -g vercel
vercel
vercel --prod
```

In Vercel project settings, set:

- `FIRECRAWL_API_KEY`

## Notes

- Mock company seed is in `data/companies.ts`.
- Lists, saved searches, notes, and saved companies persist in browser localStorage.
- The enrichment endpoint caches by company website in process memory.
