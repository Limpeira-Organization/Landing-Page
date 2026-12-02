import { site } from "@/lib/site";
import { Logo } from "../Logo";
import { Mascot } from "../Mascot";

const columns = [
  {
    title: "LimPeira",
    links: [
      { label: "Como funciona", href: "#como-funciona" },
      { label: "O que relatar", href: "#o-que-relatar" },
      { label: "Nossa missão", href: "#para-quem" },
    ],
  },
  {
    title: "Para a prefeitura",
    links: [
      { label: "Painel do gestor", href: "#como-funciona" },
      { label: "Fale com a gente", href: `mailto:${site.contactEmail}` },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { label: "Perguntas frequentes", href: "#duvidas" },
      { label: "Privacidade", href: "#duvidas" },
    ],
  },
];

function StoreBadge({ name, url }: { name: string; url: string | null }) {
  const cls = "inline-flex flex-col rounded-xl bg-ink px-5 py-2.5 text-left leading-tight text-white";
  const body = (
    <>
      <span className="text-[10px] opacity-70">{url ? "Disponível no" : "Em breve no"}</span>
      <span className="text-sm font-bold">{name}</span>
    </>
  );
  return url ? (
    <a href={url} className={cls}>{body}</a>
  ) : (
    <span className={cls} aria-disabled="true">{body}</span>
  );
}

export function FooterCta() {
  return (
    <footer id="baixar" className="scroll-mt-20">
      {/* curva */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-14 w-full sm:h-20" aria-hidden="true">
        <path d="M0 0 Q 720 150 1440 20 L1440 90 L0 90 Z" fill="#ffc83d" />
      </svg>

      <div className="bg-citrus px-6 pb-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center pt-4 text-center">
          <Mascot className="float w-24" mood="feliz" animado />
          <a
            href={site.playStoreUrl ?? site.appStoreUrl ?? "#baixar"}
            className="mt-6 inline-flex rounded-full bg-brand-700 px-14 py-6 font-display text-4xl font-bold text-white shadow-[0_6px_0_#141414] transition hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-1 active:shadow-none sm:text-5xl"
          >
            Baixar o app
          </a>
          <div className="mt-6 flex gap-3">
            <StoreBadge name="Google Play" url={site.playStoreUrl} />
            <StoreBadge name="App Store" url={site.appStoreUrl} />
          </div>
        </div>

        <div className="mx-auto mt-20 grid max-w-[1200px] gap-10 border-t border-ink/15 pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-ink/70">
              Zeladoria urbana colaborativa. Feito em {site.city}.
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <p className="font-semibold">{c.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-ink/75 hover:text-ink hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-[1200px] text-sm text-ink/60">
          © {site.year} {site.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
