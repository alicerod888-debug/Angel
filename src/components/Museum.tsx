"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Pic from "./Pic";
import { museum, type Exhibit } from "@/config/site";

export default function Museum() {
  const [sel, setSel] = useState<Exhibit | null>(null);
  const isOpen = sel !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  return (
    <section id="museu" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <SectionTitle title="O MUSEU DO NOSSO AMOR" subtitle="Cada lembrança, uma obra de arte. Toque para ver de perto." />

      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3">
        {museum.map((e, i) => (
          <motion.article
            key={e.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, delay: (i % 3) * 0.15 }}
          >
            <button type="button" onClick={() => setSel(e)} className="group block w-full text-left" aria-label={`Abrir lembrança: ${e.title}`}>
              <span className="block gold-frame">
                <span className="relative block aspect-[4/5] overflow-hidden bg-black">
                  <Pic
                    file={e.file}
                    alt={e.title}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                    style={{ objectPosition: e.focus }}
                  />
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,236,170,0.22),transparent_60%)]" />
                  <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.7)]" />
                </span>
              </span>
              <span className="mx-auto -mt-1 block w-[86%] border border-gold/40 bg-black px-4 py-4 text-center shadow-goldsm">
                <span className="block text-[11px] tracking-[0.22em] text-gold/80">{e.date.toUpperCase()}</span>
                <span className="mt-1 block font-display text-2xl leading-tight text-champagne">{e.title}</span>
                <span className="mt-2 block font-display text-base italic text-champagne/60">{e.teaser}</span>
              </span>
            </button>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div
            key="museum-modal"
            role="dialog"
            aria-modal="true"
            aria-label={sel.title}
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/95 px-4 py-10 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSel(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              onClick={(ev) => ev.stopPropagation()}
              className="relative my-auto grid w-full max-w-4xl items-center gap-8 md:grid-cols-2"
            >
              <button type="button" onClick={() => setSel(null)} aria-label="Fechar" className="absolute -top-2 right-0 z-10 rounded-full border border-gold/40 bg-black p-2 text-gold transition hover:bg-gold/10 md:-right-4 md:-top-6">
                <X className="h-5 w-5" />
              </button>
              <div className="gold-frame mx-auto">
                <Pic file={sel.file} alt={sel.title} sizes="(min-width:768px) 45vw, 90vw" priority className="block h-auto max-h-[65vh] w-auto max-w-full bg-black object-contain" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs tracking-[0.25em] text-gold/80">{sel.date.toUpperCase()}</p>
                <h3 className="gold-text mt-3 font-display text-3xl leading-tight sm:text-4xl">{sel.title}</h3>
                <div className="my-5 h-px w-20 bg-gradient-to-r from-gold to-transparent max-md:mx-auto" />
                <p className="font-display text-xl leading-relaxed text-champagne/90 sm:text-2xl">{sel.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
