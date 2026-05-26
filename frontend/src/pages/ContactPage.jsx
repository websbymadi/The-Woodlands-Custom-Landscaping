import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Clock, CheckCircle, AlertCircle } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const IMAGES = {
  hero: "https://static.prod-images.emergentagent.com/jobs/f4d5b7dc-15fa-4818-b26d-bd1381a85c50/images/f6acc8931369f7cf08587d79ac63892966bd50f09db55c155add722951bf3081.png",
};

const SERVICE_OPTIONS = [
  "Native Plant Installation",
  "Mulching & Bed Care",
  "Hardscape & Pavers",
  "Fence Installation",
  "Lawn Mowing",
  "Tree Work & Removal",
  "Pressure Washing",
  "Flower Bed Construction",
  "Other / General Inquiry",
];

const INITIAL_FORM = { name: "", phone: "", email: "", service_type: "", message: "" };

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

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error"

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.service_type || !form.message) return;
    setLoading(true);
    setStatus(null);
    try {
      await axios.post(`${BACKEND_URL}/api/estimate`, form);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border-b border-forest/20 bg-transparent py-3.5 focus:outline-none focus:border-forest transition-colors placeholder:text-[#4A5568]/40 text-[#1A1A1A] font-body text-sm rounded-none";
  const labelClass = "block text-xs uppercase tracking-widest text-[#4A5568] font-body font-semibold mb-2";

  return (
    <main data-testid="contact-page">
      {/* Hero */}
      <section className="relative h-64 sm:h-80 overflow-hidden">
        <img src={IMAGES.hero} alt="Contact us" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 max-w-[1400px] mx-auto pt-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-3"
          >
            Free Estimate
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-heading text-4xl sm:text-5xl text-white font-semibold leading-none tracking-tight"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-cream">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Form — 7 cols */}
          <div className="lg:col-span-7">
            <FadeUp>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-gold font-body block mb-4">Get In Touch</span>
              <h2 className="font-heading text-4xl sm:text-5xl text-[#1A1A1A] font-semibold leading-none tracking-tight mb-3">
                Request Your<br />Free Estimate
              </h2>
              <p className="text-[#4A5568] text-sm font-body mb-10 leading-relaxed">
                Fill out the form below and we'll get back to you within 24 hours to discuss your project.
              </p>
            </FadeUp>

            {/* Success Message */}
            {status === "success" && (
              <FadeUp>
                <div
                  data-testid="success-message"
                  className="flex items-start gap-3 bg-forest/5 border border-forest/20 p-6 mb-8"
                >
                  <CheckCircle className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-body font-semibold text-forest text-sm mb-1">Request Received!</div>
                    <p className="text-[#4A5568] text-sm font-body">
                      Thank you for reaching out. We'll contact you within 24 hours to schedule your free estimate.
                    </p>
                  </div>
                </div>
              </FadeUp>
            )}

            {/* Error Message */}
            {status === "error" && (
              <div
                data-testid="error-message"
                className="flex items-start gap-3 bg-red-50 border border-red-200 p-6 mb-8"
              >
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-body font-semibold text-red-600 text-sm mb-1">Something went wrong</div>
                  <p className="text-[#4A5568] text-sm font-body">
                    Please try again or call us directly at <a href="tel:3462805436" className="text-forest underline">346-280-5436</a>.
                  </p>
                </div>
              </div>
            )}

            <FadeUp delay={0.1}>
              <form onSubmit={handleSubmit} data-testid="estimate-form" className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className={labelClass}>Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      data-testid="form-name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      data-testid="form-phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(xxx) xxx-xxxx"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    data-testid="form-email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="service_type" className={labelClass}>Service Needed *</label>
                  <select
                    id="service_type"
                    name="service_type"
                    required
                    data-testid="form-service"
                    value={form.service_type}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer appearance-none`}
                  >
                    <option value="">Select a service...</option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>Project Description *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    data-testid="form-message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, property size, and any specific requests..."
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="form-submit-button"
                  className="bg-forest text-cream px-10 py-4 text-xs uppercase tracking-widest hover:bg-forest-light transition-colors duration-300 font-body font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>
              </form>
            </FadeUp>
          </div>

          {/* Contact Info — 4 cols */}
          <div className="lg:col-span-4 lg:col-start-9">
            <FadeUp delay={0.2}>
              <div className="bg-forest text-cream p-8 sm:p-10 sticky top-28">
                <h3 className="font-heading text-2xl font-semibold mb-8">Contact Info</h3>

                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-cream/10 flex-shrink-0">
                      <Phone className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="text-cream/60 text-xs font-body uppercase tracking-widest mb-1">Phone</p>
                      <a
                        href="tel:3462805436"
                        data-testid="contact-phone"
                        className="text-cream hover:text-gold transition-colors font-body text-sm font-semibold"
                      >
                        346-280-5436
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-cream/10 flex-shrink-0">
                      <MapPin className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="text-cream/60 text-xs font-body uppercase tracking-widest mb-1">Service Area</p>
                      <p className="text-cream/80 font-body text-sm leading-relaxed">
                        The Woodlands, Conroe,<br />Tomball, Montgomery, TX<br />& Surrounding Areas
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-cream/10 flex-shrink-0">
                      <Clock className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <p className="text-cream/60 text-xs font-body uppercase tracking-widest mb-1">Response Time</p>
                      <p className="text-cream/80 font-body text-sm">Within 24 hours</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-cream/15 mt-8 pt-8">
                  <p className="text-gold text-xs font-body uppercase tracking-widest mb-3 font-semibold">Why Call Us?</p>
                  <ul className="space-y-2.5">
                    {["Free estimates always", "No obligation quotes", "Licensed & insured", "Local & trusted", "Organic methods"].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                        <span className="text-cream/70 text-sm font-body">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://www.instagram.com/woodlandscustomlandscaping/"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-instagram"
                  className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors text-xs font-body uppercase tracking-widest mt-8"
                >
                  Follow on Instagram
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </main>
  );
}
