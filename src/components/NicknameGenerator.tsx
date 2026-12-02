"use client";

import { useState } from "react";

// Substantivo + gênero, para o adjetivo concordar ("Relâmpago Gelado", "Cenoura Gelada").
const nouns: [string, "m" | "f"][] = [
  ["Relâmpago", "m"], ["Cenoura", "f"], ["Tucano", "m"], ["Laranja", "f"],
  ["Capivara", "f"], ["Ipê", "m"], ["Cometa", "m"], ["Jabuticaba", "f"],
  ["Sabiá", "m"], ["Bicicleta", "f"], ["Trovão", "m"], ["Coruja", "f"],
  ["Girassol", "m"], ["Pipoca", "f"], ["Foguete", "m"], ["Vassoura", "f"],
];

// [masculino, feminino]
const adjectives: [string, string][] = [
  ["Gelado", "Gelada"], ["Radiante", "Radiante"], ["Veloz", "Veloz"],
  ["Curioso", "Curiosa"], ["Brilhante", "Brilhante"], ["Valente", "Valente"],
  ["Sorridente", "Sorridente"], ["Atento", "Atenta"], ["Cósmico", "Cósmica"],
  ["Elétrico", "Elétrica"], ["Tranquilo", "Tranquila"], ["Dourado", "Dourada"],
];

function pick<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}

function generate(previous: string) {
  let name = previous;
  while (name === previous) {
    const [noun, gender] = pick(nouns);
    const [m, f] = pick(adjectives);
    name = `${noun} ${gender === "m" ? m : f}`;
  }
  return name;
}

export function NicknameGenerator() {
  // valor inicial fixo para servidor e navegador renderizarem igual
  const [name, setName] = useState("Relâmpago Gelado");
  const [spins, setSpins] = useState(0);

  return (
    <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
      <p className="text-sm font-medium text-white/60">Seu apelido no LimPeira poderia ser…</p>
      <p
        key={spins}
        className="mt-2 font-display text-3xl font-bold text-citrus motion-safe:animate-[fade-in_0.35s_ease-out] sm:text-4xl"
        aria-live="polite"
      >
        {name}
      </p>
      <button
        type="button"
        onClick={() => {
          setName((n) => generate(n));
          setSpins((s) => s + 1);
        }}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-citrus"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16m0 5v-5h5" />
        </svg>
        Gerar outro
      </button>
      <p className="mt-4 text-xs text-white/50">
        Ou use seu próprio nome. Sem senha, sem formulário longo.
      </p>
    </div>
  );
}
