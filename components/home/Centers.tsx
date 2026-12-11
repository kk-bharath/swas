"use client";

import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import { centers } from "@/lib/data";
import { SectionHead } from "./WhyUs";

export default function Centers() {
  return (
    <section className="section-pad bg-forest/[0.03]">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Our Centers"
          title="Visit Our Centers"
          sub="Walk into either of our wellness centres in Tamil Nadu, or book a consultation online."
        />

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {centers.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-2xl overflow-hidden border border-forest/10 bg-ivory"
            >
              <div className="aspect-video">
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  title={`Map to ${c.name}`}
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-forest mb-3">{c.name}</h3>
                <p className="flex items-start gap-2 text-sm text-charcoalSoft mb-2">
                  <MapPin size={16} className="mt-0.5 text-gold shrink-0" />
                  {c.address}
                </p>
                <a href={`tel:${c.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2 text-sm text-forest font-medium">
                  <Phone size={16} className="text-gold" />
                  {c.phone}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
