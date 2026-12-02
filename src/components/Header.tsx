"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Mascot } from "./Mascot";

type MenuColumn = { title: string; links: { label: string; href: string }[] };
type Menu = { label: string; columns: MenuColumn[] };

const menus: Menu[] = [
  {
    label: "Para você",
    columns: [
      {
        title: "Usando o app",
        links: [
          { label: "Como relatar um problema", href: "#como-funciona" },
          { label: "Acompanhar meu protocolo", href: "#como-funciona" },
          { label: "Confirmar relato de um vizinho", href: "#como-funciona" },
          { label: "Mapa da comunidade", href: "#como-funciona" },
        ],
      },
      {
        title: "Sua conta",
        links: [
          { label: "Entrar sem senha", href: "#duvidas" },
          { label: "Privacidade e localização", href: "#duvidas" },
        ],
      },
    ],
  },
  {
    label: "Para a prefeitura",
    columns: [
      {
        title: "Painel do gestor",
        links: [
          { label: "Fila priorizada", href: "#como-funciona" },
          { label: "Mapa de calor por bairro", href: "#como-funciona" },
          { label: "Rotas para as equipes", href: "#como-funciona" },
        ],
      },
      {
        title: "Transparência",
        links: [
          { label: "Relatórios e indicadores", href: "#como-funciona" },
          { label: "Dados abertos", href: "#como-funciona" },
        ],
      },
    ],
  },
  {
    label: "O que relatar",
    columns: [
      {
        title: "Disponível agora",
        links: [
          { label: "Mato alto na calçada", href: "#o-que-relatar" },
          { label: "Praças e canteiros", href: "#o-que-relatar" },
          { label: "Terrenos públicos", href: "#o-que-relatar" },
        ],
      },
      {
        title: "Em breve",
        links: [
          { label: "Iluminação pública", href: "#o-que-relatar" },
          { label: "Buracos na rua", href: "#o-que-relatar" },
          { label: "Entulho e descarte", href: "#o-que-relatar" },
        ],
      },
    ],
  },
  {
    label: "Sobre",
    columns: [
      {
        title: "LimPeira",
        links: [
          { label: "Nossa missão", href: "#para-quem" },
          { label: "Perguntas frequentes", href: "#duvidas" },
          { label: "Fale com a gente", href: "#baixar" },
        ],
      },
    ],
  },
];

export function AnnouncementBar() {
  return (
    <div className="bg-citrus px-4 py-3 text-center text-sm font-medium text-ink sm:text-base">
      <a href="#baixar" className="underline decoration-1 underline-offset-4 hover:decoration-2">
        Chegando em Limeira: seja um dos primeiros a usar →
      </a>
    </div>
  );
}

export function Header() {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const open = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(i);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-[0_4px_20px_rgb(0_0_0/0.06)]" : ""}`}
      onMouseLeave={scheduleClose}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center gap-10 px-6 lg:px-14">
        <a href="#topo" aria-label="LimPeira — início" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden flex-1 lg:block" aria-label="Principal">
          <ul className="flex items-center gap-1">
            {menus.map((m, i) => (
              <li key={m.label} onMouseEnter={() => open(i)}>
                <button
                  type="button"
                  aria-expanded={openMenu === i}
                  onClick={() => (openMenu === i ? setOpenMenu(null) : open(i))}
                  className={`rounded-full px-3 py-2 text-[17px] transition-colors hover:text-brand-700 ${
                    openMenu === i ? "font-semibold text-ink" : "text-ink/85"
                  }`}
                >
                  {m.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-8 lg:flex">
          <a href="#duvidas" className="text-[17px] text-ink/85 hover:text-brand-700">
            Ajuda
          </a>
          <a
            href="#baixar"
            className="rounded-full bg-brand-700 px-7 py-4 text-[15px] font-bold text-white shadow-[0_4px_0_#141414] transition hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-0.5 active:shadow-none"
          >
            Baixar o app
          </a>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* mega menu (desktop) */}
      {openMenu !== null && (
        <div
          className="absolute inset-x-0 top-full hidden rounded-b-3xl border-t border-ink/5 bg-white shadow-[0_24px_40px_rgb(0_0_0/0.08)] lg:block"
          onMouseEnter={() => open(openMenu)}
        >
          <div className="mx-auto flex max-w-[1440px] gap-16 px-14 pb-12 pt-10">
            {menus[openMenu].columns.map((col) => (
              <div key={col.title} className="min-w-52">
                <p className="mb-4 text-[17px] font-semibold">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        onClick={() => setOpenMenu(null)}
                        className="text-[17px] text-ink/80 hover:text-brand-700 hover:underline"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <a
              href="#baixar"
              onClick={() => setOpenMenu(null)}
              className="group ml-auto block w-[340px] overflow-hidden rounded-3xl bg-cream"
            >
              <div className="relative flex h-48 items-end justify-center overflow-hidden bg-sun">
                <span className="absolute left-8 top-6 h-5 w-10 rounded-full bg-white" />
                <span className="absolute right-10 top-12 h-6 w-14 rounded-full bg-white" />
                <span className="absolute -bottom-10 -left-6 size-28 rounded-full bg-[#ffc21a]" />
                <span className="absolute -bottom-12 -right-4 size-32 rounded-full bg-[#ffc21a]" />
                <Mascot animado className="relative -mb-6 w-32 transition-transform group-hover:-translate-y-2" />
              </div>
              <p className="px-6 py-4 text-center text-[17px]">Baixe o LimPeira grátis →</p>
            </a>
          </div>
        </div>
      )}

      {/* menu mobile */}
      {mobileOpen && (
        <nav id="menu-mobile" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-ink/5 bg-white px-6 pb-8 lg:hidden">
          {menus.map((m) => (
            <details key={m.label} className="group border-b border-ink/10 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                {m.label}
                <span className="transition group-open:rotate-180">⌄</span>
              </summary>
              {m.columns.map((col) => (
                <div key={col.title} className="mt-4">
                  <p className="text-sm font-semibold text-ink/50">{col.title}</p>
                  <ul className="mt-2 space-y-2">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} onClick={() => setMobileOpen(false)} className="block py-1 text-ink/80">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          ))}
          <a
            href="#baixar"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex justify-center rounded-full bg-brand-700 px-6 py-4 font-bold text-white"
          >
            Baixar o app
          </a>
        </nav>
      )}
    </header>
  );
}
