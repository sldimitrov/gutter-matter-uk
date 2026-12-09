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
5. **Hosting moves from Vercel to Cloudflare Pages.** Vercel's Hobby plan does not deploy commits authored by
   anyone outside the owner's account, so the client's CMS commits would never go live. Cloudflare Pages has no
   such limit on its free plan. Login goes through the `sveltia-cms-auth` Cloudflare Worker (GitHub OAuth).
6. The LocalBusiness JSON-LD is **generated from content** and injected via `<Head>` in the shared layout, so it
   always matches what the client entered. Opening hours are free text, so they are **left out of the schema**;
   the Google Business Profile is the source of truth for hours.

## Options considered

| Option | Why not |
|---|---|
| Hosted headless CMS (Sanity, Storyblok) | Another account and vendor; free tiers can change; content leaves the repo. |
| Custom admin + DB/storage (Supabase, Vercel Postgres + Blob) | By far the most build and maintenance work: auth, roles, uploads, backups. |
| Decap CMS | Viable, but Sveltia is a faster, mobile-friendlier, largely config-compatible successor. |
| Stay on Vercel | Hobby plan blocks deploys from the client's commits; Pro costs money. |
| Free-form page editing (sections, layout) | The client could break the design — the maintenance burden we are removing. Only fixed fields are editable. |

## Consequences

- Each edit triggers a ~1–2 minute rebuild before it is live.
- Uploads grow the git repo (already ~463 MB, mostly photos). Acceptable for Pages builds; revisit past ~1 GB
  (e.g. move images to R2).
- The client needs a GitHub account with write access to the repo; he only ever uses it through `/admin`.
- Until the Cloudflare migration, only the developer's own CMS commits deploy (Vercel); the client gets access after it.
- Free-text hours mean search engines get hours from the Google Business Profile, not the site.
