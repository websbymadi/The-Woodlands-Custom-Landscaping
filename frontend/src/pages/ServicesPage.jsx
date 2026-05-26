import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Sprout, Layers, Hammer, Scissors, Trees, Flower2, Fence, Droplets, ArrowRight, Phone } from "lucide-react";

const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/f6acc8931369f7cf08587d79ac63892966bd50f09db55c155add722951bf3081.png",
  planting: "https://images.unsplash.com/photo-1597201278257-3687be27d954?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  mulch: "https://images.pexels.com/photos/9890699/pexels-photo-9890699.jpeg?auto=compress&cs=tinysrgb&w=940",
  hardscape: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/8f609a063223a61898d03a692fb4ea458cb934f9d6eb8e634abdc3420a084a95.png",
  fence: "https://images.unsplash.com/photo-1775593047935-9f124b3f4e03?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  mowing: "https://images.unsplash.com/photo-1690068023694-053da714f95f?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  treeWork: "https://images.pexels.com/photos/4920293/pexels-photo-4920293.jpeg?auto=compress&cs=tinysrgb&w=940",
  pressure: "https://images.pexels.com/photos/3280078/pexels-photo-3280078.jpeg?auto=compress&cs=tinysrgb&w=940",
  flowerBed: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/e7b5d211de76eef7ebbb1f12e7a0da8b3df0043af96f1c1acc8ccb0697aa68a2.png",
};

const services = [
  {
    icon: Sprout,
    title: "Native Plant Installation",
    subtitle: "Eco-Friendly & Thriving",
    desc: "We specialize in Texas-native plants that are perfectly adapted to the local climate and soil. Native plants require less water, fewer pesticides, and provide habitat for local wildlife — all while looking stunning year-round.",
    features: ["Drought-resistant selections", "Soil assessment included", "Seasonal color planning", "Maintenance guidance"],
    image: IMAGES.planting,
  },
  {
    icon: Layers,
    title: "Mulching & Bed Care",
    subtitle: "Protection & Aesthetics",
    desc: "Fresh mulch application protects your plant roots, retains moisture, suppresses weeds, and dramatically enhances the overall look of your landscape. We use only premium organic mulch.",
    features: ["Premium organic mulch", "Bed edging & clean-up", "Weed barrier installation", "Seasonal refresh services"],
    image: IMAGES.mulch,
  },
  {
    icon: Hammer,
    title: "Hardscape Design",
    subtitle: "Patios, Paths & Walls",
    desc: "Transform your outdoor space with beautiful hardscape features. From elegant stone patios and walkways to retaining walls and pavers, we design and build functional art.",
    features: ["Custom patio design", "Walkways & pathways", "Retaining walls", "Decorative pavers"],
    image: IMAGES.hardscape,
  },
  {
    icon: Fence,
    title: "Fence Installation",
    subtitle: "Privacy & Beauty",
    desc: "A quality fence adds privacy, security, and style to your property. We install a variety of fence styles to complement your landscape and home architecture.",
    features: ["Wood privacy fences", "Decorative fencing", "Custom heights & styles", "Post & rail options"],
    image: IMAGES.fence,
  },
  {
    icon: Scissors,
    title: "Lawn Mowing",
    subtitle: "Precision Maintenance",
    desc: "Keep your lawn looking professionally manicured with our regular mowing service. We offer flexible scheduling and meticulous attention to detail on every visit.",
    features: ["Weekly or bi-weekly service", "Edging & trimming included", "Clean-up after each visit", "Seasonal adjustments"],
    image: IMAGES.mowing,
  },
  {
    icon: Trees,
    title: "Tree Work & Removal",
    subtitle: "Safe & Professional",
    desc: "From routine trimming to complete removal, our team handles tree work with safety and precision. We keep your trees healthy and your property protected.",
    features: ["Tree trimming & shaping", "Dead limb removal", "Tree removal & stump grinding", "Storm damage clean-up"],
    image: IMAGES.treeWork,
  },
  {
    icon: Droplets,
    title: "Pressure Washing",
    subtitle: "Clean & Restored",
    desc: "Restore your hardscape surfaces to like-new condition. We pressure wash driveways, walkways, patios, fences, and more to dramatically improve your property's appearance.",
    features: ["Driveway & sidewalk cleaning", "Patio & deck washing", "Fence restoration", "House exterior washing"],
    image: IMAGES.pressure,
  },
  {
    icon: Flower2,
    title: "Flower Bed Construction",
    subtitle: "Color & Elegance",
    desc: "From design to installation, we create stunning flower beds that bring color, texture, and life to your property. We select plants for continuous seasonal color.",
    features: ["Custom bed design", "Seasonal color selection", "Planting & installation", "Irrigation planning"],
    image: IMAGES.flowerBed,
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

export default function ServicesPage() {
  return (
    <main data-testid="services-page">
      {/* Hero */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img src={IMAGES.hero} alt="Landscaping services" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 max-w-[1400px] mx-auto pt-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-3"
          >
            Expert Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-heading text-4xl sm:text-5xl text-white font-semibold leading-none tracking-tight"
          >
            Our Services
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp>
            <p className="text-[#4A5568] text-base font-body max-w-2xl leading-relaxed">
              The Woodlands Custom Landscaping provides quality landscape installation and maintenance services — from flower bed construction and planting to mulching, hardscape, fences, mowing, and tree work. If you want it, we can do it.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24 sm:pb-32 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((svc, i) => (
            <FadeUp key={svc.title} delay={(i % 2) * 0.1}>
              <div data-testid={`service-detail-${i}`} className="bg-white border border-forest/10 overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-video overflow-hidden gallery-item">
                  <img src={svc.image} alt={svc.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 flex items-center justify-center bg-forest/5">
                      <svc.icon className="w-4 h-4 text-forest" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gold font-body font-semibold">{svc.subtitle}</p>
                    </div>
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-[#1A1A1A] mb-3">{svc.title}</h3>
                  <p className="text-[#4A5568] text-sm font-body leading-relaxed mb-6">{svc.desc}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 flex-shrink-0" />
                        <span className="text-[#4A5568] text-xs font-body">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 sm:px-12 lg:px-24 bg-forest" data-testid="services-cta">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-cream font-semibold leading-tight mb-3">
              Ready to Get Started?
            </h2>
            <p className="text-cream/70 text-sm font-body">Contact us today for your FREE estimate.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              data-testid="services-cta-estimate"
              className="bg-gold text-[#1A1A1A] px-8 py-4 text-xs uppercase tracking-widest hover:bg-[#D4AD82] transition-colors duration-300 font-body font-semibold"
            >
              Free Estimate
            </Link>
            <a
              href="tel:3462805436"
              data-testid="services-cta-phone"
              className="border border-cream/40 text-cream px-8 py-4 text-xs uppercase tracking-widest hover:bg-cream/10 transition-colors duration-300 font-body flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> 346-280-5436
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
