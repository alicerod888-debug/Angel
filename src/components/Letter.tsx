"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { site } from "@/config/site";

type Phase = "closed" | "opening" | "open";

const GOLD_GRADIENT = (
  <defs>
    <linearGradient id="envGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#F1D98A" />
      <stop offset="0.5" stopColor="#9C7A1F" />
      <stop offset="1" stopColor="#D4AF37" />
    </linearGradient>
  </defs>
);

function Envelope({ phase, onOpen }: { phase: Phase; onOpen: () => void }) {
  const opening = phase === "opening";
  return (
    <motion.div key="envelope" exit={{ opacity: 0, y: 50, scale: 0.94 }} transition={{ duration: 0.6 }} className="text-center">
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label="Abrir a carta"
        whileHover={phase === "closed" ? { scale: 1.03 } : undefined}
        whileTap={phase === "closed" ? { scale: 0.98 } : undefined}
        className="relative mx-auto block aspect-[3/2] w-[min(88vw,440px)] drop-shadow-[0_0_40px_rgba(212,175,55,0.3)]"
        style={{ perspective: 1200 }}
      >
        {/* fundo */}
        <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {GOLD_GRADIENT}
          <rect x="1" y="1" width="298" height="198" rx="4" fill="#0c0c0c" stroke="url(#envGold)" strokeWidth="1.6" />
        </svg>
        {/* carta saindo */}
        <motion.div
          className="absolute inset-x-[7%] top-[10%] h-[72%] rounded-sm bg-gradient-to-b from-[#FBF3E2] to-[#EBDCBC]"
          animate={opening ? { y: "-42%" } : { y: 0 }}
          transition={{ delay: 0.75, duration: 0.6, ease: "easeOut" }}
        />
        {/* frente */}
        <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {GOLD_GRADIENT}
          <path d="M1 1 L150 112 L299 1 L299 199 L1 199 Z" fill="#0e0e0e" stroke="url(#envGold)" strokeWidth="1.6" />
          <path d="M1 199 L130 100 M299 199 L170 100" stroke="url(#envGold)" strokeWidth="0.8" opacity="0.5" />
        </svg>
        {/* aba */}
        <motion.div
          className="absolute inset-0 origin-top"
          animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {GOLD_GRADIENT}
            <path d="M1 1 L150 112 L299 1 Z" fill="#141414" stroke="url(#envGold)" strokeWidth="1.6" />
          </svg>
          <motion.span
            className="absolute left-1/2 top-[50%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep shadow-goldsm sm:h-14 sm:w-14"
            animate={opening ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart className="h-5 w-5 fill-black/70 text-black/70" />
          </motion.span>
        </motion.div>
      </motion.button>
      <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2.4, repeat: Infinity }} className="mt-8 font-display text-xl italic text-gold/90">
        Toque no envelope para abrir
      </motion.p>
    </motion.div>
  );
}

export default function Letter() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [n, setN] = useState(0);
  const text = site.letter.text;
  const done = n >= text.length;

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    window.setTimeout(() => setPhase("open"), 1500);
  };

  const close = () => {
    setPhase("closed");
    setN(0);
  };

  // Efeito de escrita gradual (com pausas nas pontuações).
  useEffect(() => {
    if (phase !== "open" || n >= text.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    const ch = text[n - 1];
    const delay = n === 0 ? 700 : ch === "." || ch === "!" || ch === "?" ? 380 : ch === "," ? 170 : 24;
    const id = window.setTimeout(() => setN(n + 1), delay);
    return () => window.clearTimeout(id);
  }, [phase, n, text]);

  return (
    <section id="carta" className="relative px-5 py-24 sm:py-32">
      <SectionTitle title="UMA CARTA QUE O TEMPO NÃO APAGA" />

      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {phase !== "open" ? (
            <Envelope key="env" phase={phase} onOpen={open} />
          ) : (
            <motion.div
              key="paper"
              initial={{ opacity: 0, y: 70, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="relative p-[3px] shadow-gold"
              style={{ background: "linear-gradient(135deg,#F1D98A,#9C7A1F,#D4AF37)" }}
            >
              <div
                onClick={() => setN(text.length)}
                className="relative px-6 py-10 text-[#2c2216] sm:px-14 sm:py-14"
                style={{ background: "radial-gradient(ellipse at top,#FBF3E2,#EEDFC0)", cursor: done ? "default" : "pointer" }}
              >
                <div className="mb-6 flex justify-center text-gold-deep">
                  <Heart className="h-5 w-5 fill-current" />
                </div>
                <p className="mb-5 font-display text-2xl font-medium italic sm:text-3xl">{site.letter.greeting}</p>
                <div className="whitespace-pre-line font-display text-xl leading-8 sm:text-2xl sm:leading-9">
                  <span className="sr-only">{text}</span>
                  <span aria-hidden="true">{text.slice(0, n)}</span>
                  <span aria-hidden="true" className="opacity-0">
                    {text.slice(n)}
                  </span>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: done ? 1 : 0 }}
                  transition={{ duration: 1.4 }}
                  className="mt-8 flex items-center justify-end gap-2 font-display text-2xl italic text-gold-deep"
                >
                  {site.letter.signature} <Heart className="h-4 w-4 fill-current" />
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {phase === "open" && (
          <div className="mt-8 text-center">
            {done ? (
              <button type="button" onClick={close} className="text-sm text-champagne/50 transition hover:text-gold">
                Fechar a carta
              </button>
            ) : (
              <p className="text-sm text-champagne/40">Toque na carta para ver o texto completo</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
