import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ServiceCard from "@/components/ServiceCard";
import TrustBadge from "@/components/TrustBadge";
import {
  Droplets,
  Wrench,
  Home as HomeIcon,
  Shield,
  Clock,
  BadgeCheck,
  Phone,
  MapPin,
  Camera,
  CheckCircle2,
} from "lucide-react";
import FrontImage from '/assets/gutter_matter_website_cover.webp';
import Seo from "../components/Seo.tsx";
import GoogleRating from "@/components/GoogleRating";
import { TradingStandardsBadge } from "@/components/TradingStandards";
import { TRADING_STANDARDS_TRADER_ID } from "@/lib/business";
import ReviewCard from "@/components/ReviewCard";
import googleReviews from "@/data/googleReviews";
import galleryItems from "@/gallery/galleryItems";

// The first three reviews in src/data/googleReviews.ts are the featured ones.
const featuredReviews = googleReviews.slice(0, 3);

// Before/after shots only — they show the result at a glance. Picked by gallery item id.
const RECENT_WORK_IDS = [1, 5, 6];
const recentWork = RECENT_WORK_IDS.map((id) => galleryItems.find((item) => item.id === id)).filter(
  (item): item is (typeof galleryItems)[number] => Boolean(item),
);

const Home = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Gutter Cleaning & Repair in Tunbridge Wells | Gutter Matter"
        description="Professional gutter cleaning, repair and installation in Tunbridge Wells. Fully insured to £5m, Trading Standards Checked and Checkatrade approved. Free estimates."
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          {/*
            The LCP element — deliberately NOT lazy-loaded. fetchPriority="high" tells the
            browser to fetch it ahead of other resources; width/height let it reserve the
            aspect ratio before the file arrives.
          */}
          <img
              src={FrontImage}
              alt="Gutter Matter team cleaning gutters on a house in Tunbridge Wells"
              width={1920}
              height={1080}
              // React 18 does not recognise the camelCase `fetchPriority` prop (React 19
              // added it), so the lowercase HTML attribute is passed via spread.
              {...{ fetchpriority: "high" }}
              decoding="async"
              className="w-full h-full object-cover scale-105"
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Professional Gutter Cleaning & Repair in{" "}
              <span className="text-primary">Tunbridge Wells</span>
            </h1>

            <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
              Expert gutter cleaning, repair, and installation.
              Fully insured up to £5,000,000 with 24-hour callout available.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link to="/contact">Get Your Free Estimate</Link>
              </Button>

              <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 border-white text-white bg-transparent hover:bg-white hover:text-black"
              >
                <a href="tel:+447586366303">
                  <Phone className="w-5 h-5 mr-2" />
                  07586 366303
                </a>
              </Button>
            </div>

            <div className="mt-6 flex justify-center">
              <GoogleRating variant="light" />
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/90">
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-green-400 mr-2" />
                <span>Free Estimates</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-green-400 mr-2" />
                <span>24-Hour Callout</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-green-400 mr-2" />
                <span>£5M Insured</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-green-400 mr-2" />
                <span>Trading Standards Checked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <TrustBadge
              icon={Shield}
              title="Fully Insured"
              description="Protected up to £5,000,000 for complete peace of mind"
            />
            <TrustBadge
              icon={BadgeCheck}
              title="Checkatrade Approved"
              description="Checkatrade member since November 2022 with 12 vetting checks passed"
            />
            <TrustBadge
              icon={Clock}
              title="24-Hour Callout"
              description="Emergency services available whenever you need us"
            />
            <TrustBadge
              icon={Camera}
              title="Full Reports"
              description="Before/after photos and detailed reports for every job"
            />
          </div>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
            <TradingStandardsBadge className="h-28" />
            <div>
              <h3 className="text-lg font-semibold mb-1">Kent Trading Standards Checked</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Vetted by Kent County Council Trading Standards and monitored throughout our membership.
                Trader ID {TRADING_STANDARDS_TRADER_ID}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Professional Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive guttering solutions for residential and commercial properties
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={Droplets}
              title="Internal Gutter Cleaning"
              description="Up to 4 storeys without scaffolding. Complete with inspection camera, before/after photos, and full report."
            />
            <ServiceCard
              icon={Wrench}
              title="Gutter Repair & Replacement"
              description="Expert repair and replacement services for all types of guttering systems, ensuring lasting protection."
            />
            <ServiceCard
              icon={HomeIcon}
              title="Fascia & Soffit Services"
              description="Professional cleaning, repair, and replacement of fascias and soffits to protect your property."
            />
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Gutter Matter Ltd?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fully Certified & Insured</h3>
                  <p className="text-muted-foreground">
                    Comprehensive insurance coverage up to £5,000,000 and 12 Checkatrade vetting checks passed.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Detailed Documentation</h3>
                  <p className="text-muted-foreground">
                    Every job includes before/after photos and a comprehensive report using our SkyJac inspection system.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <BadgeCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">No Scaffolding Required</h3>
                  <p className="text-muted-foreground">
                    Internal gutter cleaning up to 4 storeys without scaffolding, saving you time and money.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">24-Hour Emergency Service</h3>
                  <p className="text-muted-foreground">
                    Available for emergency callouts whenever you need us, with rapid response times.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
              <GoogleRating />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredReviews.map((review) => (
                <ReviewCard key={review.name} review={review} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Button asChild size="lg" variant="outline">
                <Link to="/reviews">Read More Reviews</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Work</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Every job is photographed before and after, so you can see exactly what was done
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentWork.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group block overflow-hidden rounded-lg border bg-background shadow-sm transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={item.front}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Button asChild size="lg" variant="outline">
                <Link to="/gallery">View Full Gallery</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Serving Tunbridge Wells, Kent &amp; London</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Based in Tunbridge Wells, we provide professional guttering services across Kent and London. Both domestic and commercial work undertaken.
            </p>
            <Button asChild size="lg">
              <Link to="/contact">Check If We Cover Your Area</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-95">
            Get your free, no-obligation estimate today. We're here to help with all your guttering needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link to="/contact">Request Free Estimate</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <a href="https://www.checkatrade.com/trades/guttermatterltd" target="_blank" rel="noopener noreferrer">
                View Checkatrade Profile
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
