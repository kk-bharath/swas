"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials, stats } from "@/lib/data";
import { SectionHead } from "./WhyUs";
import AnimatedCounter from "../ui/AnimatedCounter";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const t = testimonials[index];

  return (
    <section id="testimonials" className="section-pad bg-forest text-ivory">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <p className="eyebrow mb-4 text-gold text-center">Patient Success Stories</p>
        <h2 className="font-display text-3xl lg:text-4xl text-center">What Our Patients Say</h2>
        <p className="text-center text-ivory/70 mt-4 max-w-2xl mx-auto">
          Real recoveries from people who chose natural, root-cause treatment.
        </p>

        <div className="relative max-w-2xl mx-auto mt-14 min-h-[220px]">
          <Quote className="text-gold/40 mb-4" size={32} />
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 40 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <p className="font-display text-xl lg:text-2xl leading-relaxed italic">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gold/20 flex items-center justify-center font-mono text-sm text-gold">
                  {t.initials}
                </div>
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-ivory/60">{t.tag}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4 mt-10">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center hover:bg-ivory/10 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-ivory/25 flex items-center justify-center hover:bg-ivory/10 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
            <div className="flex gap-1.5 ml-2">
              {testimonials.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20 border-t border-ivory/10 pt-10 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-mono text-2xl lg:text-3xl text-gold">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <p className="text-sm text-ivory/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
