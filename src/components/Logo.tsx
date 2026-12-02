// Logo "Pino-laranja": pino de mapa com uma fatia de laranja e uma folhinha.
export function LogoMark({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
      <path d="M44 10c3-7 10-10 17-8-1 7-8 11-15 10Z" fill="#1f7a45" />
      <path d="M32 78C22 64 6 52 6 32a26 26 0 1 1 52 0c0 20-16 32-26 46Z" fill="#f26b1d" />
      <circle cx="32" cy="32" r="18" fill="#fff4e8" />
      <circle cx="32" cy="32" r="15" fill="#ff9a3c" />
      <path
        d="M17 32h30M32 17v30M21.4 21.4l21.2 21.2M42.6 21.4 21.4 42.6"
        stroke="#fff4e8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="3" fill="#fff4e8" />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  /** versão para fundo escuro (LIM em branco) */
  light?: boolean;
};

export function Logo({ className = "", light = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span
        className={`font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.02em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        LIM<span className="text-brand-500">PEIRA</span>
      </span>
    </span>
  );
}
