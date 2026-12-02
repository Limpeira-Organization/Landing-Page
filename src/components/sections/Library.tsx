"use client";

import { useRef, useState } from "react";
import { Reveal } from "../Reveal";

type Category = "vegetacao" | "vias" | "limpeza";
type Item = {
  title: string;
  text: string;
  emoji: string;
  available: boolean;
  category: Category;
  bg: string;
};

const items: Item[] = [
  { title: "Mato alto na calçada", text: "Vegetação que impede a passagem de pedestres", emoji: "🌿", available: true, category: "vegetacao", bg: "from-brand-400 to-brand-800" },
  { title: "Praças e canteiros", text: "Grama alta, poda e manutenção de áreas verdes", emoji: "🌳", available: true, category: "vegetacao", bg: "from-[#ffb347] to-[#c2570c]" },
  { title: "Terrenos públicos", text: "Áreas abandonadas tomadas pelo mato", emoji: "🏚️", available: true, category: "vegetacao", bg: "from-[#9b7bff] to-[#4c2c9e]" },
  { title: "Árvore caída ou em risco", text: "Galhos sobre a calçada, fiação ou a rua", emoji: "🪵", available: false, category: "vegetacao", bg: "from-[#ffd23f] to-[#b98500]" },
  { title: "Iluminação pública", text: "Postes apagados ou piscando", emoji: "💡", available: false, category: "vias", bg: "from-[#3d9df2] to-[#174f8f]" },
  { title: "Buracos na rua", text: "Buracos no asfalto e calçadas quebradas", emoji: "🕳️", available: false, category: "vias", bg: "from-[#ff7a59] to-[#a3301a]" },
  { title: "Entulho e descarte", text: "Lixo e entulho jogados em local público", emoji: "🗑️", available: false, category: "limpeza", bg: "from-[#2fb9a6] to-[#0e5d55]" },
  { title: "Bueiro entupido", text: "Bocas de lobo obstruídas e risco de alagamento", emoji: "🌧️", available: false, category: "limpeza", bg: "from-[#6b7f99] to-[#26374d]" },
];

type Filter = "todos" | "disponivel" | Category;
const filters: { value: Filter; label: string; dot: string }[] = [
  { value: "todos", label: "Todos", dot: "★" },
  { value: "disponivel", label: "Disponível agora", dot: "●" },
  { value: "vegetacao", label: "Vegetação", dot: "🌱" },
  { value: "vias", label: "Ruas e iluminação", dot: "🛣️" },
  { value: "limpeza", label: "Limpeza", dot: "🧹" },
];

export function Library() {
  const [filter, setFilter] = useState<Filter>("todos");
  const track = useRef<HTMLUListElement>(null);

  const visible = items.filter((it) =>
    filter === "todos" ? true : filter === "disponivel" ? it.available : it.category === filter,
  );

  const scrollBy = (dir: 1 | -1) => {
    track.current?.scrollBy({ left: dir * 440, behavior: "smooth" });
  };

  return (
    <section id="o-que-relatar" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-[2.6rem]">
            O que dá para relatar
          </h2>
        </Reveal>
        <div className="no-scrollbar mt-8 flex gap-2.5 overflow-x-auto pb-2 sm:justify-center">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => {
                setFilter(f.value);
                track.current?.scrollTo({ left: 0 });
              }}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f.value ? "bg-ink text-white" : "bg-cream text-ink hover:bg-ink/10"
              }`}
            >
              <span className={f.value === "disponivel" ? "text-brand-500" : ""}>{f.dot}</span>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={track}
        className="no-scrollbar mx-auto mt-8 flex max-w-[1200px] snap-x gap-4 overflow-x-auto scroll-px-6 px-6 pb-2"
      >
        {visible.map((it) => (
          <li
            key={it.title}
            className={`relative flex h-[270px] w-[200px] shrink-0 snap-start transition duration-300 hover:-translate-y-2 hover:rotate-1 flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-b p-4 text-center text-white ${it.bg}`}
          >
            <span
              className={`absolute left-3 top-3 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                it.available ? "bg-citrus text-ink" : "bg-white text-ink"
              }`}
            >
              {it.available ? "Disponível" : "Em breve"}
            </span>
            <span className="absolute left-1/2 top-[22%] -translate-x-1/2 text-7xl drop-shadow-lg">{it.emoji}</span>
            <div className="relative">
              <p className="font-display text-xl font-bold leading-tight">{it.title}</p>
              <p className="mt-2 text-xs leading-snug text-white/85">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-5 flex max-w-[1200px] items-center justify-end gap-3 px-6">
        <a href="#duvidas" className="mr-4 text-sm font-medium underline underline-offset-4">
          Sugerir uma categoria
        </a>
        <button type="button" aria-label="Anterior" onClick={() => scrollBy(-1)} className="flex size-10 items-center justify-center rounded-full bg-cream transition hover:bg-ink/10">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <button type="button" aria-label="Próximo" onClick={() => scrollBy(1)} className="flex size-10 items-center justify-center rounded-full bg-cream transition hover:bg-ink/10">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
    </section>
  );
}
