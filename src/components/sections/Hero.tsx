import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(170deg,#ff9a3c_0%,#ffc58a_35%,#ffe1d2_70%,#fff4e8_100%)]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-6 pb-16 pt-14 lg:min-h-[620px] lg:grid-cols-2 lg:px-14 lg:py-0">
        <div className="lg:pl-24">
          <h1 className="font-display text-[3.2rem] font-bold leading-[1.02] tracking-tight text-ink sm:text-7xl">
            Sua rua mais limpa, com uma foto
          </h1>
          <p className="mt-6 max-w-lg text-xl font-medium text-ink sm:text-2xl">
            Viu mato alto? Avise a prefeitura em 30 segundos. Grátis e sem cadastro.
          </p>
          <a
            href="#baixar"
            className="mt-9 inline-flex rounded-full bg-brand-700 px-12 py-5 text-2xl font-bold text-white shadow-[0_5px_0_#141414] transition hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-1 active:shadow-none"
          >
            Baixar o app
          </a>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
