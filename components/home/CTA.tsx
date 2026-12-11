"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="contact" className="section-pad">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-forest text-ivory px-8 py-16 lg:py-20 text-center"
        >
          <svg
            className="absolute -left-16 -bottom-16 opacity-10"
            width="320"
            height="320"
            viewBox="0 0 320 320"
            fill="none"
          >
            <path d="M20 300C120 220 80 140 180 100C240 76 260 40 300 20" stroke="#C99A3B" strokeWidth="8" strokeLinecap="round" />
          </svg>

          <h2 className="font-display text-3xl lg:text-4xl max-w-xl mx-auto relative">
            Start Your Natural Healing Journey Today
          </h2>
          <p className="mt-4 text-ivory/70 max-w-lg mx-auto relative">
            Book your consultation and discover a personalized treatment plan designed
            to help you achieve lasting wellness naturally.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 relative">
            <a
              href="tel:+919840011223"
              className="bg-gold text-forestDeep rounded-full px-7 py-3.5 font-medium hover:bg-goldSoft transition-colors"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/918095809564"
              className="border border-ivory/30 rounded-full px-7 py-3.5 font-medium hover:bg-ivory/10 transition-colors"
            >
              WhatsApp Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
