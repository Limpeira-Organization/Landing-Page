import Image, { type StaticImageData } from "next/image";
import placa from "@/assets/fotos/placa-encoberta.jpg";
import praca from "@/assets/fotos/praca-mato-alto.jpg";
import { Mascot } from "../Mascot";
import { Reveal } from "../Reveal";

type Foto = {
  src: StaticImageData;
  alt: string;
  pin: { x: string; y: string };
  titulo: string;
  local: string;
  urgencia: "Média" | "Alta";
};

const fotos: Foto[] = [
  {
    src: placa,
    alt: "Touceira de capim alto cobrindo uma placa de trânsito na beira de uma rua",
    pin: { x: "49%", y: "22%" },
    titulo: "Placa de trânsito encoberta pelo mato",
    local: "Beira de avenida",
    urgencia: "Alta",
  },
  {
    src: praca,
    alt: "Caminho de praça com rachaduras, tomado por capim alto e galhos baixos",
    pin: { x: "58%", y: "50%" },
    titulo: "Praça com mato alto e caminho tomado",
    local: "Área de lazer pública",
    urgencia: "Média",
  },
];

const corUrgencia = { Alta: "bg-urg-alta", Média: "bg-urg-media" };

export function RealPhotos() {
  return (
    <section className="relative overflow-hidden bg-leaf py-24 text-white">
      {/* textura de folhas no fundo */}
      <div className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-leaf-light/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 size-[28rem] rounded-full bg-sky/25 blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-citrus">
            📷 Fotos reais
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
            Você já passou por aqui. A gente também.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Mato cobrindo placa, praça que ninguém usa, caminho tomado. Com o LimPeira, cada
            cena dessas vira um relato com foto, local exato e urgência.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {fotos.map((f, i) => (
            <Reveal key={f.titulo} delay={i * 150}>
              <figure className="group relative overflow-hidden rounded-3xl bg-ink shadow-2xl shadow-black/30">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* pino que cai na foto */}
                  <span
                    className="pin-drop absolute"
                    style={{ left: f.pin.x, top: f.pin.y, animationDelay: `${300 + i * 200}ms` }}
                    aria-hidden="true"
                  >
                    <span className="pin-pulse absolute bottom-0 left-1/2 size-6 -translate-x-1/2 translate-y-1/2 rounded-full bg-brand-500/70" />
                    <svg viewBox="0 0 64 80" className="relative h-14 w-auto drop-shadow-lg">
                      <path d="M32 78C22 64 6 52 6 32a26 26 0 1 1 52 0c0 20-16 32-26 46Z" fill="#f26b1d" stroke="#fff" strokeWidth="3" />
                      <circle cx="32" cy="32" r="12" fill="#fff4e8" />
                    </svg>
                  </span>
                </div>

                {/* cartão do relato */}
                <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 text-ink shadow-lg backdrop-blur">
                  <Mascot corpo={false} mood={f.urgencia === "Alta" ? "uau" : "piscando"} animado className="size-11 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{f.titulo}</p>
                    <p className="text-xs text-ink/55">{f.local} · exemplo de relato</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-ink/5 px-2.5 py-1 text-xs font-semibold">
                    <span className={`size-2 rounded-full ${corUrgencia[f.urgencia]}`} />
                    {f.urgencia}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Fatia espiando no canto */}
      <div className="pointer-events-none absolute -bottom-2 right-[6%] hidden w-28 overflow-hidden lg:block" aria-hidden="true">
        <div className="peek">
          <Mascot mood="uau" animado membros="#fff4e8" className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
