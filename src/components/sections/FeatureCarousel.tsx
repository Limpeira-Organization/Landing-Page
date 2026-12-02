"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import placa from "@/assets/fotos/placa-encoberta.jpg";
import { Camera, Check, Gauge, MapPin, type LucideIcon } from "lucide-react";
import { Mascot } from "../Mascot";

type Slide = {
  tab: string;
  title: string;
  text: string;
  cta: string;
  bg: string;
  dark?: boolean;
  visual: ReactNode;
};

function Bubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-5 text-ink shadow-sm ${className}`}>{children}</div>;
}

function Step({
  n,
  Icon,
  title,
  tone,
  className = "",
  children,
}: {
  n: number;
  Icon: LucideIcon;
  title: string;
  tone: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li className={`flex items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-sm ${className}`}>
      <span className={`relative flex size-12 shrink-0 items-center justify-center rounded-xl text-white ${tone}`}>
        <Icon className="size-6" aria-hidden="true" />
        <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
          {n}
        </span>
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        <div className="mt-1 flex min-w-0 items-center gap-2">{children}</div>
      </div>
    </li>
  );
}

const slides: Slide[] = [
  {
    tab: "Novo relato",
    title: "Relate em 30 segundos",
    text: "Tire a foto, o GPS marca o local exato e você escolhe a urgência. Pronto: o relato chega na prefeitura com protocolo.",
    cta: "Como funciona",
    bg: "bg-sun",
    visual: (
      <div className="relative flex h-full flex-col justify-center">
        <ol className="space-y-3">
          <Step n={1} Icon={Camera} title="Foto" tone="bg-brand-500" className="ml-[14%]">
            <Image src={placa} alt="Foto de capim alto cobrindo uma placa" placeholder="blur" sizes="64px" className="h-10 w-14 shrink-0 rounded-lg object-cover" />
            <span className="truncate text-sm text-ink/60">Placa encoberta</span>
          </Step>
          <Step n={2} Icon={MapPin} title="Local" tone="bg-sky" className="ml-[7%] mr-[7%]">
            <span className="text-sm text-ink/60">Marcado pelo GPS, com ajuste no mapa</span>
          </Step>
          <Step n={3} Icon={Gauge} title="Urgência" tone="bg-leaf-light" className="mr-[27%]">
            {["Baixa", "Média", "Alta"].map((u) => (
              <span
                key={u}
                className={`rounded-md px-2 py-0.5 text-xs font-semibold ${u === "Alta" ? "bg-urg-alta text-white" : "bg-ink/5 text-ink/50"}`}
              >
                {u}
              </span>
            ))}
          </Step>
        </ol>
        <div className="absolute -bottom-12 -right-4 hidden flex-col items-center sm:flex" aria-hidden="true">
          <span className="-mb-1 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-leaf shadow-md">
            <Check className="size-3.5" strokeWidth={3} /> Relato enviado!
          </span>
          <Mascot className="w-24" mood="orgulhoso" animado />
        </div>
      </div>
    ),
  },
  {
    tab: "Também vi isso",
    title: "Junte forças com os vizinhos",
    text: "Se alguém já relatou o mesmo problema, você só confirma. Nada de relato repetido, e quanto mais confirmações, maior a prioridade.",
    cta: "Ver como priorizamos",
    bg: "bg-blush",
    visual: (
      <div className="flex h-full items-center justify-center">
        <Bubble className="w-full max-w-xs text-center">
          <div className="flex justify-center -space-x-3">
            {(["laranja", "limao", "siciliano", "toranja"] as const).map((c) => (
              <span key={c} className="rounded-full border-4 border-white bg-white">
                <Mascot corpo={false} fruta={c} animado className="size-12" />
              </span>
            ))}
          </div>
          <p className="mt-4 font-display text-3xl font-bold">+12 vizinhos</p>
          <p className="text-ink/60">confirmaram este relato</p>
          <p className="mt-4 rounded-full bg-citrus py-2 font-semibold">👍 Também vi isso</p>
        </Bubble>
      </div>
    ),
  },
  {
    tab: "Acompanhamento",
    title: "Saiba em que pé está",
    text: "Cada relato tem um protocolo e você recebe um aviso a cada etapa. Só é concluído com a foto do antes e do depois.",
    cta: "Ver as etapas",
    bg: "bg-[#bcdcff]",
    visual: (
      <div className="flex h-full items-center">
        <Bubble className="w-full max-w-sm">
          <p className="text-sm font-semibold text-ink/45">Protocolo #LP-26-04821</p>
          <ol className="mt-4 space-y-4">
            {[
              { s: "Recebido", c: "bg-slate-400", done: true },
              { s: "Em análise", c: "bg-amber-500", done: true },
              { s: "Agendado", c: "bg-sky", done: true },
              { s: "Concluído", c: "bg-brand-500", done: false },
            ].map((e) => (
              <li key={e.s} className="flex items-center gap-3">
                <span className={`size-4 rounded-full ${e.done ? e.c : "border-2 border-ink/20 bg-white"}`} />
                <span className={e.done ? "font-semibold" : "text-ink/40"}>{e.s}</span>
              </li>
            ))}
          </ol>
        </Bubble>
      </div>
    ),
  },
  {
    tab: "Mapa da comunidade",
    title: "Veja o que acontece na cidade",
    text: "Um mapa com os relatos de todo mundo, filtrável por urgência, bairro e status. Transparência para quem mora e para quem administra.",
    cta: "Explorar o mapa",
    bg: "bg-[#bfe8cf]",
    visual: (
      <div className="flex h-full items-center">
        <div className="w-full overflow-hidden rounded-2xl bg-[#eef1e8] shadow-sm">
          <svg viewBox="0 0 320 220" className="block w-full">
            <g fill="#e2e7da">
              {Array.from({ length: 4 }).map((_, c) =>
                Array.from({ length: 3 }).map((_, r) => (
                  <rect key={`${c}${r}`} x={10 + c * 78} y={10 + r * 70} width="64" height="58" rx="6" />
                )),
              )}
            </g>
            <path d="M-5 120 C 80 90, 160 150, 330 100" stroke="#b8dbe8" strokeWidth="10" fill="none" />
            {[
              [70, 60, "#e5484d"], [170, 50, "#f2a516"], [250, 140, "#2f9e5c"],
              [110, 170, "#f2a516"], [210, 90, "#e5484d"], [40, 140, "#2f9e5c"],
            ].map(([x, y, c]) => (
              <path key={`${x}${y}`} transform={`translate(${x} ${y})`} d="M0 0 C -3 -6, -9 -9, -9 -15 A 9 9 0 1 1 9 -15 C 9 -9, 3 -6, 0 0 Z" fill={c as string} stroke="#fff" strokeWidth="2" />
            ))}
          </svg>
        </div>
      </div>
    ),
  },
  {
    tab: "Painel da prefeitura",
    title: "Para quem cuida da cidade",
    text: "Fila priorizada automaticamente, mapa de calor por bairro e rotas para as equipes. Decisões com base no que a população vê nas ruas.",
    cta: "Quero conhecer o painel",
    bg: "bg-ink",
    dark: true,
    visual: (
      <div className="flex h-full items-center">
        <div className="w-full space-y-2 rounded-2xl bg-white/10 p-4">
          {[
            { t: "Vegetação bloqueando a passagem", n: 21, c: "bg-urg-alta" },
            { t: "Mato cobrindo a calçada", n: 12, c: "bg-urg-alta" },
            { t: "Terreno com mato alto", n: 8, c: "bg-urg-media" },
            { t: "Canteiro sem poda", n: 3, c: "bg-urg-baixa" },
          ].map((r) => (
            <div key={r.t} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5 text-white">
              <span className={`h-7 w-1 rounded-full ${r.c}`} />
              <span className="flex-1 truncate text-sm">{r.t}</span>
              <span className="text-xs text-white/60">👍 {r.n}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const PAD = 24; // igual ao px-6 do trilho

export function FeatureCarousel() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const goTo = (i: number) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - PAD, behavior: "smooth" });
    setActive(i);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const children = (Array.from(el.children) as HTMLElement[]).slice(0, slides.length);
    let nearest = 0;
    let best = Infinity;
    children.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - el.offsetLeft - PAD - el.scrollLeft);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setActive(nearest);
  };

  return (
    <section id="como-funciona" className="scroll-mt-20 overflow-hidden bg-white pb-24 pt-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="mx-auto max-w-md text-center font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
          O app de zeladoria para cada rua
        </h2>

        <div className="no-scrollbar mt-10 flex gap-3 overflow-x-auto pb-2 sm:justify-center" role="tablist" aria-label="Recursos do app">
          {slides.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => goTo(i)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active === i ? "bg-ink text-white" : "bg-cream text-ink hover:bg-ink/10"
              }`}
            >
              {active === i && <span className="size-2 rounded-full bg-white" />}
              {s.tab}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar mx-auto mt-8 flex max-w-[1200px] snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6"
      >
        {slides.map((s, i) => (
          <article
            key={s.tab}
            aria-hidden={active !== i}
            className={`grid min-h-[420px] w-[88%] shrink-0 snap-start gap-8 overflow-hidden rounded-2xl p-8 sm:p-12 lg:w-[86%] lg:grid-cols-2 lg:gap-16 lg:p-16 ${s.bg} ${
              s.dark ? "text-white" : "text-ink"
            }`}
          >
            <div className="min-h-56">{s.visual}</div>
            <div className="flex flex-col justify-center">
              <h3 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{s.title}</h3>
              <p className={`mt-4 max-w-sm leading-relaxed ${s.dark ? "text-white/75" : "text-ink/75"}`}>{s.text}</p>
              <a
                href="#baixar"
                tabIndex={active === i ? 0 : -1}
                className={`mt-7 self-start rounded-full px-6 py-3 text-sm font-semibold transition ${
                  s.dark ? "bg-citrus text-ink hover:bg-white" : "bg-white text-ink hover:bg-ink hover:text-white"
                }`}
              >
                {s.cta}
              </a>
            </div>
          </article>
        ))}
        {/* espaço final para o último cartão encostar no início */}
        <div className="w-[10%] shrink-0" aria-hidden="true" />
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            aria-label={`Ir para ${s.tab}`}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${active === i ? "w-6 bg-ink" : "w-2 bg-ink/20"}`}
          />
        ))}
      </div>
    </section>
  );
}
