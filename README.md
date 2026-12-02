# Harshal Arora — Developer portfolio

An editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Motion. It includes the homepage, work index, four case studies, about, notes, contact, and a custom 404.

## Run locally

Use Node.js 20.9 or newer and pnpm.

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

## Edit content

- `data/profile.ts` — name, wordmark, introduction, location, interests, and availability
- `data/projects.ts` — project details, categories, and case-study sections
- `data/seatlock.ts` — reservation flow, transaction outline, and illustrative SQL
- `data/notes.ts` — archive entries and publication dates. Use a year or an ISO date.
- `data/education.ts` — education timeline
- `data/socials.ts` — contact links and résumé path

Replace the résumé in `public/Harshal_Resume.pdf` and the portrait in `public/portrait-placeholder.svg`. The illustrated project previews live under `public/projects/`. Add verified screenshots to the matching project folder and set the optional screenshot in `data/projects.ts` with its dimensions and alt text.

SeatLock and In My Muse have details to confirm. The SeatLock SQL and screens describe the design reference. The archive labels entries with unconfirmed dates. Verify the availability and Sydney ↔ India copy before publishing.
