"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Infinity as InfinityIcon, RotateCcw, Sparkles } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GoldBurst from "./GoldBurst";
import { reasons, TOTAL_REASONS, REASONS_FINAL_MESSAGE } from "@/config/reasons";

const KEY = "angel365:reasons:v1";
const N = TOTAL_REASONS;

/** Ordem aleatória sem repetição; o motivo 365 sempre fica por último (para a surpresa final). */
function newOrder(): number[] {
  const a = Array.from({ length: N - 1 }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  a.push(N - 1);
  return a;
}

function isValidOrder(o: unknown): o is number[] {
  if (!Array.isArray(o) || o.length !== N) return false;
  const seen = new Set<number>();
  for (const v of o) {
    if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v >= N || seen.has(v)) return false;
    seen.add(v);
  }
  return true;
}

const pad3 = (n: number) => String(n).padStart(3, "0");

function SurpriseOverlay({ onClose }: { onClose: () => void }) {
  const [burst, setBurst] = useState(1);
  useEffect(() => {
    const a = window.setTimeout(() => setBurst(2), 900);
    const b = window.setTimeout(() => setBurst(3), 1900);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 px-6 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <GoldBurst trigger={burst} count={110} spread={8} originY={0.4} />
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.4, delay: 0.3 }} className="relative max-w-2xl text-center">
        <InfinityIcon className="mx-auto h-14 w-14 text-gold" strokeWidth={1.2} />
        <p className="gold-text mt-8 font-display text-3xl font-medium leading-snug sm:text-5xl">{REASONS_FINAL_MESSAGE}</p>
        <button type="button" onClick={onClose} className="gold-btn mt-12 px-9 py-4 text-xs sm:text-sm">
          CONTINUAR
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Reasons() {
  const [order, setOrder] = useState<number[]>([]);
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);
  const [burst, setBurst] = useState(0);
  const [overlay, setOverlay] = useState(false);

  // Carrega o progresso salvo (localStorage) — sobrevive a recarregar a página.
  useEffect(() => {
    let o: number[] | null = null;
    let c = 0;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as { order?: unknown; count?: unknown };
        if (isValidOrder(p.order)) {
          o = p.order;
          c = typeof p.count === "number" && Number.isInteger(p.count) ? Math.min(Math.max(p.count, 0), N) : 0;
        }
      }
    } catch {
      /* armazenamento indisponível: começa do zero */
    }
    setOrder(o ?? newOrder());
    setCount(c);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ order, count }));
    } catch {
      /* ignora */
    }
  }, [order, count, ready]);

  const complete = count >= N;
  const current = count > 0 ? order[count - 1] : null;

  const reveal = () => {
    if (!ready || complete) return;
    const next = count + 1;
    setCount(next);
    setBurst((b) => b + 1);
    if (next === N) window.setTimeout(() => setOverlay(true), 2600);
  };

  const reset = () => {
    setOrder(newOrder());
    setCount(0);
    setOverlay(false);
  };

  return (
    <section id="motivos" className="relative px-5 py-24 sm:py-32">
      <SectionTitle title="365 MOTIVOS PARA AMAR VOCÊ" subtitle="Eu poderia passar uma eternidade tentando explicar o quanto você é especial para mim." />

      <div className="mx-auto max-w-2xl">
        <div className="gold-frame rounded-[28px]">
          <div className="relative overflow-hidden rounded-[22px] bg-black px-6 py-10 text-center sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_60%)]" />
            <GoldBurst trigger={burst} count={complete ? 120 : 34} spread={complete ? 7 : 4} originY={0.4} />

            <div className="relative">
              <div className="flex items-baseline justify-center gap-2 font-display text-champagne/80">
                <span className="gold-text text-3xl font-medium tabular-nums">{pad3(count)}</span>
                <span className="text-lg">de {N} motivos descobertos</span>
              </div>
              <div className="mx-auto mt-4 h-[3px] max-w-xs overflow-hidden rounded-full bg-white/10">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold-light to-gold" animate={{ width: `${(count / N) * 100}%` }} transition={{ duration: 0.8, ease: "easeOut" }} />
              </div>

              <div className="flex min-h-[230px] items-center justify-center py-8 sm:min-h-[250px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  {current === null ? (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-4 text-gold/80">
                      <Sparkles className="h-10 w-10" strokeWidth={1.2} />
                      <p className="max-w-xs font-display text-xl italic text-champagne/70">Toque no botão para abrir o primeiro motivo.</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={current}
                      initial={{ opacity: 0, y: 26, scale: 0.95, filter: "blur(10px)" }}
                      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <div className="gold-text font-display text-7xl font-light tabular-nums sm:text-8xl">{pad3(current + 1)}</div>
                      <div className="mx-auto my-4 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
                      <p className="font-display text-2xl italic leading-relaxed text-champagne sm:text-3xl">{reasons[current]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {!complete ? (
                <motion.button type="button" onClick={reveal} disabled={!ready} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="gold-btn px-8 py-4 text-xs sm:px-10 sm:text-sm">
                  REVELAR UM MOTIVO
                </motion.button>
              ) : (
                <button type="button" onClick={() => setOverlay(true)} className="gold-btn px-8 py-4 text-xs sm:px-10 sm:text-sm">
                  REVER A SURPRESA
                </button>
              )}
            </div>
          </div>
        </div>

        {complete && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="mt-10 text-center">
            <InfinityIcon className="mx-auto h-8 w-8 text-gold" strokeWidth={1.3} />
            <p className="mx-auto mt-4 max-w-xl font-display text-2xl italic leading-relaxed text-champagne">{REASONS_FINAL_MESSAGE}</p>
            <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 text-sm text-champagne/50 transition hover:text-gold">
              <RotateCcw className="h-4 w-4" /> Recomeçar os motivos
            </button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>{overlay && <SurpriseOverlay key="surprise" onClose={() => setOverlay(false)} />}</AnimatePresence>
    </section>
  );
}
