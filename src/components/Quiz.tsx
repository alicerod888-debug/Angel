"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Ban, Check, RotateCcw, X } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GoldBurst from "./GoldBurst";
import {
  questions,
  POINTS_PER_QUESTION,
  MSG_CORRECT,
  MSG_WRONG,
  MSG_LOCKED,
  FINAL_DECLARATION,
  type QuizQuestion,
} from "@/config/quiz";

const pad2 = (n: number) => String(n).padStart(2, "0");

type Rect = { l: number; t: number; r: number; b: number };

/* ------------------------------------------------------------------ */
/*  Uma pergunta (estado isolado: seleção, confirmação e brincadeira)  */
/* ------------------------------------------------------------------ */
function QuestionView({ q, index, total, onNext }: { q: QuizQuestion; index: number; total: number; onNext: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0, r: 0 });
  const [warnVisible, setWarnVisible] = useState(false);
  const [warnKey, setWarnKey] = useState(0);
  const [shake, setShake] = useState(false);

  const advanced = useRef(false);
  const arena = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const nodes = useRef<Record<string, HTMLDivElement | null>>({});
  const warnTimer = useRef<number | undefined>(undefined);
  const shakeTimer = useRef<number | undefined>(undefined);

  const hasLocked = q.options.some((o) => o.locked);
  const isCorrect = confirmed && selected === q.correct;
  const correctOption = q.options.find((o) => o.id === q.correct);

  useEffect(
    () => () => {
      window.clearTimeout(warnTimer.current);
      window.clearTimeout(shakeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (confirmed) feedback.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [confirmed]);

  const showWarning = () => {
    setWarnVisible(true);
    setWarnKey((k) => k + 1);
    window.clearTimeout(warnTimer.current);
    warnTimer.current = window.setTimeout(() => setWarnVisible(false), 2300);
  };

  const doShake = () => {
    setShake(true);
    window.clearTimeout(shakeTimer.current);
    shakeTimer.current = window.setTimeout(() => setShake(false), 500);
  };

  /** A alternativa bloqueada foge para outra posição dentro da área do quiz, sem cobrir as outras. */
  const dodge = (id: string) => {
    const box = arena.current;
    const el = nodes.current[id];
    if (!box || !el) return;
    const bx = el.offsetLeft;
    const by = el.offsetTop;
    const bw = el.offsetWidth;
    const bh = el.offsetHeight;
    const minX = -bx;
    const maxX = Math.max(box.clientWidth - bx - bw, minX);
    const minY = -by;
    const maxY = Math.max(box.clientHeight - by - bh, minY);

    const others: Rect[] = [];
    for (const [oid, node] of Object.entries(nodes.current)) {
      if (oid === id || !node) continue;
      others.push({ l: node.offsetLeft, t: node.offsetTop, r: node.offsetLeft + node.offsetWidth, b: node.offsetTop + node.offsetHeight });
    }

    let best: { x: number; y: number } | null = null;
    for (let i = 0; i < 60 && best === null; i++) {
      const x = minX + Math.random() * (maxX - minX);
      const y = minY + Math.random() * (maxY - minY);
      const l = bx + x;
      const t = by + y;
      const r = l + bw;
      const b = t + bh;
      const hits = others.some((o) => l < o.r + 16 && r > o.l - 16 && t < o.b + 16 && b > o.t - 16);
      const far = Math.hypot(x - pos.x, y - pos.y) > 120;
      if (!hits && far) best = { x, y };
    }
    if (best === null) best = { x: pos.x > (minX + maxX) / 2 ? minX : maxX, y: pos.y > (minY + maxY) / 2 ? minY : maxY };
    setPos({ x: best.x, y: best.y, r: (Math.random() - 0.5) * 16 });
  };

  const choose = (id: string) => {
    if (confirmed) return;
    const opt = q.options.find((o) => o.id === id);
    if (!opt || opt.locked) return; // alternativa bloqueada NUNCA pode ser selecionada
    setSelected(id);
  };

  const confirm = () => {
    if (confirmed || selected === null) return;
    const opt = q.options.find((o) => o.id === selected);
    if (!opt || opt.locked) return;
    setConfirmed(true);
  };

  const next = () => {
    if (!confirmed || advanced.current) return;
    advanced.current = true;
    onNext(selected === q.correct);
  };

  const wrapperBase = hasLocked ? "w-[calc(50%_-_0.5rem)]" : "w-full";

  return (
    <div className="relative">
      {isCorrect && <GoldBurst trigger={1} count={q.correctMessage ? 70 : 34} spread={q.correctMessage ? 6 : 4} originY={0.75} />}

      <h3 className="gold-text text-center font-display text-3xl font-medium leading-tight sm:text-4xl">{q.text}</h3>

      <div
        ref={arena}
        role="group"
        aria-label="Alternativas"
        className={`relative mt-8 ${hasLocked ? "flex flex-wrap content-start gap-4 [@media(hover:hover)]:min-h-[24rem]" : "grid gap-3 sm:gap-4"}`}
      >
        {q.options.map((o) => {
          const isSel = selected === o.id;
          const right = confirmed && o.id === q.correct;
          const wrong = confirmed && isSel && o.id !== q.correct;
          const state = right
            ? "border-gold bg-gold/15 shadow-gold"
            : wrong
              ? "border-red-400/70 bg-red-500/10"
              : isSel
                ? "border-gold bg-gold/10 shadow-gold"
                : "border-white/10 bg-white/[0.03] hover:border-gold/50 hover:bg-gold/5";
          const badge = right || isSel ? "border-gold bg-gold text-black" : wrong ? "border-red-400 text-red-300" : "border-gold/40 text-gold";
          const base = "relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-4 py-4 text-left font-display text-xl transition-colors duration-300 sm:px-5 sm:py-5 sm:text-2xl";
          const inner = (
            <>
              {isSel && !confirmed && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(241,217,138,0.2),transparent)] bg-[length:200%_100%]" style={{ animation: "shimmer 2.6s linear infinite" }} />
              )}
              <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-sans text-sm font-semibold transition-colors ${badge}`}>{o.id}</span>
              <span className="relative text-champagne">{o.label}</span>
              {right && <Check className="relative ml-auto h-6 w-6 text-gold" />}
              {wrong && <X className="relative ml-auto h-6 w-6 text-red-300" />}
            </>
          );

          if (o.locked) {
            return (
              <motion.div
                key={o.id}
                ref={(el: HTMLDivElement | null) => {
                  nodes.current[o.id] = el;
                }}
                className={`relative z-20 ${wrapperBase}`}
                animate={{ x: pos.x, y: pos.y, rotate: pos.r }}
                transition={{ type: "spring", stiffness: 240, damping: 15, mass: 0.8 }}
              >
                <button
                  type="button"
                  aria-disabled="true"
                  tabIndex={-1}
                  className={`${base} cursor-not-allowed border-white/10 bg-white/[0.03] ${shake ? "shake" : ""}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") dodge(o.id);
                  }}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    if (e.pointerType === "mouse") dodge(o.id);
                    else doShake();
                    showWarning();
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    showWarning();
                    if (e.detail === 0) dodge(o.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      dodge(o.id);
                      showWarning();
                    }
                  }}
                >
                  {inner}
                </button>
              </motion.div>
            );
          }

          return (
            <div
              key={o.id}
              ref={(el: HTMLDivElement | null) => {
                nodes.current[o.id] = el;
              }}
              className={wrapperBase}
            >
              <motion.button
                type="button"
                disabled={confirmed}
                aria-pressed={isSel}
                onClick={() => choose(o.id)}
                whileTap={confirmed ? undefined : { scale: 0.98 }}
                className={`${base} ${state} ${confirmed && !right && !wrong ? "opacity-50" : ""}`}
              >
                {inner}
              </motion.button>
            </div>
          );
        })}
      </div>

      <div ref={feedback} className="mt-8">
        {!confirmed ? (
          <button type="button" onClick={confirm} disabled={selected === null} className="gold-btn w-full px-6 py-4 text-xs sm:text-sm">
            CONFIRMAR RESPOSTA
          </button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center">
            <div className={`rounded-2xl border p-5 ${isCorrect ? "border-gold/60 bg-gold/10" : "border-red-400/40 bg-red-500/5"}`}>
              <p className={`font-display text-2xl font-medium sm:text-3xl ${isCorrect ? "text-gold-light" : "text-champagne"}`}>
                {isCorrect ? (q.correctMessage ?? MSG_CORRECT) : MSG_WRONG}
              </p>
              {!isCorrect && correctOption && (
                <p className="mt-3 font-display text-lg text-champagne/80">
                  A resposta certa era{" "}
                  <span className="font-semibold text-gold-light">
                    {correctOption.id}) {correctOption.label}
                  </span>
                </p>
              )}
            </div>
            <button type="button" onClick={next} className="gold-btn mt-5 w-full px-6 py-4 text-xs sm:text-sm">
              {index === total - 1 ? "VER RESULTADO" : "CONTINUAR"}
            </button>
          </motion.div>
        )}
      </div>

      {/* Aviso animado (toque na alternativa bloqueada) */}
      <AnimatePresence>
        {warnVisible && (
          <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4" role="alert">
            <motion.div
              key={warnKey}
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="flex max-w-sm items-center gap-3 rounded-2xl border border-red-400/60 bg-black px-5 py-4 shadow-[0_0_40px_-6px_rgba(248,113,113,0.5)]"
            >
              <Ban className="h-6 w-6 shrink-0 text-red-400" />
              <p className="font-sans text-sm font-semibold tracking-wide text-champagne">{MSG_LOCKED}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Resultado final                                                    */
/* ------------------------------------------------------------------ */
function Result({ results, onRestart }: { results: boolean[]; onRestart: () => void }) {
  const hits = results.filter(Boolean).length;
  const misses = results.length - hits;
  const score = hits * POINTS_PER_QUESTION;
  const max = results.length * POINTS_PER_QUESTION;
  const [burst, setBurst] = useState(1);

  useEffect(() => {
    const ids = [500, 1300, 2400].map((d) => window.setTimeout(() => setBurst((b) => b + 1), d));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, []);

  return (
    <div className="relative text-center">
      <GoldBurst trigger={burst} count={90} spread={9} originY={0.35} className="!fixed z-[60]" />
      <p className="text-xs tracking-[0.3em] text-gold/80">RESULTADO FINAL</p>
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 160, damping: 12 }} className="mt-4">
        <span className="gold-text font-display text-8xl font-light tabular-nums sm:text-9xl">{score}</span>
        <span className="ml-2 font-display text-2xl text-champagne/60">/ {max} pontos</span>
      </motion.div>

      <div className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-3">
        <div className="rounded-2xl border border-gold/40 bg-gold/10 py-4">
          <div className="gold-text font-display text-4xl font-medium">{hits}</div>
          <div className="mt-1 text-xs tracking-[0.2em] text-champagne/70">ACERTOS</div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] py-4">
          <div className="font-display text-4xl font-medium text-champagne">{misses}</div>
          <div className="mt-1 text-xs tracking-[0.2em] text-champagne/70">ERROS</div>
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 1 }}
        className="mx-auto mt-10 max-w-xl font-display text-xl italic leading-relaxed text-champagne sm:text-2xl"
      >
        {FINAL_DECLARATION}
      </motion.p>

      <button type="button" onClick={onRestart} className="mt-8 inline-flex items-center gap-2 text-sm text-champagne/50 transition hover:text-gold">
        <RotateCcw className="h-4 w-4" /> Jogar novamente
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Seção do quiz                                                      */
/* ------------------------------------------------------------------ */
export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const total = questions.length;
  const q = questions[index];

  const onNext = (correct: boolean) => {
    setResults((r) => [...r, correct]);
    if (index >= total - 1) setFinished(true);
    else setIndex((i) => i + 1);
    card.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const restart = () => {
    setIndex(0);
    setResults([]);
    setFinished(false);
  };

  return (
    <section id="quiz" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <SectionTitle title="QUANTO VOCÊ CONHECE NOSSA HISTÓRIA?" subtitle="Responda com o coração." />

      <div ref={card} className="relative mx-auto max-w-2xl rounded-[28px] border border-gold/30 bg-black/85 p-5 shadow-gold sm:p-10">
        {!finished && (
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs tracking-[0.25em] text-champagne/70">
              <span>
                PERGUNTA {pad2(index + 1)} DE {pad2(total)}
              </span>
              <span className="text-gold/80">{Math.round(((index + 1) / total) * 100)}%</span>
            </div>
            <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold-light to-gold" animate={{ width: `${((index + 1) / total) * 100}%` }} transition={{ duration: 0.7, ease: "easeOut" }} />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={finished ? "result" : q.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45 }}
          >
            {finished ? <Result results={results} onRestart={restart} /> : <QuestionView q={q} index={index} total={total} onNext={onNext} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
