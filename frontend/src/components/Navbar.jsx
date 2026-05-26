import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Leaf, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isLight = scrolled || mobileOpen;

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isLight
          ? "bg-cream/95 backdrop-blur-xl shadow-sm border-b border-forest/10"
          : "bg-black/20 backdrop-blur-sm"
      }`}
    >
      <div className="px-6 sm:px-12 lg:px-24 flex justify-between items-center h-20 max-w-[1400px] mx-auto">
        {/* Logo */}
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-2.5 flex-shrink-0">
          <Leaf className={`w-5 h-5 ${isLight ? "text-forest" : "text-white"}`} />
          <div className="leading-tight">
            <div className={`font-heading font-semibold text-sm sm:text-base uppercase tracking-[0.12em] leading-tight ${isLight ? "text-[#1A1A1A]" : "text-white"}`}>
              The Woodlands
            </div>
            <div className={`font-heading text-[10px] sm:text-xs uppercase tracking-[0.15em] leading-tight ${isLight ? "text-gold" : "text-white/70"}`}>
              Custom Landscaping
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
                className={({ isActive }) =>
                  `font-body text-xs uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isActive
                      ? isLight ? "text-forest font-semibold" : "text-white font-semibold"
                      : isLight ? "text-[#4A5568] hover:text-forest" : "text-white/80 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:3462805436"
            data-testid="nav-phone"
            className={`flex items-center gap-1.5 font-body text-sm transition-colors ${isLight ? "text-forest" : "text-white/80 hover:text-white"}`}
          >
            <Phone className="w-3.5 h-3.5" />
            346-280-5436
          </a>
          <Link
            to="/contact"
            data-testid="nav-cta-button"
            className={`font-body px-6 py-2.5 text-xs uppercase tracking-widest transition-colors duration-300 ${
              isLight
                ? "bg-forest text-cream hover:bg-forest-light"
                : "bg-white/20 text-white border border-white/40 hover:bg-white hover:text-forest"
            }`}
          >
            Free Estimate
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="mobile-menu-button"
          className={`md:hidden p-2 transition-colors ${isLight ? "text-[#1A1A1A]" : "text-white"}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-cream border-t border-forest/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-1 max-w-[1400px] mx-auto">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  data-testid={`mobile-nav-${link.name.toLowerCase()}`}
                  className={({ isActive }) =>
                    `font-body text-sm uppercase tracking-widest py-3 border-b border-forest/10 ${
                      isActive ? "text-forest font-semibold" : "text-[#4A5568]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <a
                href="tel:3462805436"
                data-testid="mobile-phone"
                className="flex items-center gap-2 text-forest font-body text-sm py-3"
              >
                <Phone className="w-4 h-4" />
                346-280-5436
              </a>
              <Link
                to="/contact"
                data-testid="mobile-cta-button"
                className="bg-forest text-cream px-6 py-3 text-xs uppercase tracking-widest text-center mt-2 font-body font-semibold hover:bg-forest-light transition-colors"
              >
                Free Estimate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
