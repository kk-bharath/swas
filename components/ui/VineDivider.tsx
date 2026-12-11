"use client";

import { motion } from "framer-motion";

// Signature element: a single hand-drawn vine that "grows" in on scroll —
// referencing the leaf pouches (Elakizhi) and herbal formulations at the
// heart of the practice. Used sparingly as a section divider.
export default function VineDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`w-full flex justify-center py-2 ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg
        width="220"
        height="36"
        viewBox="0 0 220 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M2 18C40 2 70 34 110 18C150 2 180 34 218 18"
          stroke="#C99A3B"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        {[38, 92, 146, 200].map((cx, i) => (
          <motion.circle
            key={cx}
            cx={cx}
            cy={i % 2 === 0 ? 10 : 26}
            r="3"
            fill="#1F3D2B"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.9 + i * 0.15 }}
          />
        ))}
      </svg>
    </div>
  );
}
