import { useParams } from "react-router-dom";
import PageTemplate from "@/components/PageTemplate";
import NotFound from "./NotFound";
import { areaPages, servicePages } from "@/content";

/** /areas/<slug>, built from content/area-pages/<slug>.json. */
const AreaPage = () => {
  const { slug } = useParams();
  const page = areaPages.find((p) => p.slug === slug);
  if (!page) return <NotFound />;

  return (
    <PageTemplate
      seoTitle={page.seoTitle}
      seoDescription={page.seoDescription}
      heading={page.heading}
      intro={page.intro}
      sections={page.sections}
      photos={page.photos}
      faq={page.faq}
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
