import { Head } from "vite-react-ssg";
import { services } from "@/content";
import { areaServed } from "./BusinessSchema";

const SITE = "https://guttermatter.com";

/**
 * Service structured data for the /services page, built from the same content/services/ entries
 * as the cards on that page, so the two can't drift apart.
 *
 * `provider` points at the @id of the business declared by BusinessSchema, linking these
 * services to the business rather than leaving them as free-floating entities.
 */
export default function ServicesSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Guttering Services",
    itemListElement: services.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        serviceType: service.name,
        provider: { "@id": `${SITE}/#business` },
        areaServed,
      },
    })),
  };

  return (
    <Head defer={false}>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Head>
  );
}
