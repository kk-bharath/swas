"use client";

import { motion } from "framer-motion";
import { team } from "@/lib/data";
import { SectionHead } from "./WhyUs";

export default function Team() {
  return (
    <section className="section-pad">
      <div className="max-w-content mx-auto px-6 lg:px-10">
        <SectionHead
          eyebrow="Our Team"
          title="Meet Our Healthcare Experts"
          sub="Qualified physicians and therapists dedicated to authentic, evidence-informed natural care."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {team.map((member, i) => (
            <motion.div
              key={member.qualification}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-forest/10 mb-4">
                <img
                  src="/images/doctor.jpg"
                  alt={`${member.name}, ${member.qualification} at Swasi Healthcare`}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display text-lg text-forest">{member.name}</h3>
              <p className="text-sm text-charcoalSoft mt-1">{member.qualification}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
