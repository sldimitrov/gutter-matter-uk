import type { z } from "zod";
import {
  aboutSchema,
  areaSchema,
  galleryProjectSchema,
  homeSchema,
  reviewSchema,
  serviceSchema,
  settingsSchema,
  type GalleryProject,
  type Review,
} from "./schema";

/**
 * Typed, validated access to everything in content/ (edited by the client via /admin).
 *
 * Files are pulled in at build time with eager globs, so pages stay fully static and no
 * content is fetched at runtime. Validation runs when this module loads: during
 * `vite-react-ssg build` an invalid file throws, the build fails with the file name and
 * field, and the previous deployment stays live.
 */

const files = import.meta.glob<unknown>("/content/*.json", { eager: true, import: "default" });
const galleryFiles = import.meta.glob<unknown>("/content/gallery/*.json", { eager: true, import: "default" });
const serviceFiles = import.meta.glob<unknown>("/content/services/*.json", { eager: true, import: "default" });
const areaFiles = import.meta.glob<unknown>("/content/areas/*.json", { eager: true, import: "default" });
const reviewFiles = import.meta.glob<unknown>("/content/reviews/*.json", { eager: true, import: "default" });

function parse<S extends z.ZodTypeAny>(schema: S, file: string, data: unknown): z.output<S> {
  if (data === undefined) throw new Error(`[content] Missing file ${file}`);
  const result = schema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join(".") || "(file)"}: ${issue.message}`)
      .join("\n");
    throw new Error(`[content] Invalid content in ${file}:\n${issues}`);
  }
  return result.data;
}

const single = <S extends z.ZodTypeAny>(schema: S, name: string) =>
  parse(schema, `content/${name}.json`, files[`/content/${name}.json`]);

export const settings = single(settingsSchema, "settings");
export const home = single(homeSchema, "home");
export const about = single(aboutSchema, "about");
/**
 * Newest first. Reviews without a date come last. The first three are featured on the home page,
 * and they are also the default on a service or area page with no reviews picked.
 */
export const reviews: Review[] = Object.entries(reviewFiles)
  .map(([file, data]) => ({
    ...parse(reviewSchema, file.slice(1), data),
    slug: file.split("/").pop()!.replace(/\.json$/, ""),
  }))
  .sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.name.localeCompare(b.name));

/** Newest first. */
export const galleryProjects: GalleryProject[] = Object.entries(galleryFiles)
  .map(([file, data]) => ({
    ...parse(galleryProjectSchema, file.slice(1), data),
    slug: file.split("/").pop()!.replace(/\.json$/, ""),
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

// Optional-looking name: with strictNullChecks off (tsconfig.app.json) Zod types every key as optional.
const byName = (a: { name?: string }, b: { name?: string }) => (a.name ?? "").localeCompare(b.name ?? "");

/**
 * Old web addresses (oldUrls) get a page that forwards to the current one (see vite.config.ts).
 * An old address must not be a live address of any page, nor be listed twice. Fails the build.
 */
function assertOldUrls(kind: string, pages: { url?: string; oldUrls?: string[] }[]) {
  const current = new Set(pages.map((page) => page.url).filter(Boolean));
  const seen = new Map<string, string>();
  for (const page of pages) {
    for (const old of page.oldUrls ?? []) {
      if (old === page.url) throw new Error(`[content] ${kind} "${page.url}" lists its own address as an old address`);
      if (current.has(old)) throw new Error(`[content] Old ${kind} address "${old}" is also the address of another page`);
      if (seen.has(old)) throw new Error(`[content] Old ${kind} address "${old}" is listed on two pages`);
      seen.set(old, page.url);
    }
  }
}

/** Two pages with the same web address would overwrite each other: fail the build instead. */
function assertUniqueUrls(kind: string, pages: { url?: string; name?: string }[]) {
  const seen = new Set<string>();
  for (const page of pages) {
    if (seen.has(page.url)) throw new Error(`[content] Two ${kind} pages use the web address "${page.url}"`);
    seen.add(page.url);
  }
}

/**
 * Every service, in the order set in the CMS (position). These are the boxes on /services and the
 * homepage, including services without their own page.
 */
export const services = Object.entries(serviceFiles)
  .map(([file, data]) => {
    const service = parse(serviceSchema, file.slice(1), data);
    return { ...service, slug: service.url };
  })
  .sort((a, b) => a.position - b.position || byName(a, b));
assertUniqueUrls("service", services.filter((service) => service.url));
assertOldUrls("service", services);

/**
 * Every area, in the CMS order (position). These are the chips on the Home, Contact and Company Info
 * pages, including areas without their own page.
 */
export const areas = Object.entries(areaFiles)
  .map(([file, data]) => {
    const area = parse(areaSchema, file.slice(1), data);
    return { ...area, slug: area.url };
  })
  .sort((a, b) => a.position - b.position || byName(a, b));
assertUniqueUrls("area", areas.filter((area) => area.url));
assertOldUrls("area", areas);

/** Services with their own page (published), in the CMS order (/services/<url>). */
export const servicePages = services.filter((service) => service.published);
/** Areas with their own page (published), in the CMS order (/areas/<url>). */
export const areaPages = areas.filter((area) => area.published);

/** An area chip links to its own page when that page is published; otherwise it stays a plain chip. */
export function areaHref(area: { published?: boolean; url?: string }): string | undefined {
  return area.published && area.url ? `/areas/${area.url}` : undefined;
}

/** The reviews picked for a page, in the order the editor picked them. Missing files are skipped. */
export const reviewsFor = (slugs: string[]): Review[] =>
  slugs.map((slug) => reviews.find((review) => review.slug === slug)).filter(Boolean);

/** A service box links to its own page when that page is published; otherwise it stays a plain box. */
export function serviceHref(service: { published?: boolean; url?: string }): string | undefined {
  return service.published && service.url ? `/services/${service.url}` : undefined;
}

/** UK display number -> E.164, e.g. "07586 366303" -> "+447586366303". */
export function phoneE164(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("0")) return `+44${digits.slice(1)}`;
  return digits;
}

export const phoneHref = `tel:${phoneE164(settings.phone)}`;
export const emailHref = `mailto:${settings.email}`;

/** Alt text for a project's cover, falling back to title + location when left blank. */
export const coverAlt = (project: GalleryProject) =>
  project.coverAlt || `${project.title} in ${project.location}`;
