import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import ReviewCard from "@/components/ReviewCard";
import { phoneHref, reviews, settings } from "@/content";

// Optional-looking because the project compiles with strictNullChecks off (see tsconfig.app.json).
type Section = { title?: string; text?: string };
type Faq = { question?: string; answer?: string };
type LinkGroup = { title: string; links: { label: string; href: string }[] };

type PageTemplateProps = {
  seoTitle: string;
  seoDescription: string;
  heading: string;
  intro: string;
  /** Bullet points, shown only on service pages. */
  included?: string[];
  sections: Section[];
  photos: string[];
  faq: Faq[];
  /** Links to other pages on the site, e.g. services on an area page. */
  linkGroups: LinkGroup[];
};

/**
 * Shared layout for /services/<slug> and /areas/<slug>. Every block is optional: a block
 * with no content in its file is not rendered, so the editor only fills what they need.
 */
const PageTemplate = ({
  seoTitle,
  seoDescription,
  heading,
  intro,
  included = [],
  sections,
  photos,
  faq,
  linkGroups,
}: PageTemplateProps) => (
  <div className="min-h-screen pt-20">
    <Seo title={seoTitle} description={seoDescription} />

    <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{heading}</h1>
          <p className="text-xl text-muted-foreground">{intro}</p>
        </div>
      </div>
    </section>

    {included.length > 0 && (
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">What's included</h2>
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
      <section key={i} className="py-16 odd:bg-secondary">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
          <p className="text-lg text-muted-foreground whitespace-pre-line">{section.text}</p>
        </div>
      </section>
    ))}

    {photos.length > 0 && (
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {photos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${heading}, photo ${i + 1}`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      </section>
    )}

    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">What our customers say</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.slice(0, 3).map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </div>
    </section>

    {faq.length > 0 && (
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {faq.map((item, i) => (
              <details key={i} className="rounded-lg border bg-background p-5">
                <summary className="cursor-pointer font-semibold">{item.question}</summary>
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
        <section key={group.title} className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold mb-4">{group.title}</h2>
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

    <section className="py-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need help with your gutters?</h2>
          <p className="text-xl text-muted-foreground mb-8">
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

export default PageTemplate;
