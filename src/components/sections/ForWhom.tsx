import { Mascot } from "../Mascot";
import { Reveal } from "../Reveal";

// No lugar de depoimentos (o app ainda não foi lançado), três motivos reais para cuidar da rua.
const reasons = [
  {
    text: "Calçada tomada pelo mato empurra quem usa cadeira de rodas, carrinho de bebê ou bengala para o meio da rua.",
    tag: "Acessibilidade e segurança de quem caminha",
    icon: "♿",
  },
  {
    text: "Mato alto esconde lixo e entulho, que viram abrigo para escorpiões, ratos e criadouros do mosquito da dengue.",
    tag: "Saúde pública no bairro",
    icon: "🦟",
  },
  {
    text: "Com foto, localização exata e urgência, a equipe de manutenção vai direto ao ponto certo, sem perder viagem.",
    tag: "Gestão pública mais eficiente",
    icon: "🧭",
  },
];

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" fill="currentColor" />
    </svg>
  );
}

const cardBg = ["bg-[#d6ecff]", "bg-mint", "bg-cream"];

export function ForWhom() {
  return (
    <section id="para-quem" className="scroll-mt-20 bg-white px-6 py-24">
      <div className="relative mx-auto max-w-[900px] py-16 text-center">
        <Mascot corpo={false} fruta="limao" mood="piscando" animado className="float absolute -top-4 left-[4%] hidden size-24 sm:block" />
        <Mascot corpo={false} fruta="siciliano" mood="feliz" animado className="float-slow absolute bottom-0 left-[14%] hidden size-20 sm:block" />
        <Mascot corpo={false} fruta="toranja" mood="uau" animado className="float-slow absolute -top-8 right-[6%] hidden size-24 sm:block" />
        <Mascot corpo={false} fruta="laranja" mood="orgulhoso" animado className="float absolute bottom-2 right-[16%] hidden size-14 sm:block" />
        <Sparkle className="absolute left-[38%] top-0 size-7 text-sun" />
        <Sparkle className="absolute bottom-4 right-[34%] size-4 text-coral" />

        <Reveal>
          <h2 className="mx-auto max-w-xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
            Uma rua cuidada é melhor para todo mundo
          </h2>
        </Reveal>
      </div>

      <ul className="mx-auto mt-6 grid max-w-[1100px] gap-4 md:grid-cols-3">
        {reasons.map((r, i) => (
          <li key={r.tag}>
            <Reveal delay={i * 120} className="h-full">
              <div className={`flex h-full min-h-64 flex-col justify-between rounded-2xl p-8 transition hover:-translate-y-1 ${cardBg[i]}`}>
                <span className="text-3xl" aria-hidden="true">{r.icon}</span>
                <p className="mt-4 text-lg leading-relaxed">{r.text}</p>
                <p className="mt-8 text-sm font-semibold text-ink/60">{r.tag}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
