import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { serviceIcons } from "@/content/icons";
import Seo from "../components/Seo.tsx";
import ServicesSchema from "../components/ServicesSchema.tsx";
import { phoneHref, servicePages, services, settings } from "@/content";

const Services = () => {
  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="Gutter Cleaning, Repair & Fascia Services | Tunbridge Wells"
        description="Internal gutter cleaning up to 4 storeys without scaffolding, plus gutter repair, replacement and fascia & soffit services across Tunbridge Wells and Kent."
      />
      <ServicesSchema />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Professional Services</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive guttering solutions for residential and commercial properties across Kent and London
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={serviceIcons[service.icon]}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Links to the individual service pages (content/service-pages) */}
      {servicePages.length > 0 && (
        <section className="pb-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-6">Find out more about each service</h2>
            <ul className="flex flex-wrap justify-center gap-3">
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link
                    to={`/services/${page.slug}`}
                    className="inline-block rounded-full border bg-background px-4 py-2 font-medium shadow-sm hover:bg-secondary"
                  >
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Why Choose Our Services */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What Makes Our Services Different?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-background p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">No Scaffolding Required</h3>
                <p className="text-muted-foreground">
                  Our specialist equipment allows us to clean internal gutters up to 4 storeys without scaffolding, saving you time and money.
                </p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Full Documentation</h3>
                <p className="text-muted-foreground">
                  Every job includes before/after photos and a comprehensive report, giving you complete transparency and peace of mind.
                </p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Fully Insured Work</h3>
                <p className="text-muted-foreground">
                  All work is covered by our £5,000,000 insurance policy, protecting you and your property throughout the project.
                </p>
              </div>
              <div className="bg-background p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">24-Hour Emergency Service</h3>
                <p className="text-muted-foreground">
                  Gutter emergencies don't wait for business hours. We offer 24-hour callout for urgent repairs and issues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Help With Your Gutters?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get your free, no-obligation estimate today. We're here to help with all your guttering needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/contact">Request Free Estimate</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={phoneHref}>Call Us Today</a>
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

export default Services;
