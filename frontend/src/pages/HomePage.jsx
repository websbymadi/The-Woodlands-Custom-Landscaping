import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Sprout, Layers, Hammer, Scissors, Trees, Flower2, ChevronDown, Star, ArrowRight } from "lucide-react";

const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/f6acc8931369f7cf08587d79ac63892966bd50f09db55c155add722951bf3081.png",
  hardscape: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/8f609a063223a61898d03a692fb4ea458cb934f9d6eb8e634abdc3420a084a95.png",
  flowerBed: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/e7b5d211de76eef7ebbb1f12e7a0da8b3df0043af96f1c1acc8ccb0697aa68a2.png",
  about: "https://images.pexels.com/photos/4920288/pexels-photo-4920288.jpeg?auto=compress&cs=tinysrgb&w=940",
  gallery1: "https://images.unsplash.com/photo-1668120089662-42642838cfef?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  gallery2: "https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&w=940",
  gallery3: "https://images.pexels.com/photos/3280078/pexels-photo-3280078.jpeg?auto=compress&cs=tinysrgb&w=940",
};

const services = [
  { icon: Sprout, title: "Native Plant Installation", desc: "Texas-native plants that thrive in local soil and climate, requiring less water and maintenance." },
  { icon: Layers, title: "Mulching & Bed Care", desc: "Premium mulch installation that protects roots, retains moisture, and enhances curb appeal." },
  { icon: Hammer, title: "Hardscape Design", desc: "Patios, walkways, retaining walls, and pavers that transform your outdoor living space." },
  { icon: Scissors, title: "Lawn Mowing", desc: "Regular precision mowing to keep your lawn looking manicured and healthy year-round." },
  { icon: Trees, title: "Tree Work", desc: "Expert tree trimming, shaping, and removal services to keep your property safe and beautiful." },
  { icon: Flower2, title: "Flower Bed Construction", desc: "Custom-designed flower beds that add color and elegance to your property." },
];

const stats = [
  { value: "310+", label: "Happy Clients" },
  { value: "5.0", label: "Star Rating" },
  { value: "100%", label: "Organic Methods" },
  { value: "Free", label: "Estimates" },
];

