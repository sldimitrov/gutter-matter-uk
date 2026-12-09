# ADR 0001 — Git-based CMS (Sveltia) for client-editable content

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

Stoyan (GutterMatter Ltd, non-technical) wants to update the site himself — gallery projects and photos,
services, page text, contact details, working hours and service areas — instead of messaging the developer
for every change.

Constraints:

- **£0 running cost.** The client already declined a $9/month EmailJS upgrade.
- The site is a static build (vite-react-ssg) with no backend; speed and SEO come from prerendered HTML.
- Editing will mostly happen **on a phone**, on site, right after a job.
- Edits should **go live without developer review**, otherwise the developer stays the bottleneck.
- Hosting, repo and accounts stay with the developer; the client only gets the editing UI.

Before this change all content was hard-coded in TSX files, `src/lib/business.ts`,
`src/gallery/galleryItems.ts`, `src/gallery/galleryImages.ts` and `src/data/googleReviews.ts`.

## Decision

1. **Sveltia CMS** at `/admin`, using the **GitHub backend**. Every save is a commit to `main`.
2. **Content lives in the repo as JSON** under `content/`:
   `settings.json`, `home.json`, `about.json`, and one file per item in `gallery/`, `services/`, `areas/`, `reviews/`.
   Pages read it at build time via `import.meta.glob`, so the site stays fully static.
3. **Every content file is validated with zod at build time.** Invalid content fails the build; the host keeps
   serving the last good deployment, so a bad save can never break the live site.
4. **Uploads are converted to WebP, max 1600 px wide, quality 80** (Sveltia image transformations) and stored in
   `public/assets/uploads/`. Existing gallery photos are recompressed once to the same settings.
5. **Login goes through Sveltia CMS Additions** — this site's own Cloudflare Worker
   (`sveltia-cms-additions-gutter`), separate from other clients'. Editors get a username and password from the
   admin, so the client needs **no GitHub account**; the Worker's GitHub App makes the commits.
6. **Hosting stays on Vercel for now.** Vercel's Hobby plan only deploys commits by the account owner, *except*
   for public repositories ("Collaboration is free for public repositories"). This repo is public, and on
   2026-12-09 a CMS commit authored by `admin@users.noreply.sveltia-cms-additions-gutter…` deployed to
   production normally. **The repo must stay public** (or the project must move to Pro / Cloudflare Pages);
   if CMS saves ever stop deploying, moving to Cloudflare Pages is the fallback.
7. The LocalBusiness JSON-LD is **generated from content** and injected via `<Head>` in the shared layout, so it
   always matches what the client entered. Opening hours are free text, so they are **left out of the schema**;
   the Google Business Profile is the source of truth for hours.

## Options considered

| Option | Why not |
|---|---|
| Hosted headless CMS (Sanity, Storyblok) | Another account and vendor; free tiers can change; content leaves the repo. |
| Custom admin + DB/storage (Supabase, Vercel Postgres + Blob) | By far the most build and maintenance work: auth, roles, uploads, backups. |
| Decap CMS | Viable, but Sveltia is a faster, mobile-friendlier, largely config-compatible successor. |
| Move to Cloudflare Pages now | Not needed while the repo is public (see 6). Kept as the fallback; it also means moving DNS (incl. the Proofpoint MX records). |
| `sveltia-cms-auth` Worker | GitHub sign-in only, so the client would need a GitHub account. Additions adds username/password users. |
| Free-form page editing (sections, layout) | The client could break the design — the maintenance burden we are removing. Only fixed fields are editable. |

## Consequences

- Each edit triggers a ~1–2 minute rebuild before it is live.
- Uploads grow the git repo (already ~463 MB, mostly photos). Acceptable for Pages builds; revisit past ~1 GB
  (e.g. move images to R2).
- The client signs in with a username and password created in the Additions admin; no GitHub account.
- The repo being public is load-bearing for deploys on Vercel Hobby. Never commit secrets (`.env` is ignored;
  the EmailJS key in it is public by design).
- Free-text hours mean search engines get hours from the Google Business Profile, not the site.
