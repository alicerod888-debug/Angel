"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Particles from "./Particles";
import Pic from "./Pic";
import { site } from "@/config/site";

/** Abertura cinematográfica: partículas → luz dourada → nome → frases → botão. */
export default function Intro({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false);

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onEnter, 1300);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
      initial={{ opacity: 1 }}
      animate={leaving ? { opacity: 0, scale: 1.12, filter: "blur(10px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.3, ease: "easeInOut" }}
    >
      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 3, delay: 0.6 }}>
        <Pic file={site.intro.backgroundPhoto} alt="" fill priority sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
      </motion.div>

      <div className="absolute inset-0">
        <Particles count={70} />
      </div>

      {/* Luz dourada central */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(241,217,138,0.34) 0%, rgba(212,175,55,0.12) 35%, transparent 68%)" }}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: [0.4, 1, 1.06, 1] }}
        transition={{ duration: 3.2, delay: 0.8, ease: "easeOut" }}
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.6em", filter: "blur(14px)" }}
          animate={{ opacity: 1, letterSpacing: "0.28em", filter: "blur(0px)" }}
          transition={{ duration: 2.4, delay: 1.5, ease: "easeOut" }}
          className="gold-text pl-[0.28em] font-display text-6xl font-light sm:text-8xl"
        >
          ANGEL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 3 }}
          className="mt-8 font-display text-xl italic leading-relaxed text-champagne sm:text-2xl"
        >
          {site.intro.line1}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 4.3 }}
          className="mt-5 max-w-lg font-display text-lg leading-relaxed text-champagne/70 sm:text-xl"
        >
          {site.intro.line2}
        </motion.p>

        <motion.button
          type="button"
          onClick={enter}
          disabled={leaving}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 5.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="gold-btn mt-12 px-8 py-4 text-xs sm:px-10 sm:text-sm"
        >
          {site.intro.button}
        </motion.button>
      </div>

      {/* Clarão da transição */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at center, rgba(255,236,170,0.95), rgba(212,175,55,0.5) 40%, transparent 70%)" }}
        initial={{ opacity: 0, scale: 0.2 }}
        animate={leaving ? { opacity: [0, 1, 0], scale: [0.2, 1.4, 2.2] } : { opacity: 0 }}
        transition={{ duration: 1.3, ease: "easeIn" }}
      />
    </motion.div>
  );
}
