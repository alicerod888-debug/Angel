"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Aumente este número para disparar uma nova explosão de brilhos. */
  trigger: number;
  count?: number;
  spread?: number;
  originX?: number; // 0..1
  originY?: number; // 0..1
  className?: string;
};

const COLORS = ["#FFF1B8", "#F1D98A", "#D4AF37", "#F7E7CE"];

/** Explosão de pequenos brilhos dourados num canvas que cobre o elemento pai. */
export default function GoldBurst({ trigger, count = 36, spread = 4, originX = 0.5, originY = 0.5, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (trigger === 0) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ox = originX * w;
    const oy = originY * h;
    const ps = Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2;
      const v = (Math.random() * 0.7 + 0.3) * spread;
      return {
        x: ox,
        y: oy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - spread * 0.35,
        life: 1,
        decay: Math.random() * 0.012 + 0.008,
        r: Math.random() * 2.2 + 0.8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    });

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of ps) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.vx *= 0.985;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.shadowColor = "#D4AF37";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [trigger, count, spread, originX, originY]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
