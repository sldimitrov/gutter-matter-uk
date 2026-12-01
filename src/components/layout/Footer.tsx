import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook } from "lucide-react";
import { GoogleIcon } from "@/components/GoogleRating";
import { TradingStandardsBadge } from "@/components/TradingStandards";
import {
  COMPANY_LEGAL_NAME,
  COMPANY_NUMBER,
  COMPANY_REGISTERED_IN,
  COMPANY_REGISTERED_OFFICE,
  GOOGLE_PROFILE_URL,
} from "@/lib/business";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Gutter Matter Ltd</h3>
            <p className="text-background/80 text-sm mb-4">
              Based in Tunbridge Wells, providing professional guttering services across Kent and London. Fully insured up to £5,000,000.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/guttermatter" target="_blank" rel="noopener noreferrer" aria-label="Gutter Matter on Facebook" className="text-background/80 hover:text-background transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" aria-label="Gutter Matter reviews on Google" className="opacity-80 hover:opacity-100 transition-opacity">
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

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Gutter Cleaning</li>
              <li>Gutter Repair & Replacement</li>
              <li>Fascia & Soffit Services</li>
              <li>Gutter Guard Installation</li>
              <li>Commercial Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <span className="text-background/80">Tunbridge Wells, Kent</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <a href="tel:+447586366303" className="text-background/80 hover:text-background transition-colors">
                  07586 366303
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <a href="mailto:info@guttermatter.com" className="text-background/80 hover:text-background transition-colors">
                  info@guttermatter.com
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-2 flex-shrink-0 text-background/80" />
                <span className="text-background/80">Open 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/80">
          <p>&copy; {new Date().getFullYear()} Gutter Matter Ltd. All rights reserved. VAT-free. Fully Insured to £5,000,000.</p>
          <p className="mt-2 text-xs text-background/60">
            {COMPANY_LEGAL_NAME} is a private limited company registered in {COMPANY_REGISTERED_IN}, company
            number {COMPANY_NUMBER}. Registered office: {COMPANY_REGISTERED_OFFICE}.
          </p>
          <p className="mt-2 text-xs">
            <Link to="/privacy" className="text-background/60 hover:text-background underline transition-colors">
              Privacy Notice
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
