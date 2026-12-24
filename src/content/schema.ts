import { z } from "zod";

/**
 * Shape of every file in content/. These files are edited by the client through the CMS
 * at /admin, so this is the last line of defence: anything that doesn't match fails the
 * build, and the host keeps serving the previous deployment.
 *
 * Keep field names and max lengths here in step with public/admin/config.yml — the CMS
 * shows them as live counters, this enforces them. `npm run check:cms` fails if the CMS
 * config and the files in content/ disagree on field names.
 */

const text = (max: number) => z.string().trim().min(1, "Required").max(max, `Must be ${max} characters or fewer`);
// Paths written by the CMS media library, e.g. /assets/uploads/photo.webp
const imagePath = z.string().regex(/^\/assets\/.+\.(webp|jpe?g|png|avif)$/i, "Must be an image under /assets/");

export const SERVICE_ICONS = [
  "droplets",
  "sparkles",
  "paint-bucket",
  "wrench",
  "rotate",
  "home",
  "wind",
  "building",
  "shield-check",
  "camera",
  "app-window",
  "sun",
  "layers",
  "bird",
] as const;

export const AREA_KINDS = ["town", "city", "county"] as const;

export const settingsSchema = z.object({
  phone: z.string().regex(/^\+?[0-9 ()-]{10,20}$/, "Must be a phone number, e.g. 07586 366303"),
  email: z.string().email(),
  location: text(60),
  hours: text(80),
  hoursShort: text(30),
  hoursNote: z.string().trim().max(120).optional().default(""),
  tradingStandardsTraderId: text(20),
  google: z.object({
    profileUrl: z.string().url(),
    reviewUrl: z.string().url(),
    rating: z.string().regex(/^[0-5](\.\d)?$/, "Must be a rating out of 5, e.g. 5.0"),
    reviewCount: z.number().int().nonnegative(),
  }),
  checkatrade: z.object({
    url: z.string().url(),
    rating: z.string().regex(/^(10|\d)(\.\d)?$/, "Must be a rating out of 10, e.g. 9.7"),
    reviewCount: z.number().int().nonnegative(),
  }),
  facebookUrl: z.string().url(),
  company: z.object({
    legalName: text(100),
    number: text(20),
    registeredOffice: text(200),
    registeredIn: text(60),
  }),
});

export const homeSchema = z.object({
  heroTitle: text(60),
  heroTitleHighlight: text(30),
  heroSubtitle: text(160),
  areasTitle: text(70),
  areasText: text(300),
});

export const aboutSchema = z.object({
  heroSubtitle: text(160),
  story: z.array(text(600)).min(1, "Add at least one paragraph"),
});

// H2 = section title. Each point inside a section is an H3 heading with its own text.
const pagePoint = z.object({ heading: text(60), text: text(300) });
const pageSection = z.object({
  title: text(60),
  text: text(600),
  points: z.array(pagePoint).default([]),
});
const pagePhoto = z.object({ image: imagePath, alt: text(200) });
const pageFaq = z.object({ question: text(120), answer: text(400) });

/**
 * One service = one file in content/services/. It is always the box on /services (and on the
 * homepage when "featured"). Turning on "published" also gives it its own page at /services/<url>.
 */
/** The web address of a page: /services/<url> or /areas/<url>. Empty is allowed for a draft. */
const pageUrl = z
  .string()
  .trim()
  .max(60, "Must be 60 characters or fewer")
  .refine((value) => value === "" || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value), "Use lowercase letters, numbers and hyphens only");

/** Addresses a page used to have. Each one forwards visitors and search engines to the current address. */
const oldUrlList = z
  .array(z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only"))
  .default([]);

const PAGE_REQUIRED = [
  ["url", "web address"],
  ["seoTitle", "SEO title"],
  ["seoDescription", "SEO description"],
  ["heading", "page heading"],
  ["intro", "introduction"],
] as const;

/** The main photo at the top of a page. Empty = no photo (the page shows its text only). */
const heroImageField = z
  .string()
  .trim()
  .refine((value) => value === "" || /^\/assets\/.+\.(webp|jpe?g|png|avif)$/i.test(value), "Must be an image under /assets/")
  .default("");

/** A page that is switched on must have everything it needs to be shown and found. */
function requirePageFields(page: Record<string, unknown>, ctx: z.RefinementCtx) {
  if (page.heroImage && !page.heroAlt) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["heroAlt"], message: "Describe the main photo (ALT text)" });
  }
  if (!page.published) return;
  for (const [key, label] of PAGE_REQUIRED) {
    if (!page[key]) ctx.addIssue({ code: z.ZodIssueCode.custom, path: [key], message: `Needed to show the page: ${label}` });
  }
}

