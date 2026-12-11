"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data";
import { SectionHead } from "./WhyUs";

export default function Process() {
  return (
    <section className="section-pad">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="How It Works"
          title="Your Healing Journey"
          sub="Four carefully guided steps from first conversation to sustained wellness."
        />

        <div className="relative mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-forest/15" />
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              <span className="font-mono text-sm text-gold block mb-4 relative z-10 bg-ivory w-fit pr-2">
                {p.step}
              </span>
              <h3 className="font-display text-lg text-forest mb-2">{p.title}</h3>
              <p className="text-sm text-charcoalSoft leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
