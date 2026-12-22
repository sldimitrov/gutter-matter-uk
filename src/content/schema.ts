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

export const serviceSchema = z.object({
  title: text(40),
  description: text(200),
  icon: z.enum(SERVICE_ICONS),
  featured: z.boolean().default(false),
});
export const servicesSchema = z.object({ services: z.array(serviceSchema).min(1) });

export const areaSchema = z.object({
  name: text(40),
  kind: z.enum(AREA_KINDS).default("town"),
});
export const areasSchema = z.object({ areas: z.array(areaSchema).min(1) });

export const reviewSchema = z.object({
  name: text(60),
  rating: z.number().int().min(1).max(5),
  text: text(1000),
});
export const reviewsSchema = z.object({ reviews: z.array(reviewSchema) });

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
 * Service and area pages (content/service-pages/*.json, content/area-pages/*.json).
 * The file name is the URL: content/service-pages/gutter-cleaning.json -> /services/gutter-cleaning.
 */
// H2 = section title. Each point inside a section is an H3 heading with its own text.
const pagePoint = z.object({ heading: text(60), text: text(300) });
const pageSection = z.object({
  title: text(60),
  text: text(600),
  points: z.array(pagePoint).default([]),
});
const pagePhoto = z.object({ image: imagePath, alt: text(200) });
const pageFaq = z.object({ question: text(120), answer: text(400) });
const pageFields = {
  // false = draft: not on the website, not in the sitemap, not linked from other pages.
  published: z.boolean().default(false),
  name: text(40),
  // The web address: /services/<url> or /areas/<url>. Read from here, not from the file name,
  // so changing it in the CMS changes the page address.
  url: z
    .string()
    .trim()
    .min(1, "Required")
    .max(60, "Must be 60 characters or fewer")
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only, e.g. gutter-cleaning"),
  seoTitle: text(60),
  seoDescription: text(160),
  heading: text(80),
  intro: text(400),
  sections: z.array(pageSection).default([]),
  photos: z.array(pagePhoto).default([]),
  faq: z.array(pageFaq).default([]),
  // Gallery project slugs (content/gallery file names) shown as "completed work".
  projects: z.array(z.string().trim().min(1)).default([]),
  // Show the Trading Standards and Checkatrade accreditations.
  showAccreditations: z.boolean().default(false),
};

export const servicePageSchema = z.object({
  ...pageFields,
  // Short bullet points, e.g. "Internal and external cleaning".
  included: z.array(text(120)).default([]),
});
export const areaPageSchema = z.object(pageFields);

export type Settings = z.infer<typeof settingsSchema>;
export type HomeContent = z.infer<typeof homeSchema>;
export type AboutContent = z.infer<typeof aboutSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type ServiceIcon = (typeof SERVICE_ICONS)[number];
export type Area = z.infer<typeof areaSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type GalleryProject = z.infer<typeof galleryProjectSchema> & { slug: string };