export const serviceSchema = z
  .object({
    // Order of the boxes on /services (1 = first).
    position: z.number().int().min(1).default(99),
    name: text(40),
    description: text(200),
    icon: z.enum(SERVICE_ICONS),
    featured: z.boolean().default(false),
    // Off = the box shows without a link. On = the box links to the service page below.
    published: z.boolean().default(false),
    // Web address of the page: /services/<url>. Required when published.
    url: pageUrl,
    oldUrls: oldUrlList,
    seoTitle: z.string().trim().max(60).default(""),
    seoDescription: z.string().trim().max(160).default(""),
    heading: z.string().trim().max(80).default(""),
    intro: z.string().trim().max(400).default(""),
    heroImage: heroImageField,
    heroAlt: z.string().trim().max(200).default(""),
    included: z.array(text(120)).default([]),
    sections: z.array(pageSection).default([]),
    photos: z.array(pagePhoto).default([]),
    faq: z.array(pageFaq).default([]),
    // Gallery project slugs (content/gallery file names) shown as "completed work".
    projects: z.array(z.string().trim().min(1)).default([]),
    // Review slugs (content/reviews file names). Empty = the 3 most recent reviews.
    reviews: z.array(z.string().trim().min(1)).default([]),
    showAccreditations: z.boolean().default(false),
  })
  .superRefine(requirePageFields);

/** One file per review in content/reviews/. Newest first; reviews without a date come last. */
export const reviewSchema = z.object({
  name: text(60),
  rating: z.number().int().min(1).max(5),
  text: text(1000),
  // The date of the Google review, YYYY-MM-DD. Optional, but needed for "most recent" ordering.
  date: z
    .string()
    .trim()
    .regex(/^(\d{4}-\d{2}-\d{2})?$/, "Must be a date, YYYY-MM-DD")
    .default(""),
});

export const galleryProjectSchema = z.object({
  title: text(60),
  location: text(40),
  // The CMS date field stores YYYY-MM-DD; tolerate a trailing time and keep only the date.
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}/, "Must be a date, YYYY-MM-DD")
    .transform((value) => value.slice(0, 10)),
  featured: z.boolean().default(false),
  cover: imagePath,
  coverAlt: z.string().trim().max(200).optional().default(""),
  description: z.string().trim().max(300).optional().default(""),
  photos: z.array(imagePath).min(1, "Add at least one photo"),
});

/**
 * One area = one file in content/areas/. Every area is a chip on the Home, Contact and Company Info
 * pages. Turning on "published" also gives it its own page at /areas/<url>.
 */
export const areaSchema = z
  .object({
    // Order of the chips (1 = first).
    position: z.number().int().min(1).default(99),
    name: text(40),
    kind: z.enum(AREA_KINDS).default("town"),
    // false = draft: no page, and the chip has no link.
    published: z.boolean().default(false),
    url: pageUrl,
    oldUrls: oldUrlList,
    seoTitle: z.string().trim().max(60).default(""),
    seoDescription: z.string().trim().max(160).default(""),
    heading: z.string().trim().max(80).default(""),
    intro: z.string().trim().max(400).default(""),
    heroImage: heroImageField,
    heroAlt: z.string().trim().max(200).default(""),
    sections: z.array(pageSection).default([]),
    photos: z.array(pagePhoto).default([]),
    faq: z.array(pageFaq).default([]),
    // Gallery project slugs (content/gallery file names) shown as "completed work".
    projects: z.array(z.string().trim().min(1)).default([]),
    // Review slugs (content/reviews file names). Empty = the 3 most recent reviews.
    reviews: z.array(z.string().trim().min(1)).default([]),
    showAccreditations: z.boolean().default(false),
  })
  .superRefine(requirePageFields);

export type Settings = z.infer<typeof settingsSchema>;
export type HomeContent = z.infer<typeof homeSchema>;
export type AboutContent = z.infer<typeof aboutSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type ServiceIcon = (typeof SERVICE_ICONS)[number];
export type Area = z.infer<typeof areaSchema>;
export type Review = z.infer<typeof reviewSchema> & { slug: string };
export type GalleryProject = z.infer<typeof galleryProjectSchema> & { slug: string };
