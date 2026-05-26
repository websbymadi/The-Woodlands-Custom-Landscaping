import React from "react";
import { Link } from "react-router-dom";
import { Leaf, Phone, MapPin, Star } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    "Native Plant Installation",
    "Mulching & Bed Care",
    "Hardscape Design",
    "Fence Installation",
    "Lawn Mowing",
    "Tree Work",
    "Pressure Washing",
    "Flower Beds",
  ];

  return (
    <footer className="bg-[#111811] text-cream">
      <div className="px-6 sm:px-12 lg:px-24 py-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand - 4 cols */}
          <div className="md:col-span-4">
            <Link to="/" data-testid="footer-logo" className="flex items-center gap-2.5 mb-5">
              <Leaf className="w-5 h-5 text-gold" />
              <div className="leading-tight">
                <div className="font-heading font-semibold text-cream text-sm uppercase tracking-[0.12em]">
                  The Woodlands
                </div>
                <div className="font-heading text-gold text-xs uppercase tracking-[0.15em]">
                  Custom Landscaping
                </div>
              </div>
            </Link>
            <p className="text-cream/60 text-sm font-body leading-relaxed mb-6">
              Serving The Woodlands & surrounding areas. Specializing in native plants & organic landscaping. Founded by Brenton Brown.
            </p>
            <div className="flex items-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-gold" />
              ))}
              <span className="text-cream/60 text-sm font-body ml-2">5.0 Rated</span>
            </div>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/woodlandscustomlandscaping/"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-instagram"
                className="text-cream/50 hover:text-gold transition-colors text-xs font-body uppercase tracking-widest"
              >
                Instagram
              </a>
              <span className="text-cream/20">|</span>
              <a
                href="https://www.facebook.com/search/top?q=The%20Woodlands%20Custom%20Landscaping"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-facebook"
                className="text-cream/50 hover:text-gold transition-colors text-xs font-body uppercase tracking-widest"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Services - 3 cols */}
          <div className="md:col-span-3">
            <h4 className="font-heading text-gold text-base uppercase tracking-widest mb-6 font-semibold">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-cream/60 hover:text-gold transition-colors text-sm font-body"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links - 2 cols */}
          <div className="md:col-span-2">
            <h4 className="font-heading text-gold text-base uppercase tracking-widest mb-6 font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Gallery", path: "/gallery" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    data-testid={`footer-link-${link.name.toLowerCase()}`}
                    className="text-cream/60 hover:text-gold transition-colors text-sm font-body"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact - 3 cols */}
          <div className="md:col-span-3">
            <h4 className="font-heading text-gold text-base uppercase tracking-widest mb-6 font-semibold">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:3462805436"
                  data-testid="footer-phone"
                  className="text-cream/70 hover:text-gold transition-colors text-sm font-body"
                >
                  346-280-5436
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-cream/60 text-sm font-body leading-relaxed">
                  The Woodlands & Surrounding Areas
                  <br />
                  Conroe, TX
                </span>
              </div>
              <div className="pt-2">
                <Link
                  to="/contact"
                  data-testid="footer-estimate-cta"
                  className="inline-block bg-gold text-[#1A1A1A] px-6 py-2.5 text-xs uppercase tracking-widest hover:bg-[#D4AD82] transition-colors duration-300 font-body font-semibold"
                >
                  Get Free Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream/40 text-xs font-body uppercase tracking-widest">
            © {currentYear} The Woodlands Custom Landscaping. All rights reserved.
          </p>
          <p className="text-cream/30 text-xs font-body">
            Serving The Woodlands, Conroe, Tomball &amp; Montgomery, TX
          </p>
        </div>
      </div>
    </footer>
  );
}
