"use client";

import { useRef, useState } from "react";
import { Heart, Pause, Play } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { site } from "@/config/site";

const BARS = 40;

function fmt(s: number) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

export default function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);
  const [failed, setFailed] = useState(false);
  const { title, artist, src, spotifyTrackId } = site.music;

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.play().catch((e: unknown) => {
        if (e instanceof DOMException && e.name === "NotSupportedError") setFailed(true);
      });
    } else {
      a.pause();
    }
  };

  const seek = (v: number) => {
    const a = audio.current;
    if (!a) return;
    a.currentTime = v;
    setCur(v);
  };

  const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

  return (
    <section id="musica" className="relative px-5 py-24 sm:py-32">
      <SectionTitle title="NOSSA MÚSICA" subtitle="Para ouvir enquanto você relembra tudo o que já vivemos." />

      <div className="mx-auto max-w-xl">
        {failed ? (
          // Se o MP3 não estiver na pasta, o player oficial do Spotify aparece no lugar.
          <div className="gold-frame rounded-2xl">
            <iframe
              title={`${title} no Spotify`}
              src={`https://open.spotify.com/embed/track/${spotifyTrackId}?utm_source=generator&theme=0`}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block rounded-[10px] border-0"
            />
          </div>
        ) : (
          <div className="gold-frame rounded-[28px]">
            <div className={`rounded-[22px] bg-black px-6 py-8 sm:px-10 sm:py-10 ${playing ? "is-playing" : ""}`}>
              <audio
                ref={audio}
                src={src}
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onTimeUpdate={(e) => setCur(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
                onError={() => setFailed(true)}
              />

              <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
                <div className="disc relative h-28 w-28 shrink-0 rounded-full bg-[conic-gradient(from_0deg,#9c7a1f,#f1d98a,#d4af37,#7a5d14,#f1d98a,#9c7a1f)] p-[3px] shadow-gold">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[radial-gradient(circle,#1a1a1a_0%,#050505_70%)]">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold-deep">
                      <Heart className="h-4 w-4 fill-black/70 text-black/70" />
                    </div>
                  </div>
                </div>

                <div className="min-w-0 text-center sm:text-left">
                  <p className="gold-text font-display text-4xl font-medium leading-tight">{title}</p>
                  <p className="mt-1 font-display text-lg italic text-champagne/70">{artist}</p>
                </div>
              </div>

              {/* Ondas sonoras */}
              <div className="mt-8 flex h-14 items-end justify-center gap-[3px] sm:gap-1" aria-hidden="true">
                {Array.from({ length: BARS }, (_, i) => (
                  <span
                    key={i}
                    className="eq-bar w-[3px] rounded-full bg-gradient-to-t from-gold-deep via-gold to-gold-light sm:w-1"
                    style={{
                      height: `${35 + ((i * 53) % 65)}%`,
                      animationDuration: `${0.7 + ((i * 37) % 10) / 12}s`,
                      animationDelay: `${-(i * 0.11)}s`,
                    }}
                  />
                ))}
              </div>

              <div className="mt-6">
                <input
                  type="range"
                  className="gold-range"
                  min={0}
                  max={dur || 0}
                  step={0.1}
                  value={Math.min(cur, dur || 0)}
                  onChange={(e) => seek(Number(e.target.value))}
                  aria-label="Progresso da música"
                  style={{ background: `linear-gradient(to right,#d4af37 ${pct}%,rgba(255,255,255,0.15) ${pct}%)` }}
                />
                <div className="mt-2 flex justify-between text-xs tabular-nums text-champagne/60">
                  <span>{fmt(cur)}</span>
                  <span>{fmt(dur)}</span>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <button type="button" onClick={toggle} aria-label={playing ? "Pausar" : "Tocar"} className="gold-btn flex h-16 w-16 items-center justify-center !tracking-normal transition-transform hover:scale-105 active:scale-95">
                  {playing ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-1 h-6 w-6 fill-current" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
