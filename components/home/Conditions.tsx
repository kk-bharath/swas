"use client";

import { motion } from "framer-motion";
import { conditions } from "@/lib/data";
import { SectionHead } from "./WhyUs";

export default function Conditions() {
  return (
    <section id="conditions" className="section-pad">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Diseases We Treat"
          title="Conditions We Help Manage"
          sub="From metabolic disorders to chronic pain, our protocols address the underlying imbalance."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {conditions.map((c) => (
            <motion.span
              key={c}
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.35 }}
              className="px-5 py-2.5 rounded-full border border-forest/15 text-sm text-forest bg-white/60 hover:bg-forest hover:text-ivory hover:border-forest transition-colors cursor-default"
            >
              {c}
            </motion.span>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-block text-sm font-medium border border-forest/30 text-forest rounded-full px-6 py-3 hover:bg-forest/5 transition-colors"
          >
            View All Conditions
          </a>
        </div>
      </div>
    </section>
  );
}
