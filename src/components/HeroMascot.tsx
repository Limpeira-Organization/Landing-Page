"use client";

import { useState } from "react";
import { Mascot, type Mood } from "./Mascot";

const falas = [
  "Oi! Eu sou a Fatia 🍊",
  "Viu mato alto? Me chama!",
  "Uma foto e pronto. Simples assim!",
  "Limeira mais limpa começa com você.",
  "Psiu… clica de novo!",
];

// Mascote do topo: anima sozinho e, ao clicar, pula e fala.
export function HeroMascot({ className = "" }: { className?: string }) {
  const [clicks, setClicks] = useState(0);
  const [mood, setMood] = useState<Mood>("feliz");

  const onClick = () => {
    setClicks((c) => c + 1);
    setMood("orgulhoso");
    window.setTimeout(() => setMood("feliz"), 900);
  };

  return (
    <div className={`pop-in ${className}`}>
      {clicks > 0 && (
        <p
          key={clicks}
          className="bubble-in absolute -top-4 left-1/2 z-10 w-max max-w-[220px] -translate-x-1/2 rounded-2xl bg-white px-4 py-2 text-center text-sm font-semibold text-ink shadow-lg"
          role="status"
        >
          {falas[(clicks - 1) % falas.length]}
          <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-white" />
        </p>
      )}
      <button
        type="button"
        onClick={onClick}
        aria-label="Fatia, o mascote do LimPeira. Clique para ela falar."
        className="block w-full cursor-pointer transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <span key={clicks} className={`block ${clicks > 0 ? "mascot-jump" : ""}`}>
          <Mascot mood={mood} animado className="h-auto w-full" />
        </span>
      </button>
    </div>
  );
}
