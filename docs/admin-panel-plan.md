# Admin panel — plan

Decision record: [ADR 0001](adr/0001-git-based-cms-sveltia.md).

Each phase is its own PR and leaves the site shippable.

## Phase A — Content into files (developer, 10–14 h)

Move every piece of client-editable content out of code into `content/`, with no CMS yet.
**The site must look and behave exactly as before** — any visible difference is a bug.

- [x] `content/` JSON files + zod schemas (`src/content/schema.ts`) + typed loaders (`src/content/index.ts`)
      using `import.meta.glob` with `eager: true`; validation errors fail the build with the file name and field.
- [x] `settings.json`: phone, email, location, hours (full + short + note, free text), Trading Standards ID,
      Google profile/review URLs and rating, Checkatrade URL/rating, Facebook URL, company legal details.
- [x] `home.json` (hero headline/highlight/subtitle, service-areas heading/text), `about.json` (subtitle, story paragraphs).
- [x] `services.json`, `areas.json`, `reviews.json` are **single files holding an ordered list** (not one file per
      item): order matters on the site, and Sveltia list widgets give drag-and-drop reordering.
      Services have an icon (fixed set, `src/content/icons.ts`) and a "show on home page" flag.
- [x] `gallery/<slug>.json`, one file per project (merges `galleryItems.ts` + `galleryImages.ts`): title, location,
      date, featured, cover, cover alt (optional), description (optional, shown in the lightbox), photos.
      Existing projects got placeholder dates that only keep the current order; they are not shown.
      The planned "service" field was dropped — nothing on the site would use it.
- [x] Pages, header, footer, schema components read from `@/content`; `business.ts`, `googleReviews.ts`,
      `src/gallery/*` removed.
- [x] Home "Our Professional Services" = services flagged for the home page (now the real service text);
      "Recent work" = 3 newest featured projects (replaces `RECENT_WORK_IDS`).
- [x] Service areas shown on Contact (replaces the map placeholder), Home, Company Info, and JSON-LD `areaServed`.
- [x] JSON-LD generated from content (`BusinessSchema` in the layout); removed from `index.html`; opening hours dropped.
- [x] Build fails if content references an image missing from `public/` (`contentAssetsPlugin` in `vite.config.ts`).
- [x] Recompressed the gallery photos in place (WebP, ≤1600 px, q80): 47.9 MB → 25.9 MB, same paths.

**Done when:** build passes; every page compared with `main`; invalid content fails the build with a readable message.
All three verified — the only text differences from `main` are the intended ones above (plus About's
"Availability" now showing the hours setting).

## Phase B — Sveltia CMS (developer, 5–7 h)

Shipped in the same PR as Phase A.

- [x] `public/admin/index.html` + `config.yml` (GitHub backend, `main` branch, `base_url` left commented until
      the auth Worker exists).
- [x] Two collections: **Gallery projects** (folder, newest first, multi-photo upload) and **Website content**
      (Contact details & links, Home page, About page, Services, Service areas, Google reviews).
      Required fields, character counters matching the zod limits, phone/rating patterns, email/URL types,
      ≥1 photo per project, plain-English hints (incl. "copy the review word for word from Google").
- [x] Media: `public/assets/uploads/`; uploads converted in the browser to WebP ≤1600 px, q80 (incl. HEIC).
- [x] Branding: `app_title` + square logo (`public/admin/logo.png`); `/admin/` disallowed in robots.txt,
      `noindex` on the page, excluded from the sitemap.
- [x] `npm run check:cms` — fails if `config.yml` and the files in `content/` disagree on field names.
- [x] Admin loads and Sveltia accepts the config with no warnings (checked in the dev server).
- [ ] **Developer to test the forms** (needs Chrome/Edge): `npm run dev`, open
      `http://localhost:8080/admin`, "Work with Local Repository", pick the repo folder. Edit and save
      one of each type, then `git diff content/` and `npm run build`. Check on a phone once auth is live.
- [ ] Phone check of the admin once sign-in works.

**Done when:** every content type can be created/edited/deleted from `/admin`, a save produces a valid commit,
and the build passes.

Notes:
- Gallery file names are `YYYY-MM-<title>-<location>.json` (year/month of creation) so repeat jobs don't clash.
- Existing album photos live outside the media folder; they still work, but the CMS media library only lists
  new uploads.

## Sign-in (done)

- [x] Sveltia CMS Additions Worker `sveltia-cms-additions-gutter` (separate from other clients'), GitHub App
      installed on this repo only; `auth_type: additions` + `base_url` in `config.yml`.
- [x] Developer signed in at guttermatter.com/admin; a save committed to `main` (as the Worker's `admin` noreply
      identity) and Vercel deployed it to production.

## Phase C — Cloudflare (fallback only, ~2 h code)

**Not needed while CMS commits keep deploying on Vercel** — they do because the repo is public (see ADR 0001 §6).
Do this only if that changes (repo made private, Vercel policy change, or saves stop going live).

Developer (infra):

- [ ] Cloudflare Pages connected to the repo: build `npm run build`, output `dist`.
- [ ] DNS: copy **all** records from Vercel DNS first (Proofpoint MX `mx1–3-usg1.ppe-hosted.com`, SPF/DKIM/DMARC,
      verification TXT), then switch nameservers at GoDaddy. Test email to `info@guttermatter.com` afterwards.
- [ ] www → apex redirect rule.

Code:

- [ ] Replace `@vercel/analytics` with Cloudflare Web Analytics.
- [ ] Replace `vercel.json` behaviour (clean URLs and 404 work by default on Pages; www redirect moves to a rule).
- [ ] Privacy notice: name Cloudflare instead of Vercel.
- [ ] Add the new domain and `*.pages.dev` preview domain to EmailJS allowed domains.

## Phase D — Handover (~2 h)

- [ ] In the admin (Users → Add User): add Stoyan as an **editor** with a username and temporary password
      (no GitHub account needed). Send the password privately.
- [ ] Before handing over: sign in as Stoyan, save one small change, confirm the commit deploys on Vercel.
- [ ] Remove the "Outdoor / Test" project (`content/gallery/2026-12-outdoor-test.json`) and its test upload.
- [ ] One-page guide (add a project, change hours, add an area) and a short walkthrough.
