import { Mascot } from "../Mascot";

// Números que descrevem o produto (não são métricas de uso inventadas).
const facts = [
  { value: "30s", label: "para enviar um relato" },
  { value: "0", label: "senhas para decorar" },
  { value: "3", label: "níveis de urgência" },
  { value: "100%", label: "gratuito para o cidadão" },
];

export function JoinBand() {
  return (
    <section className="bg-white px-6 pb-24">
      <div className="sky-clouds relative mx-auto max-w-[1200px] overflow-hidden rounded-2xl px-6 py-16 text-center text-white sm:py-20">
        <span className="float absolute left-[14%] top-[18%] hidden rounded-full border-4 border-white/80 sm:block">
          <Mascot corpo={false} fruta="laranja" animado className="size-16" />
        </span>
        <span className="float-slow absolute right-[12%] top-[26%] hidden rounded-full border-4 border-white/80 sm:block">
          <Mascot corpo={false} fruta="limao" mood="piscando" animado className="size-14" />
        </span>
        <span className="float-slow absolute left-[24%] top-[52%] hidden rounded-full border-4 border-white/80 sm:block">
          <Mascot corpo={false} fruta="siciliano" mood="uau" animado className="size-14" />
        </span>
        <span className="float absolute right-[24%] top-[50%] hidden rounded-full border-4 border-white/80 sm:block">
          <Mascot corpo={false} fruta="toranja" mood="orgulhoso" animado className="size-12" />
        </span>

        <p className="mx-auto inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-4 py-1.5 text-sm font-semibold">
          <span className="flex -space-x-1.5">
            {(["laranja", "siciliano", "limao"] as const).map((c) => (
              <Mascot key={c} corpo={false} fruta={c} className="size-5" />
            ))}
          </span>
          Lançamento em Limeira
        </p>
        <h2 className="relative mx-auto mt-6 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Junte-se aos vizinhos que cuidam de Limeira
        </h2>
        <a
          href="#baixar"
          className="relative mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
        >
          Baixar o app
        </a>

        <dl className="relative mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-y-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-5xl font-bold">{f.value}</dd>
              <dd className="mt-2 text-sm font-semibold">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
