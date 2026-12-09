import { Head } from "vite-react-ssg";
import { areas, phoneE164, services, settings } from "@/content";

const SITE = "https://guttermatter.com";

/**
 * LocalBusiness structured data, rendered on every route from the shared layout.
 * Built from content/ so it always matches what the client has entered in the CMS.
 * Validate changes at https://search.google.com/test/rich-results
 *
 * Opening hours are deliberately omitted: they are free text in the CMS, so they can't be
 * turned into reliable structured data. Google takes hours from the Business Profile.
 */
export const areaServed = areas.map((area) => ({
  "@type": area.kind === "county" ? "AdministrativeArea" : "City",
  name: area.name,
}));

export default function BusinessSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE}/#business`,
    name: "Gutter Matter Ltd",
    description: `Professional gutter cleaning, repair and installation based in Tunbridge Wells, serving Kent and London. Kent Trading Standards Checked (Trader ID ${settings.tradingStandardsTraderId}) and Checkatrade approved. Internal gutter cleaning up to 4 storeys without scaffolding.`,
    url: SITE,
    image: `${SITE}/assets/gutter_matter_og.jpg`,
    logo: `${SITE}/assets/logo.jpeg`,
    telephone: phoneE164(settings.phone),
    email: settings.email,
    founder: { "@type": "Person", name: "Stoyan Velev" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Royal Tunbridge Wells",
      addressRegion: "Kent",
      addressCountry: "GB",
    },
    areaServed,
    paymentAccepted: "Cash, Bank Transfer, Credit Card",
    currenciesAccepted: "GBP",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Guttering Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title },
      })),
    },
    sameAs: [settings.checkatrade.url, settings.facebookUrl, settings.google.profileUrl],
  };

  return (
    <Head defer={false}>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Head>
  );
}
