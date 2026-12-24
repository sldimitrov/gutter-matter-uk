import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react";
import { GoogleIcon } from "@/components/GoogleRating";
import { TradingStandardsBadge } from "@/components/TradingStandards";
import { areaHref, areas, emailHref, phoneHref, services, serviceHref, settings } from "@/content";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Gutter Matter Ltd</h3>
            <p className="text-background/80 text-sm mb-4">
              Based in Tunbridge Wells, providing professional guttering services across Kent and London. Fully insured up to £5,000,000.
            </p>
            <div className="flex space-x-4">
              <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Gutter Matter on Facebook" className="text-background/80 hover:text-background transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={settings.google.profileUrl} target="_blank" rel="noopener noreferrer" aria-label="Gutter Matter reviews on Google" className="opacity-80 hover:opacity-100 transition-opacity">
                <GoogleIcon className="w-5 h-5" />
              </a>
              {/* To add Instagram/LinkedIn: import the icon from lucide-react and copy the
                  Facebook anchor above — keep rel="noopener noreferrer" and the aria-label. */}
            </div>
            <TradingStandardsBadge className="h-20 mt-6 rounded-md" />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-background/80 hover:text-background transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-background/80 hover:text-background transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-background/80 hover:text-background transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-background/80 hover:text-background transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-background/80 hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services: every service from content/services, linked where it has its own page */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => {
                const href = serviceHref(service);
                return (
                  <li key={service.name}>
                    {href ? (
                      <Link to={href} className="text-background/80 hover:text-background transition-colors">
                        {service.name}
                      </Link>
                    ) : (
                      <span className="text-background/80">{service.name}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Areas: every area from content/areas, linked where it has its own page */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Areas We Cover</h3>
            <ul className="space-y-2 text-sm">
              {areas.map((area) => {
                const href = areaHref(area);
                return (
                  <li key={area.name}>
                    {href ? (
                      <Link to={href} className="text-background/80 hover:text-background transition-colors">
                        {area.name}
                      </Link>
                    ) : (
                      <span className="text-background/80">{area.name}</span>
                    )}
                  </li>
                );
              })}
              <li>
                <Link to="/areas" className="font-medium hover:text-background transition-colors">
                  All areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <span className="text-background/80">{settings.location}</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <a href={phoneHref} className="text-background/80 hover:text-background transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <a href={emailHref} className="text-background/80 hover:text-background transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <span className="text-background/80">{settings.hoursShort}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/80">
          <p>&copy; {new Date().getFullYear()} Gutter Matter Ltd. All rights reserved. VAT-free. Fully Insured to £5,000,000.</p>
          <p className="mt-2 text-xs text-background/60">
            {settings.company.legalName} is a private limited company registered in {settings.company.registeredIn}, company
            number {settings.company.number}. Registered office: {settings.company.registeredOffice}.
          </p>
          <p className="mt-2 text-xs">
            <Link to="/privacy" className="text-background/60 hover:text-background underline transition-colors">
              Privacy Notice
            </Link>
            <span className="mx-2 text-background/40" aria-hidden="true">·</span>
            {/* A plain <a>, not <Link>: /admin is the CMS (public/admin/index.html), not a React route.
                Sign-in protects it; nofollow + robots.txt keep it out of search results. */}
            <a href="/admin" rel="nofollow" className="text-background/60 hover:text-background underline transition-colors">
              Site admin
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
