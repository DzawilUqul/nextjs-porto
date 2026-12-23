# Portfolio

Next.js 14 (App Router), TypeScript and Tailwind. Content is edited at `/admin` and stored in Supabase. Without Supabase the site shows the built-in content from `src/data` and `src/lib/defaults.ts`.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm run typecheck`, `npm run lint` | Checks |
| `npm run seed` | Uploads built-in sections that Supabase does not have yet |
| `npm run seed -- --fill` | Lists new fields that are still empty in Supabase. Add `--write` to fill them |
| `npm run seed -- --new` | Lists built-in projects and jobs that Supabase does not have. Add `--write` to add them |
| `npm run assets` | Updates the picture list for the admin. Runs by itself before `dev` and `build` |

## Where things are

| Path | What it holds |
| --- | --- |
| `src/app/(site)` | Public pages: home, works, journey and their detail pages |
| `src/app/admin` | Admin pages |
| `src/lib/schemas.ts` | Every admin form. Add a field here and the form shows it |
| `src/lib/validate.ts` | Rules checked in the form and again on the server |
| `src/lib/article.ts` | Turns any entry into a detail page. The admin preview uses it too |
| `src/lib/motifs.ts` | The knitted pattern for each kind of work |
| `src/components/knit` | Draws the patterns |

## Pictures

Put files in `public/assets` and deploy. The admin then offers them under "Choose". A project without a picture gets a knitted cover, based on its first kind of work.

## Live addresses

This repository is public, so never put an internal address in `src/data`. Set `isLive: true` there instead. Add the address itself in the admin, where it stays private unless "Show the live address to visitors" is ticked.
