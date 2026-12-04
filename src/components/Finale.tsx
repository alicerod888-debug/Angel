"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ParallaxBg from "./ParallaxBg";
import { site } from "@/config/site";

const LINE1 = "ANGEL, SE EU PUDESSE VOLTAR AO PRIMEIRO DIA, ESCOLHERIA VOCÊ NOVAMENTE.";
const LINE2 = "Obrigado por cada sorriso, cada abraço, cada momento e cada segundo desses 365 dias.";
const LINE3 = "Que esse seja apenas o primeiro capítulo de uma história infinita.";
const LINE4 = "EU TE AMO, ANGEL. ❤️";

function heartPoint(t: number) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
  };
}

type P = { x: number; y: number; ox: number; oy: number; r: number; d: number; ph: number };

/** Partículas douradas que se reúnem até formar um coração pulsante. */
function HeartCanvas({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const count = window.innerWidth < 640 ? 420 : 760;
    let w = 0;
    let h = 0;
    let k = 1;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let startTime: number | null = null;

    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const sctx = sprite.getContext("2d");
    if (sctx) {
      const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,236,170,1)");
      g.addColorStop(0.25, "rgba(212,175,55,0.6)");
      g.addColorStop(1, "rgba(212,175,55,0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 64, 64);
    }

    const layout = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      k = Math.min(w / 38, h / 36);
      cx = w / 2;
      cy = h / 2 - 2.5 * k;
    };
    layout();

    const ps: P[] = Array.from({ length: count }, () => {
      const t = Math.random() * Math.PI * 2;
      const s = 1 - Math.pow(Math.random(), 2) * 0.75;
      const hp = heartPoint(t);
      return { x: Math.random() * w, y: Math.random() * h, ox: hp.x * s, oy: hp.y * s, r: Math.random() * 1.4 + 0.6, d: Math.random() * 0.6, ph: Math.random() * 6.28 };
    });

    const frame = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      if (activeRef.current && startTime === null) startTime = time;
      const el = startTime === null ? 0 : (time - startTime) / 1000;
      const pulse = 1 + 0.03 * Math.sin(time / 380);
      for (const p of ps) {
        const tx = cx + p.ox * k * pulse;
        const ty = cy + p.oy * k * pulse;
        if (reduce && activeRef.current) {
          p.x = tx;
          p.y = ty;
        } else if (startTime === null) {
          p.x += Math.sin(time / 1500 + p.ph) * 0.25;
          p.y += Math.cos(time / 1700 + p.ph) * 0.25;
        } else if (el > p.d) {
          const e = 0.03 + p.d * 0.02;
          p.x += (tx - p.x) * e;
          p.y += (ty - p.y) * e;
        }
        const tw = 0.5 + 0.5 * Math.sin(time / 300 + p.ph * 3);
        const size = p.r * (7 + tw * 5);
        ctx.globalAlpha = 0.35 + 0.65 * tw;
        ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", layout);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", layout);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="h-full w-full" />;
}

export default function Finale({ onRestart }: { onRestart: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const times = [3400, 7800, 12600, 16000, 18000];
    const ids = times.map((t, i) => window.setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [inView]);

  const reveal = (n: number) => ({ initial: { opacity: 0, y: 22, filter: "blur(10px)" }, animate: step >= n ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 22, filter: "blur(10px)" }, transition: { duration: 1.8, ease: "easeOut" as const } });

  return (
    <section ref={sectionRef} id="surpresa" className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-black px-5 py-20">
      <ParallaxBg file={site.finale.backgroundPhoto} />
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <div className="h-[40vh] max-h-[420px] min-h-[260px] w-full max-w-md">
          <HeartCanvas active={inView} />
        </div>

        <motion.p {...reveal(1)} className="gold-text mt-6 font-display text-2xl font-medium leading-snug sm:text-4xl">
          {LINE1}
        </motion.p>
        <motion.p {...reveal(2)} className="mt-6 font-display text-xl italic leading-relaxed text-champagne/90 sm:text-2xl">
          {LINE2}
        </motion.p>
        <motion.p {...reveal(3)} className="mt-6 font-display text-xl italic leading-relaxed text-champagne/90 sm:text-2xl">
          {LINE3}
        </motion.p>
        <motion.p {...reveal(4)} className="gold-text mt-10 font-display text-4xl font-semibold tracking-wide sm:text-6xl">
          {LINE4}
        </motion.p>

        <motion.button
          type="button"
          onClick={onRestart}
          initial={{ opacity: 0, y: 20 }}
          animate={step >= 5 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1.2 }}
          style={{ pointerEvents: step >= 5 ? "auto" : "none" }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="gold-btn mt-12 px-9 py-4 text-xs sm:text-sm"
        >
          REVIVER NOSSA HISTÓRIA
        </motion.button>
      </div>
    </section>
  );
}
