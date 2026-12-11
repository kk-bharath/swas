"use client";

import { motion } from "framer-motion";
import { treatments } from "@/lib/data";
import { SectionHead } from "./WhyUs";

export default function Treatments() {
  return (
    <section id="treatments" className="section-pad bg-forest/[0.03]">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Treatments"
          title="Our Specialized Treatments"
          sub="Eight authentic healing systems, delivered with modern clinical standards and personalised protocols."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {treatments.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group bg-ivory rounded-2xl overflow-hidden border border-forest/10 hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden bg-forest/10">
                <img
                  src={`/images/svc-${t.title.toLowerCase().replace(/\s+/g, "-")}.jpg`}
                  alt={`${t.title} treatment at Swasi Healthcare`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-forest mb-2">{t.title}</h3>
                <p className="text-sm text-charcoalSoft leading-relaxed mb-4">{t.body}</p>
                <a href="#contact" className="text-sm font-medium text-gold hover:text-forest transition-colors">
                  Learn More →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
