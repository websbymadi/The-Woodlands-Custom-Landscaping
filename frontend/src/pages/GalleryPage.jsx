import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";

const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/f6acc8931369f7cf08587d79ac63892966bd50f09db55c155add722951bf3081.png",
};

const galleryItems = [
  { id: 1, src: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/8f609a063223a61898d03a692fb4ea458cb934f9d6eb8e634abdc3420a084a95.png", alt: "Elegant hardscape and retaining wall", label: "Hardscape Design", span: "md:col-span-2" },
  { id: 2, src: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/e7b5d211de76eef7ebbb1f12e7a0da8b3df0043af96f1c1acc8ccb0697aa68a2.png", alt: "Luxury outdoor patio and flower bed", label: "Flower Bed & Patio", span: "" },
  { id: 3, src: "https://images.unsplash.com/photo-1597201278257-3687be27d954?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85", alt: "Beautiful garden planting", label: "Native Planting", span: "" },
  { id: 4, src: "https://images.unsplash.com/photo-1668120089662-42642838cfef?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85", alt: "Manicured lawn and garden", label: "Lawn Maintenance", span: "" },
  { id: 5, src: "https://images.pexels.com/photos/8143683/pexels-photo-8143683.jpeg?auto=compress&cs=tinysrgb&w=940", alt: "Brick home with landscape design", label: "Full Property Design", span: "md:col-span-2" },
  { id: 6, src: "https://images.pexels.com/photos/4920288/pexels-photo-4920288.jpeg?auto=compress&cs=tinysrgb&w=940", alt: "Professional landscaping work", label: "Professional Service", span: "" },
  { id: 7, src: "https://images.pexels.com/photos/3280078/pexels-photo-3280078.jpeg?auto=compress&cs=tinysrgb&w=940", alt: "Manicured estate aerial view", label: "Estate Landscaping", span: "" },
  { id: 8, src: "https://images.pexels.com/photos/4920293/pexels-photo-4920293.jpeg?auto=compress&cs=tinysrgb&w=940", alt: "Tree work and trimming", label: "Tree Work", span: "" },
  { id: 9, src: "https://images.unsplash.com/photo-1690068023694-053da714f95f?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85", alt: "Professional lawn mowing", label: "Lawn Mowing", span: "" },
];

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <main data-testid="gallery-page">
      {/* Hero */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img src={IMAGES.hero} alt="Our work gallery" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 max-w-[1400px] mx-auto pt-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-3"
          >
            Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-heading text-4xl sm:text-5xl text-white font-semibold leading-none tracking-tight"
          >
            Our Work
          </motion.h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto">
          <FadeUp>
            <p className="text-[#4A5568] text-base font-body max-w-2xl leading-relaxed">
              Every project we complete is a reflection of our commitment to quality and craftsmanship. Browse through some of our recent landscaping transformations across The Woodlands and surrounding areas.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 sm:pb-32 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <FadeUp key={item.id} delay={(i % 3) * 0.08} className={`${item.span}`}>
              <button
                data-testid={`gallery-item-${item.id}`}
                onClick={() => setLightbox(item)}
                className="gallery-item overflow-hidden w-full text-left group relative"
              >
                <div className="aspect-video">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                  <span className="text-white font-heading text-lg font-semibold">{item.label}</span>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
            data-testid="lightbox-overlay"
          >
            <button
              onClick={() => setLightbox(null)}
              data-testid="lightbox-close"
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img src={lightbox.src} alt={lightbox.alt} className="w-full max-h-[80vh] object-contain" />
              <p className="text-white/60 text-sm font-body text-center mt-4">{lightbox.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 px-6 sm:px-12 lg:px-24 bg-forest" data-testid="gallery-cta">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-cream font-semibold leading-tight mb-4">
            Love What You See?
          </h2>
          <p className="text-cream/70 text-sm font-body mb-8">
            Let us transform your property. Contact us for a free estimate today.
          </p>
          <Link
            to="/contact"
            data-testid="gallery-cta-btn"
            className="inline-block bg-gold text-[#1A1A1A] px-10 py-4 text-xs uppercase tracking-widest hover:bg-[#D4AD82] transition-colors duration-300 font-body font-semibold"
          >
            Get Your Free Estimate
          </Link>
        </div>
      </section>
    </main>
  );
}