const testimonials = [
  { name: "Sarah M.", location: "The Woodlands, TX", text: "Brenton and his team completely transformed our backyard. They used beautiful native Texas plants that are thriving. Our yard has never looked better!", rating: 5 },
  { name: "Michael R.", location: "Conroe, TX", text: "Professional, punctual, and did an incredible job on our flower beds and mulching. Already got compliments from every neighbor on the street.", rating: 5 },
  { name: "Jennifer L.", location: "The Woodlands, TX", text: "Best landscaping decision we ever made. They use organic methods which was very important to us. Truly custom work — exactly what we envisioned.", rating: 5 },
];

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <main data-testid="home-page">
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] overflow-hidden" data-testid="hero-section">
        <img src={IMAGES.hero} alt="Luxury Texas landscaping" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 max-w-[1400px] mx-auto pt-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.25em] font-bold text-gold mb-5 font-body block"
          >
            The Woodlands, TX &amp; Surrounding Areas
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-5xl sm:text-6xl lg:text-[76px] text-white font-semibold leading-none tracking-tight mb-6"
          >
            Crafted for<br />the Texas<br />Landscape
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="text-white/70 text-base sm:text-lg max-w-lg mb-10 font-body leading-relaxed"
          >
            Native plants &amp; organic landscaping. Exceptional craftsmanship serving The Woodlands and surrounding areas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              data-testid="hero-cta-estimate"
              className="bg-forest text-cream px-8 py-4 text-xs uppercase tracking-widest hover:bg-forest-light transition-colors duration-300 font-body font-semibold"
            >
              Get Free Estimate
            </Link>
            <Link
              to="/gallery"
              data-testid="hero-cta-gallery"
              className="border border-white/60 text-white px-8 py-4 text-xs uppercase tracking-widest hover:bg-white hover:text-forest transition-colors duration-300 font-body"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator">
          <ChevronDown className="w-5 h-5 text-white/50" />
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-forest py-12 px-6 sm:px-12 lg:px-24" data-testid="stats-section">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.1}>
              <div className="text-center md:text-left">
                <div className="font-heading text-4xl sm:text-5xl text-gold font-semibold leading-none">{stat.value}</div>
                <div className="text-cream/70 text-xs uppercase tracking-widest font-body mt-2">{stat.label}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream" data-testid="services-overview-section">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-4">What We Offer</span>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#1A1A1A] font-semibold leading-none tracking-tight mb-4">
              Comprehensive<br />Landscaping Services
            </h2>
            <p className="text-[#4A5568] text-base max-w-xl font-body mb-16 leading-relaxed">
              From native plant installations to hardscape design, we deliver premium results with organic methods for every project.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <FadeUp key={svc.title} delay={i * 0.08}>
                <div
                  data-testid={`service-card-${i}`}
                  className="bg-white border border-forest/10 p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group cursor-default"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-forest/5 mb-6 group-hover:bg-forest group-hover:text-cream transition-colors duration-300">
                    <svc.icon className="w-5 h-5 text-forest group-hover:text-cream transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-[#1A1A1A] mb-3">{svc.title}</h3>
                  <p className="text-[#4A5568] text-sm font-body leading-relaxed">{svc.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3} className="mt-12 text-center md:text-left">
            <Link
              to="/services"
              data-testid="view-all-services-btn"
              className="inline-flex items-center gap-2 border border-forest text-forest px-8 py-4 text-xs uppercase tracking-widest hover:bg-forest hover:text-cream transition-colors duration-300 font-body font-semibold"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* WHY CHOOSE US — Split */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream-dark" data-testid="why-us-section">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeUp>
            <div className="relative overflow-hidden gallery-item aspect-[4/3]">
              <img src={IMAGES.about} alt="Landscaping professional at work" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 bg-forest text-cream px-6 py-4">
                <div className="font-heading text-lg font-semibold">Organic Methods Only</div>
                <div className="text-cream/70 text-xs font-body uppercase tracking-widest">Eco-Friendly &amp; Sustainable</div>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-5">Why Choose Us</span>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#1A1A1A] font-semibold leading-none tracking-tight mb-6">
              Your Yard,<br />Our Passion
            </h2>
            <p className="text-[#4A5568] text-base font-body leading-relaxed mb-8">
              "I founded The Woodlands Custom Landscaping to give people the chance to turn their yards into a piece of art, and to give them the option for eco-friendly landscaping."
            </p>
            <p className="text-[#4A5568]/70 text-sm font-body mb-1 uppercase tracking-widest">— Brenton Brown</p>
            <p className="text-gold text-sm font-body mb-10">Founder &amp; Owner</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Texas Native Plant Specialists",
                "100% Organic Methods",
                "Free Estimates Always",
                "Local Woodlands Experts",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0" />
                  <span className="text-[#4A5568] text-sm font-body">{item}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream" data-testid="gallery-preview-section">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-4">Our Work</span>
              <h2 className="font-heading text-4xl sm:text-5xl text-[#1A1A1A] font-semibold leading-none tracking-tight">
                Recent Projects
              </h2>
            </div>
            <Link
              to="/gallery"
              data-testid="gallery-preview-link"
              className="inline-flex items-center gap-2 text-forest text-xs uppercase tracking-widest font-body font-semibold hover:gap-3 transition-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <FadeUp delay={0.05} className="md:col-span-7 gallery-item overflow-hidden aspect-[4/3]">
              <img src={IMAGES.hardscape} alt="Hardscape design project" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </FadeUp>
            <div className="md:col-span-5 grid grid-rows-2 gap-4">
              <FadeUp delay={0.1} className="gallery-item overflow-hidden aspect-[4/3]">
                <img src={IMAGES.gallery1} alt="Landscaping project" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </FadeUp>
              <FadeUp delay={0.15} className="gallery-item overflow-hidden aspect-[4/3]">
                <img src={IMAGES.flowerBed} alt="Flower bed installation" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-forest" data-testid="testimonials-section">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-4">Client Reviews</span>
            <h2 className="font-heading text-4xl sm:text-5xl text-cream font-semibold leading-none tracking-tight">
              What Our Clients Say
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <div
                  data-testid={`testimonial-${i}`}
                  className="bg-forest-light/50 border border-cream/10 p-8"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                    ))}
                  </div>
                  <p className="text-cream/80 text-sm font-body leading-relaxed mb-8 italic">
                    "{t.text}"
                  </p>
                  <div className="border-t border-cream/10 pt-5">
                    <div className="font-heading text-cream font-semibold text-base">{t.name}</div>
                    <div className="text-gold text-xs font-body uppercase tracking-widest mt-0.5">{t.location}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream" data-testid="bottom-cta-section">
        <div className="max-w-[1400px] mx-auto text-center">
          <FadeUp>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-5">Ready to Start?</span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-[#1A1A1A] font-semibold leading-none tracking-tight mb-6">
              Transform Your<br />Outdoor Space Today
            </h2>
            <p className="text-[#4A5568] text-base font-body max-w-xl mx-auto mb-10 leading-relaxed">
              Contact us for a FREE estimate. We serve The Woodlands, Conroe, Tomball, Montgomery, and surrounding areas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                data-testid="bottom-cta-estimate"
                className="bg-forest text-cream px-10 py-4 text-xs uppercase tracking-widest hover:bg-forest-light transition-colors duration-300 font-body font-semibold"
              >
                Request Free Estimate
              </Link>
              <a
                href="tel:3462805436"
                data-testid="bottom-cta-phone"
                className="border border-forest text-forest px-10 py-4 text-xs uppercase tracking-widest hover:bg-forest hover:text-cream transition-colors duration-300 font-body font-semibold"
              >
                Call 346-280-5436
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
