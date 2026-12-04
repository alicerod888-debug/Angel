"use client";

import { motion } from "framer-motion";
import { CalendarHeart, Home, Infinity as InfinityIcon, Plane, Sparkles, Users, type LucideIcon } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { dreams, type Dream } from "@/config/site";

const ICONS: Record<Dream["icon"], LucideIcon> = {
  plane: Plane,
  home: Home,
  users: Users,
  calendar: CalendarHeart,
  sparkles: Sparkles,
  infinity: InfinityIcon,
};

export default function Future() {
  return (
    <section id="futuro" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.13),transparent_65%)]" />
      <SectionTitle title="A NOSSA HISTÓRIA ESTÁ APENAS COMEÇANDO..." subtitle="Os sonhos e planos que ainda vamos realizar juntos." />

      <div className="relative mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
        {dreams.map((d, i) => {
          const Icon = ICONS[d.icon];
          return (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.14 }}
              className="group relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-b from-white/[0.05] to-black p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 hover:shadow-gold sm:p-8"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-black text-gold shadow-goldsm"
              >
                <Icon className="h-6 w-6" strokeWidth={1.4} />
              </motion.div>
              <h3 className="gold-text mt-6 font-display text-2xl font-medium leading-snug sm:text-3xl">{d.title}</h3>
              <p className="mt-3 font-display text-lg leading-relaxed text-champagne/80 sm:text-xl">{d.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
