"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionTitle from "./SectionTitle";
import Pic from "./Pic";
import { photos } from "@/config/photos";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const isOpen = open !== null;

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close, go]);

  const current = open !== null ? photos[open] : null;

  return (
    <section id="galeria" className="relative px-4 py-24 sm:px-8 sm:py-32">
      <SectionTitle title="PEQUENOS MOMENTOS, GRANDES MEMÓRIAS" />

      <div className="mx-auto max-w-6xl columns-2 gap-3 sm:gap-6 lg:columns-3">
        {photos.map((p, i) => (
          <motion.figure
            key={p.file}
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, delay: (i % 3) * 0.12, ease: "easeOut" }}
            className="mb-3 break-inside-avoid sm:mb-6"
          >
            <button type="button" onClick={() => setOpen(i)} aria-label={`Ampliar foto: ${p.caption}`} className="group relative block w-full text-left">
              <div className="gold-frame">
                <div className="relative overflow-hidden bg-black">
                  <Pic
                    file={p.file}
                    alt={p.alt}
                    sizes="(min-width:1024px) 33vw, 50vw"
                    className="h-auto w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 block p-3 font-display text-sm italic leading-snug text-champagne opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:p-4 sm:text-lg">
                    {p.caption}
                  </span>
                </div>
              </div>
            </button>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Foto ampliada"
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/95 px-4 py-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
          >
            <button type="button" onClick={close} aria-label="Fechar" className="absolute right-4 top-4 rounded-full border border-gold/40 p-2 text-gold transition hover:bg-gold/10">
              <X className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Foto anterior" className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-gold/40 bg-black/60 p-2 text-gold transition hover:bg-gold/10 sm:left-6">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Próxima foto" className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-gold/40 bg-black/60 p-2 text-gold transition hover:bg-gold/10 sm:right-6">
              <ChevronRight className="h-6 w-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={open}
                initial={{ opacity: 0, scale: 0.94, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -30 }}
                transition={{ duration: 0.45 }}
                drag="x"
                dragSnapToOrigin
                dragElastic={0.2}
                onDragEnd={(_e, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-w-full flex-col items-center"
              >
                <div className="gold-frame">
                  <Pic file={current.file} alt={current.alt} sizes="100vw" priority className="block h-auto max-h-[70vh] w-auto max-w-[90vw] bg-black object-contain" />
                </div>
                <figcaption className="mt-5 max-w-xl text-center font-display text-xl italic leading-relaxed text-champagne sm:text-2xl">{current.caption}</figcaption>
                <p className="mt-2 text-xs tracking-[0.2em] text-gold/70">
                  {open + 1} / {photos.length}
                </p>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
