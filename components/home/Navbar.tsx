"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#treatments", label: "Treatments" },
  { href: "#conditions", label: "Diseases We Treat" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ivory/95 backdrop-blur shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-content mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#home" className="font-display text-xl font-medium text-forest tracking-tight">
          Swasi <span className="text-gold">Healthcare</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 font-body text-sm text-charcoalSoft">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-forest transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://wa.me/918095809564"
            className="text-sm font-medium text-forest border border-forest/30 rounded-full px-4 py-2 hover:bg-forest/5 transition-colors"
          >
            WhatsApp Consultation
          </a>
          <a
            href="#contact"
            className="text-sm font-medium bg-forest text-ivory rounded-full px-5 py-2 hover:bg-forestDeep transition-colors"
          >
            Book Appointment
          </a>
        </div>

        <button
          className="lg:hidden text-forest"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden bg-ivory border-t border-forest/10 px-6 py-4"
        >
          <ul className="flex flex-col gap-4 font-body text-charcoalSoft">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="inline-block bg-forest text-ivory rounded-full px-5 py-2 text-sm">
                Book Appointment
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
