"use client";

import { motion } from "framer-motion";
import { whyUs } from "@/lib/data";
import VineDivider from "../ui/VineDivider";

export default function WhyUs() {
  return (
    <section id="about" className="section-pad">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <SectionHead eyebrow="Why Swasi" title="Why Patients Trust Swasi Healthcare"
          sub="A comprehensive healing approach focused on long-term health and wellness." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="bg-white/60 border border-forest/10 rounded-2xl p-7 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center mb-5">
                <span className="w-2 h-2 rounded-full bg-gold" />
              </div>
              <h3 className="font-display text-lg text-forest mb-2">{item.title}</h3>
              <p className="text-sm text-charcoalSoft leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <VineDivider />
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  center = true,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto" : ""}>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="eyebrow mb-4"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-display text-3xl lg:text-4xl text-forest"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-charcoalSoft"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
