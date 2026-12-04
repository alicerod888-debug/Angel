"use client";

import { motion } from "framer-motion";

export default function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl px-6 text-center sm:mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="gold-text font-display text-3xl font-medium uppercase leading-tight tracking-[0.1em] sm:text-5xl"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, scaleX: 0.4 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="mx-auto mt-6 flex items-center justify-center gap-3"
      >
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="text-xs text-gold">◆</span>
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/70" />
      </motion.div>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mx-auto mt-6 max-w-xl font-display text-xl italic leading-relaxed text-champagne/80 sm:text-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
