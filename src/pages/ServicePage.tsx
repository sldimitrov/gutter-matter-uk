import { useParams } from "react-router-dom";
import PageTemplate from "@/components/PageTemplate";
import NotFound from "./NotFound";
import { areaPages, galleryProjects, reviewsFor, servicePages } from "@/content";

/** /services/<url>, built from the published entries in content/services/. */
const ServicePage = () => {
  const { slug } = useParams();
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) return <NotFound />;

  // Keep the order the editor picked, and skip any project that no longer exists.
  const projects = page.projects
    .map((projectSlug) => galleryProjects.find((project) => project.slug === projectSlug))
    .filter(Boolean);

  return (
    <PageTemplate
      seoTitle={page.seoTitle}
      seoDescription={page.seoDescription}
      heading={page.heading}
      intro={page.intro}
      heroImage={page.heroImage}
      heroAlt={page.heroAlt}
      included={page.included}
      sections={page.sections}
      photos={page.photos}
      faq={page.faq}
      projects={projects}
      pageReviews={reviewsFor(page.reviews)}
      showAccreditations={page.showAccreditations}
      linkGroups={[
        {
          title: "Areas we cover",
          links: areaPages.map((area) => ({ label: area.name, href: `/areas/${area.slug}` })),
        },
        {
          title: "Other services",
          links: servicePages
            .filter((other) => other.slug !== page.slug)
            .map((other) => ({ label: other.name, href: `/services/${other.slug}` })),
        },
      ]}
    />
  );
};

export default ServicePage;
