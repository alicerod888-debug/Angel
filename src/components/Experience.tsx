"use client";

import { useEffect, useState } from "react";
import Particles from "./Particles";
import Intro from "./Intro";
import Counter from "./Counter";
import Gallery from "./Gallery";
import Museum from "./Museum";
import Reasons from "./Reasons";
import Letter from "./Letter";
import Player from "./Player";
import Quiz from "./Quiz";
import Future from "./Future";
import Finale from "./Finale";

export default function Experience() {
  const [introOpen, setIntroOpen] = useState(true);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = introOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introOpen]);

  const restart = () => {
    window.scrollTo(0, 0);
    setIntroOpen(true);
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0">
        <Particles count={45} />
      </div>
      <main className="relative z-10">
        <Counter />
        <Gallery />
        <Museum />
        <Reasons />
        <Letter />
        <Player />
        <Quiz />
        <Future />
        <Finale onRestart={restart} />
      </main>
      {introOpen && <Intro onEnter={() => setIntroOpen(false)} />}
    </>
  );
}
