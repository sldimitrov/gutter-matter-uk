import { useParams } from "react-router-dom";
import PageTemplate from "@/components/PageTemplate";
import NotFound from "./NotFound";
import { areaPages, galleryProjects, reviewsFor, servicePages } from "@/content";

/** /areas/<url>, built from the published entries in content/areas/. */
const AreaPage = () => {
  const { slug } = useParams();
  const page = areaPages.find((p) => p.slug === slug);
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
      sections={page.sections}
      photos={page.photos}
      faq={page.faq}
      projects={projects}
      pageReviews={reviewsFor(page.reviews)}
      showAccreditations={page.showAccreditations}
      linkGroups={[
        {
          title: "Our services",
          links: servicePages.map((service) => ({ label: service.name, href: `/services/${service.slug}` })),
        },
      ]}
    />
  );
};

export default AreaPage;
