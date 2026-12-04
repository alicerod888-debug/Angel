"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import ParallaxBg from "./ParallaxBg";
import { site } from "@/config/site";

// O instante inicial já carrega o fuso (-03:00 = America/Sao_Paulo), então o cálculo
// é correto em qualquer aparelho, independente do fuso em que ele esteja.
const START = new Date(site.startDate).getTime();
const ONE_YEAR_MS = 365 * 86_400_000;

function pad(n: number, size = 2) {
  return String(n).padStart(size, "0");
}

function elapsed(now: number) {
  const s = Math.max(0, Math.floor((now - START) / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Counter() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const t = now === null ? null : elapsed(now);
  const remaining = now === null ? 0 : Math.max(0, START + ONE_YEAR_MS - now);
  const rs = Math.floor(remaining / 1000);
  const missing = `${pad(Math.floor(rs / 3600))}:${pad(Math.floor((rs % 3600) / 60))}:${pad(rs % 60)}`;

  const units = [
    { label: "Dias juntos", value: t ? String(t.days) : "---" },
    { label: "Horas", value: t ? pad(t.hours) : "--" },
    { label: "Minutos", value: t ? pad(t.minutes) : "--" },
    { label: "Segundos", value: t ? pad(t.seconds) : "--" },
  ];

  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-5 py-24">
      <ParallaxBg file={site.counter.backgroundPhoto} />
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="gold-text font-display text-5xl font-light uppercase tracking-[0.14em] sm:text-7xl"
        >
          {site.counter.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl font-display text-xl italic leading-relaxed text-champagne/90 sm:text-2xl"
        >
          {site.counter.phrase}
        </motion.p>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-5" role="timer" aria-live="off">
          {units.map((u, i) => (
            <motion.div
              key={u.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.12 }}
              className="gold-frame rounded-2xl"
            >
              <div className="rounded-[14px] bg-black/90 px-3 py-6 backdrop-blur sm:py-8">
                <div className="gold-text font-display text-5xl font-medium tabular-nums sm:text-6xl">{u.value}</div>
                <div className="mt-2 font-sans text-[11px] tracking-[0.22em] text-champagne/70 sm:text-xs">{u.label.toUpperCase()}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {t && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 flex items-center justify-center gap-2 font-display text-lg italic text-champagne/70">
            {t.days >= 365 ? (
              <>
                <Heart className="h-4 w-4 fill-gold text-gold" /> Hoje, nosso primeiro ano completo
              </>
            ) : (
              <>Faltam {missing} para completarmos 365 dias</>
            )}
          </motion.p>
        )}

        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="mt-14 text-gold/70"
        >
          ⌄
        </motion.div>
      </div>
    </section>
  );
}
