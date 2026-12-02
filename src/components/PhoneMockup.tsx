// Ilustração da tela "Novo Relato" do app, feita só com HTML/CSS.
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]" aria-hidden="true">
      {/* aparelho */}
      <div className="rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl shadow-brand-900/30">
        <div className="relative overflow-hidden rounded-[2rem] bg-white">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />

          <div className="px-4 pb-5 pt-10">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-lg font-bold">Novo relato</span>
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-semibold text-brand-700">
                Cenoura Radiante
              </span>
            </div>

            {/* foto */}
            <div className="grass-pattern relative h-36 overflow-hidden rounded-2xl">
              <svg viewBox="0 0 200 100" className="absolute inset-x-0 bottom-0 h-24 w-full" preserveAspectRatio="none">
                {Array.from({ length: 28 }).map((_, i) => {
                  const x = i * 7.5 + 2;
                  const h = 40 + ((i * 37) % 45);
                  return (
                    <path
                      key={i}
                      d={`M${x} 100 Q${x + 3} ${100 - h / 2} ${x + (i % 2 ? 6 : -4)} ${100 - h}`}
                      stroke={i % 3 ? "#136839" : "#22a356"}
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
              <span className="absolute left-2 top-2 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-medium text-white">
                📷 Foto anexada
              </span>
            </div>

            {/* localização */}
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-ink/10 p-2.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold">Rua das Palmeiras, 230</p>
                <p className="text-[10px] text-ink/50">GPS · precisão de 4 m</p>
              </div>
              <span className="ml-auto text-[10px] font-semibold text-brand-600">Ajustar</span>
            </div>

            {/* urgência */}
            <p className="mb-1.5 mt-3 text-[11px] font-semibold text-ink/60">Urgência</p>
            <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
              <span className="rounded-lg border border-ink/10 py-1.5 text-center text-ink/50">Baixa</span>
              <span className="rounded-lg border-2 border-urg-media bg-urg-media/10 py-1.5 text-center text-[#9a6200]">
                Média
              </span>
              <span className="rounded-lg border border-ink/10 py-1.5 text-center text-ink/50">Alta</span>
            </div>

            <div className="mt-4 rounded-xl bg-brand-600 py-3 text-center text-sm font-bold text-white">
              Enviar relato
            </div>
          </div>
        </div>
      </div>

      {/* cartão flutuante: protocolo */}
      <div className="absolute -right-6 top-24 hidden w-48 rounded-2xl border border-ink/5 bg-white p-3 shadow-xl sm:block lg:-right-16">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/40">Protocolo</p>
        <p className="font-display text-sm font-bold">#LP-26-04821</p>
        <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
          <span className="size-1.5 rounded-full bg-amber-500" /> Em análise
        </span>
      </div>

      {/* cartão flutuante: confirmações */}
      <div className="absolute -left-8 bottom-16 hidden items-center gap-2 rounded-2xl border border-ink/5 bg-white p-3 shadow-xl sm:flex lg:-left-20">
        <span className="flex size-8 items-center justify-center rounded-full bg-citrus text-sm">👍</span>
        <div>
          <p className="text-xs font-bold">+12 vizinhos</p>
          <p className="text-[10px] text-ink/50">confirmaram este relato</p>
        </div>
      </div>
    </div>
  );
}
