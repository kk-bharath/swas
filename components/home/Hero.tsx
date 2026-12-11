"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "../ui/AnimatedCounter";
import { stats } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
      {/* ambient vine watermark */}
      <svg
        className="absolute -right-24 -top-10 opacity-[0.06] pointer-events-none"
        width="520"
        height="520"
        viewBox="0 0 520 520"
        fill="none"
      >
        <path
          d="M40 480C160 400 120 280 220 240C320 200 300 80 460 40"
          stroke="#1F3D2B"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-content mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center relative">
        <div>
          <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show" className="eyebrow mb-5">
            Natural Healing · Holistic Wellness
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] text-forest"
          >
            Heal naturally.
            <br />
            Live <span className="italic text-gold">healthier.</span>
            <br />
            Transform your life.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 text-charcoalSoft text-base lg:text-lg max-w-md"
          >
            Experience personalized healing through Ayurveda, Siddha, Naturopathy,
            Panchakarma, Acupuncture, Varma Therapy and Herbal Medicine. We treat
            the root cause, not just the symptoms..
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="bg-forest text-ivory rounded-full px-7 py-3.5 font-medium hover:bg-forestDeep transition-colors"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/918095809564"
              className="border border-forest/30 text-forest rounded-full px-7 py-3.5 font-medium hover:bg-forest/5 transition-colors"
            >
              Free Consultation
            </a>
          </motion.div>

          <motion.ul
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-charcoalSoft"
          >
            {["Natural Healing", "Experienced Practitioners", "Personalized Care", "Long-Term Wellness"].map(
              (t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {t}
                </li>
              )
            )}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[2rem] bg-forest/10 overflow-hidden">
            <img
              src="/images/swasi banner.png"
              alt="Serene Ayurveda treatment room at a Swasi Healthcare wellness centre"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      <div className="max-w-content mx-auto px-6 lg:px-10 mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-forest/10 pt-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="font-mono text-3xl lg:text-4xl text-forest">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </div>
            <p className="text-sm text-charcoalSoft mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
