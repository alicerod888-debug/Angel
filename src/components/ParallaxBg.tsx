"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Pic from "./Pic";

/** Foto de fundo com parallax suave, escurecida para manter o clima preto e dourado. */
export default function ParallaxBg({ file, strength = 10 }: { file: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[12%] h-[124%]">
        <Pic file={file} alt="" fill sizes="100vw" className="object-cover opacity-35" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/55 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14),transparent_65%)]" />
    </div>
  );
}
