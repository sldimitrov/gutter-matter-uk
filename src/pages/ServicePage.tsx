import { useParams } from "react-router-dom";
import PageTemplate from "@/components/PageTemplate";
import NotFound from "./NotFound";
import { areaPages, servicePages } from "@/content";

/** /services/<slug>, built from content/service-pages/<slug>.json. */
const ServicePage = () => {
  const { slug } = useParams();
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) return <NotFound />;

  return (
    <PageTemplate
      seoTitle={page.seoTitle}
      seoDescription={page.seoDescription}
      heading={page.heading}
      intro={page.intro}
      included={page.included}
      sections={page.sections}
      photos={page.photos}
      faq={page.faq}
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
