import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Leaf, Shield, Star, MapPin, ArrowRight } from "lucide-react";

const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/f6acc8931369f7cf08587d79ac63892966bd50f09db55c155add722951bf3081.png",
  founder: "https://images.pexels.com/photos/4920288/pexels-photo-4920288.jpeg?auto=compress&cs=tinysrgb&w=940",
  work1: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/8f609a063223a61898d03a692fb4ea458cb934f9d6eb8e634abdc3420a084a95.png",
  work2: "https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&w=940",
};

const values = [
  {
    icon: Leaf,
    title: "Native & Organic",
    desc: "We prioritize Texas-native plants and organic methods that work with nature, not against it. Better for your yard, better for the environment.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    desc: "Every project receives our full attention and expert craftsmanship. We don't cut corners — your satisfaction is our standard.",
  },
  {
    icon: Star,
    title: "5-Star Service",
    desc: "Our 5.0-star rating reflects our commitment to exceptional customer service, from the first call to the final walkthrough.",
  },
  {
    icon: MapPin,
    title: "Local Experts",
    desc: "We know The Woodlands landscape inside and out. Our local expertise means we select plants and designs that thrive in your specific environment.",
  },
];

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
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

export default function AboutPage() {
  return (
    <main data-testid="about-page">
      {/* Hero */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img src={IMAGES.hero} alt="About The Woodlands Custom Landscaping" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 max-w-[1400px] mx-auto pt-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-3"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-heading text-4xl sm:text-5xl text-white font-semibold leading-none tracking-tight"
          >
            About Us
          </motion.h1>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <div className="relative gallery-item overflow-hidden">
              <img src={IMAGES.founder} alt="Professional landscaping work" className="w-full aspect-[4/5] object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest to-transparent p-8">
                <div className="font-heading text-xl text-cream font-semibold">Brenton Brown</div>
                <div className="text-gold text-xs font-body uppercase tracking-widest mt-1">Founder &amp; Owner</div>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-5">The Story</span>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#1A1A1A] font-semibold leading-none tracking-tight mb-8">
              Yards as<br />Works of Art
            </h2>
            <div className="space-y-5 text-[#4A5568] text-base font-body leading-relaxed">
              <p>
                "I founded The Woodlands Custom Landscaping to give people the chance to turn their yards into a piece of art, and to give them the option for eco-friendly landscaping."
              </p>
              <p>
                Brenton Brown started the company with a vision: that every homeowner in The Woodlands deserved a beautiful, sustainable outdoor space. With a background in telecommunications and a lifelong passion for nature, Brenton combined his entrepreneurial spirit with deep knowledge of the Texas landscape.
              </p>
              <p>
                Today, The Woodlands Custom Landscaping serves hundreds of satisfied homeowners across The Woodlands, Conroe, Tomball, and Montgomery — delivering premium results with organic, eco-conscious methods on every single project.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-6">
              <div>
                <div className="font-heading text-4xl text-forest font-semibold">310+</div>
                <div className="text-[#4A5568]/70 text-xs font-body uppercase tracking-widest mt-1">Satisfied Clients</div>
              </div>
              <div className="w-px bg-forest/20" />
              <div>
                <div className="font-heading text-4xl text-forest font-semibold">5.0</div>
                <div className="text-[#4A5568]/70 text-xs font-body uppercase tracking-widest mt-1">Star Rating</div>
              </div>
              <div className="w-px bg-forest/20" />
              <div>
                <div className="font-heading text-4xl text-forest font-semibold">100%</div>
                <div className="text-[#4A5568]/70 text-xs font-body uppercase tracking-widest mt-1">Organic Methods</div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-forest">
        <div className="max-w-[1400px] mx-auto text-center">
          <FadeUp>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-5">Our Mission</span>
            <blockquote className="font-heading text-3xl sm:text-4xl lg:text-5xl text-cream font-medium leading-tight tracking-tight max-w-4xl mx-auto mb-8">
              "Quality landscape installation services ranging from flower bed construction, planting, mulching, and more. If you want it, we can do it."
            </blockquote>
            <cite className="text-cream/50 text-sm font-body uppercase tracking-widest not-italic">
              The Woodlands Custom Landscaping
            </cite>
          </FadeUp>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="mb-16">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-4">What We Stand For</span>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#1A1A1A] font-semibold leading-none tracking-tight">
              Our Values
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.1}>
                <div data-testid={`value-card-${i}`} className="flex gap-6 bg-white border border-forest/10 p-8">
                  <div className="w-12 h-12 flex items-center justify-center bg-forest/5 flex-shrink-0">
                    <v.icon className="w-5 h-5 text-forest" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-[#1A1A1A] mb-2">{v.title}</h3>
                    <p className="text-[#4A5568] text-sm font-body leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Work Preview */}
      <section className="pb-24 sm:pb-32 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp className="mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl text-[#1A1A1A] font-semibold leading-tight">
              See Our Work
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FadeUp delay={0.05} className="gallery-item overflow-hidden aspect-video">
              <img src={IMAGES.work1} alt="Hardscape project" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </FadeUp>
            <FadeUp delay={0.1} className="gallery-item overflow-hidden aspect-video">
              <img src={IMAGES.work2} alt="Full property landscaping" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </FadeUp>
          </div>
          <FadeUp delay={0.2} className="mt-8">
            <Link
              to="/gallery"
              data-testid="about-gallery-link"
              className="inline-flex items-center gap-2 border border-forest text-forest px-8 py-4 text-xs uppercase tracking-widest hover:bg-forest hover:text-cream transition-colors duration-300 font-body font-semibold"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 px-6 sm:px-12 lg:px-24 bg-cream-dark">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-4">Where We Serve</span>
            <h2 className="font-heading text-3xl sm:text-4xl text-[#1A1A1A] font-semibold leading-tight mb-8">
              Service Area
            </h2>
            <div className="flex flex-wrap gap-3">
              {["The Woodlands", "Conroe", "Tomball", "Montgomery", "Spring", "Cypress", "Magnolia", "Katy"].map((area) => (
                <span key={area} className="border border-forest/20 text-forest text-sm font-body px-4 py-2 font-medium">
                  {area}, TX
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
