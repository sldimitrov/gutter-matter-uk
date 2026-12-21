import type { z } from "zod";
import {
  aboutSchema,
  areasSchema,
  areaPageSchema,
  galleryProjectSchema,
  homeSchema,
  reviewsSchema,
  servicePageSchema,
  servicesSchema,
  settingsSchema,
  type GalleryProject,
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
const servicePageFiles = import.meta.glob<unknown>("/content/service-pages/*.json", { eager: true, import: "default" });
const areaPageFiles = import.meta.glob<unknown>("/content/area-pages/*.json", { eager: true, import: "default" });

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
export const services = single(servicesSchema, "services").services;
export const areas = single(areasSchema, "areas").areas;
/** In display order — the first three are featured on the home page. */
export const reviews = single(reviewsSchema, "reviews").reviews;

/** Newest first. */
export const galleryProjects: GalleryProject[] = Object.entries(galleryFiles)
  .map(([file, data]) => ({
    ...parse(galleryProjectSchema, file.slice(1), data),
    slug: file.split("/").pop()!.replace(/\.json$/, ""),
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

/** The file name without .json is the URL slug: content/area-pages/tonbridge.json -> "tonbridge". */
const slugOf = (file: string) => file.split("/").pop()!.replace(/\.json$/, "");
// Optional-looking name: with strictNullChecks off (tsconfig.app.json) Zod types every key as optional.
const byName = (a: { name?: string }, b: { name?: string }) => (a.name ?? "").localeCompare(b.name ?? "");

/** /services/<slug> pages, A to Z. */
export const servicePages = Object.entries(servicePageFiles)
  .map(([file, data]) => ({ ...parse(servicePageSchema, file.slice(1), data), slug: slugOf(file) }))
  .sort(byName);

/** /areas/<slug> pages, A to Z. */
export const areaPages = Object.entries(areaPageFiles)
  .map(([file, data]) => ({ ...parse(areaPageSchema, file.slice(1), data), slug: slugOf(file) }))
  .sort(byName);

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
