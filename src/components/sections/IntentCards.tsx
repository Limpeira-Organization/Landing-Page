import { ChevronRight, ClipboardCheck, Fence, Landmark, MapIcon, Sprout, Trees, type LucideIcon } from "lucide-react";
import { Reveal } from "../Reveal";

type Option = {
  label: string;
  hint: string;
  href: string;
  Icon: LucideIcon;
  tone: string;
};

// Tons alternando verde, azul e laranja da marca.
const verde = "bg-mint text-leaf";
const azul = "bg-[#d6ecff] text-[#1d6fc2]";
const laranja = "bg-cream text-brand-600";

const options: Option[] = [
  { label: "Mato na calçada", hint: "Relate em 30 segundos", href: "#como-funciona", Icon: Sprout, tone: verde },
  { label: "Praça abandonada", hint: "Grama alta, poda e limpeza", href: "#como-funciona", Icon: Trees, tone: azul },
  { label: "Terreno com mato", hint: "Áreas públicas sem cuidado", href: "#o-que-relatar", Icon: Fence, tone: laranja },
  { label: "Meu protocolo", hint: "Acompanhe cada etapa", href: "#como-funciona", Icon: ClipboardCheck, tone: azul },
  { label: "Mapa da cidade", hint: "Relatos perto de você", href: "#como-funciona", Icon: MapIcon, tone: verde },
  { label: "Sou da prefeitura", hint: "Conheça o painel do gestor", href: "#como-funciona", Icon: Landmark, tone: laranja },
];

export function IntentCards() {
  return (
    <section className="bg-white px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-[2.6rem]">
            O que você quer resolver hoje?
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {options.map(({ label, hint, href, Icon, tone }, i) => (
            <li key={label}>
              <Reveal delay={i * 70}>
                <a
                  href={href}
                  className="group flex items-center gap-5 rounded-2xl border-2 border-ink/[0.07] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_12px_30px_rgb(20_20_20/0.08)]"
                >
                  <span
                    className={`flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${tone}`}
                  >
                    <Icon className="size-7" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-semibold">{label}</span>
                    <span className="block text-sm text-ink/55">{hint}</span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink/5 transition group-hover:bg-brand-500 group-hover:text-white">
                    <ChevronRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
