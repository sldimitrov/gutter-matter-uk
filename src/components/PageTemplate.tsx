import { Link } from "react-router-dom";
import { Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import GoogleRating from "@/components/GoogleRating";
import ReviewCard from "@/components/ReviewCard";
import { AccreditationCertificate, TradingStandardsBadge } from "@/components/TradingStandards";
import { coverAlt, phoneHref, reviews, settings } from "@/content";
import type { GalleryProject, Review } from "@/content/schema";

// Optional-looking because the project compiles with strictNullChecks off (see tsconfig.app.json).
type Point = { heading?: string; text?: string };
type Section = { title?: string; text?: string; points?: Point[] };
type Faq = { question?: string; answer?: string };
type Photo = { image?: string; alt?: string };
type LinkGroup = { title: string; links: { label: string; href: string }[] };

type PageTemplateProps = {
  seoTitle: string;
  seoDescription: string;
  /** The page's H1. */
  heading: string;
  intro: string;
  /** Main photo at the top of the page. Empty = text only. */
  heroImage?: string;
  heroAlt?: string;
  /** Bullet points, shown only on service pages. */
  included?: string[];
  /** Each section's title is an H2; its points are H3s. */
  sections: Section[];
  photos: Photo[];
  faq: Faq[];
  /** Completed gallery projects picked for this page. */
  projects: GalleryProject[];
  /** Reviews picked for this page. Empty = the 3 most recent reviews. */
  pageReviews: Review[];
  showAccreditations: boolean;
  /** Links to other pages on the site, e.g. services on an area page. */
  linkGroups: LinkGroup[];
};

/**
 * Shared layout for /services/<url> and /areas/<url>. Every block is optional: a block with
 * no content in its file is not rendered, so the editor only fills what they need.
 */
/** Google rating, Checkatrade rating and the Trading Standards badge, shown near the top of every page. */
const TrustBar = () => (
  <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4 border-t pt-6">
    <GoogleRating />
    <a
      href={settings.checkatrade.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary"
    >
      Checkatrade {settings.checkatrade.rating} / 10 · {settings.checkatrade.reviewCount} reviews
      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
    </a>
    <TradingStandardsBadge className="h-12" />
  </div>
);

const PageTemplate = ({
  seoTitle,
  seoDescription,
  heading,
  intro,
  heroImage,
  heroAlt,
  included = [],
  sections,
  photos,
  faq,
  projects,
  pageReviews,
  showAccreditations,
  linkGroups,
}: PageTemplateProps) => {
  const shownReviews = pageReviews.length > 0 ? pageReviews : reviews.slice(0, 3);
  return (
  <div className="min-h-screen pt-20">
    <Seo title={seoTitle} description={seoDescription} />

    <section className="bg-gradient-to-br from-primary/10 via-background to-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className={heroImage ? "grid md:grid-cols-2 gap-10 items-center" : "max-w-4xl mx-auto text-center"}>
          <div className={heroImage ? "text-center md:text-left" : undefined}>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 break-words">{heading}</h1>
            <p className="text-lg md:text-xl text-muted-foreground">{intro}</p>
            <div
              className={`mt-8 flex flex-col sm:flex-row gap-3 ${heroImage ? "justify-center md:justify-start" : "justify-center"}`}
            >
              <Button asChild size="lg">
                <Link to="/contact">Request free estimate</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={phoneHref}>Call us today</a>
              </Button>
            </div>
            <TrustBar />
          </div>
          {heroImage && (
            <img
              src={heroImage}
              alt={heroAlt}
              decoding="async"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-md"
            />
          )}
        </div>
      </div>
    </section>

    {included.length > 0 && (
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">What's included</h2>
          <ul className="space-y-3">
            {included.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="w-5 h-5 mt-1 text-primary shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )}

    {sections.map((section, i) => (
      <section key={i} className="py-12 md:py-16 odd:bg-secondary">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{section.title}</h2>
          <p className="text-lg text-muted-foreground whitespace-pre-line">{section.text}</p>
          {(section.points ?? []).length > 0 && (
            <div className="mt-8 space-y-6">
              {section.points.map((point, j) => (
                <div key={j}>
                  <h3 className="text-xl font-semibold mb-2">{point.heading}</h3>
                  <p className="text-muted-foreground whitespace-pre-line">{point.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    ))}

    {photos.length > 0 && (
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {photos.map((photo, i) => (
              <img
                key={`${photo.image}-${i}`}
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      </section>
    )}

    {projects.length > 0 && (
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Completed work</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.slug}
                to="/gallery"
                className="group block overflow-hidden rounded-lg border bg-background shadow-sm hover:shadow-lg transition-shadow"
              >
                <img
                  src={project.cover}
                  alt={coverAlt(project)}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="p-4">
                  <p className="font-semibold">{project.title}</p>
                  <p className="text-sm text-muted-foreground">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    )}

    {showAccreditations && (
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Checked and accredited</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center gap-6">
              <TradingStandardsBadge className="h-28" />
              <p className="text-center text-muted-foreground">
                Kent County Council Trading Standards Checked. Trader ID {settings.tradingStandardsTraderId}.
              </p>
              <div className="w-full max-w-xs">
                <AccreditationCertificate />
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 text-center">
              <p className="text-lg font-semibold">
                Checkatrade rating {settings.checkatrade.rating} / 10 from {settings.checkatrade.reviewCount} reviews
              </p>
              <a
                href={settings.checkatrade.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                View our Checkatrade profile
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    )}

    <section className="py-12 md:py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">What our customers say</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {shownReviews.map((review) => (
            <ReviewCard key={review.slug} review={review} />
          ))}
        </div>
      </div>
    </section>

    {faq.length > 0 && (
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <details key={i} className="rounded-lg border bg-background p-5">
                <summary className="cursor-pointer">
                  <h3 className="inline text-lg font-semibold">{item.question}</h3>
                </summary>
                <p className="mt-3 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    )}

    {linkGroups
      .filter((group) => group.links.length > 0)
      .map((group) => (
        <section key={group.title} className="py-10 md:py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-xl md:text-2xl font-bold mb-4">{group.title}</h2>
            <ul className="flex flex-wrap gap-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="inline-block rounded-full border px-4 py-2 hover:bg-secondary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">Need help with your gutters?</h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Get your free, no-obligation estimate today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contact">Request free estimate</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={phoneHref}>Call us today</a>
            </Button>
          </div>
          <p className="mt-6 text-muted-foreground">
            <a href={phoneHref} className="hover:underline">{settings.phone}</a>
          </p>
        </div>
      </div>
    </section>
  </div>
  );
};

export default PageTemplate;
