"use client";

import { useState } from "react";

type Urgency = "baixa" | "media" | "alta";
type Status = "Recebido" | "Em análise" | "Agendado" | "Concluído";

type Report = {
  id: string;
  x: number;
  y: number;
  urgency: Urgency;
  status: Status;
  title: string;
  place: string;
  confirmations: number;
};

// Dados fictícios, só para demonstração.
const reports: Report[] = [
  { id: "LP-26-04821", x: 182, y: 118, urgency: "alta", status: "Em análise", title: "Mato cobrindo a calçada", place: "Centro", confirmations: 12 },
  { id: "LP-26-04790", x: 318, y: 92, urgency: "media", status: "Agendado", title: "Praça com vegetação alta", place: "Vila Nova", confirmations: 5 },
  { id: "LP-26-04755", x: 452, y: 150, urgency: "baixa", status: "Recebido", title: "Canteiro sem poda", place: "Jardim Primavera", confirmations: 1 },
  { id: "LP-26-04702", x: 120, y: 262, urgency: "media", status: "Concluído", title: "Terreno com mato alto", place: "Parque das Árvores", confirmations: 8 },
  { id: "LP-26-04688", x: 268, y: 236, urgency: "alta", status: "Agendado", title: "Mato escondendo a placa", place: "Centro", confirmations: 21 },
  { id: "LP-26-04650", x: 404, y: 300, urgency: "baixa", status: "Concluído", title: "Grama alta no ponto de ônibus", place: "Jardim das Flores", confirmations: 3 },
  { id: "LP-26-04611", x: 532, y: 262, urgency: "alta", status: "Recebido", title: "Vegetação bloqueando a passagem", place: "Vila Operária", confirmations: 9 },
  { id: "LP-26-04597", x: 560, y: 86, urgency: "media", status: "Em análise", title: "Calçada tomada por arbustos", place: "Jardim Primavera", confirmations: 4 },
  { id: "LP-26-04560", x: 210, y: 352, urgency: "baixa", status: "Em análise", title: "Mato no meio-fio", place: "Parque das Árvores", confirmations: 2 },
];

const urgencyInfo: Record<Urgency, { label: string; color: string }> = {
  baixa: { label: "Baixa", color: "#22a356" },
  media: { label: "Média", color: "#f2a516" },
  alta: { label: "Alta", color: "#e5484d" },
};

const statusStyle: Record<Status, string> = {
  Recebido: "bg-slate-100 text-slate-700",
  "Em análise": "bg-amber-50 text-amber-700",
  Agendado: "bg-sky-50 text-sky-700",
  Concluído: "bg-brand-50 text-brand-700",
};

type Filter = Urgency | "todas";

export function DemoMap() {
  const [filter, setFilter] = useState<Filter>("todas");
  const [selectedId, setSelectedId] = useState<string>(reports[0].id);
  const [confirmed, setConfirmed] = useState<Set<string>>(new Set());

  const visible = reports.filter((r) => filter === "todas" || r.urgency === filter);
  const selected = visible.find((r) => r.id === selectedId) ?? visible[0];

  const filters: { value: Filter; label: string }[] = [
    { value: "todas", label: `Todas (${reports.length})` },
    ...(["alta", "media", "baixa"] as Urgency[]).map((u) => ({
      value: u,
      label: `${urgencyInfo[u].label} (${reports.filter((r) => r.urgency === u).length})`,
    })),
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm">
        <div className="flex flex-wrap gap-2 border-b border-ink/5 p-3" role="group" aria-label="Filtrar por urgência">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                filter === f.value ? "bg-ink text-white" : "bg-paper text-ink/70 hover:bg-brand-50"
              }`}
            >
              {f.value !== "todas" && (
                <span className="size-2 rounded-full" style={{ background: urgencyInfo[f.value].color }} />
              )}
              {f.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 640 420" className="block h-auto w-full bg-[#eef1e8]" role="img" aria-label="Mapa ilustrativo com relatos de exemplo">
          {/* quadras */}
          <g fill="#e2e7da">
            {Array.from({ length: 7 }).map((_, c) =>
              Array.from({ length: 5 }).map((_, r) => (
                <rect key={`${c}-${r}`} x={14 + c * 90} y={14 + r * 82} width="74" height="66" rx="6" />
              )),
            )}
          </g>
          {/* praças e parques */}
          <g fill="#cfe7d2">
            <rect x="194" y="96" width="74" height="66" rx="6" />
            <rect x="104" y="260" width="164" height="66" rx="6" />
            <rect x="464" y="14" width="74" height="66" rx="6" />
          </g>
          {/* córrego */}
          <path d="M-10 190 C 120 150, 200 230, 320 190 S 520 140, 660 200" fill="none" stroke="#b8dbe8" strokeWidth="14" strokeLinecap="round" />
          {/* avenida diagonal */}
          <path d="M0 420 L 640 0" stroke="#ffffff" strokeWidth="10" opacity="0.9" />
          <path d="M0 420 L 640 0" stroke="#f3d27a" strokeWidth="2" strokeDasharray="10 8" opacity="0.9" />

          {reports.map((r) => {
            const isVisible = visible.includes(r);
            const isSelected = selected?.id === r.id;
            const color = urgencyInfo[r.urgency].color;
            return (
              <g
                key={r.id}
                transform={`translate(${r.x} ${r.y})`}
                className="cursor-pointer transition-opacity duration-300"
                opacity={isVisible ? 1 : 0.12}
                onClick={() => isVisible && setSelectedId(r.id)}
                role="button"
                tabIndex={isVisible ? 0 : -1}
                aria-label={`${r.title}, urgência ${urgencyInfo[r.urgency].label}`}
                onKeyDown={(e) => {
                  if (isVisible && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setSelectedId(r.id);
                  }
                }}
              >
                {isVisible && r.urgency === "alta" && r.status !== "Concluído" && (
                  <circle r="10" fill={color} className="pin-pulse" />
                )}
                <path
                  d="M0 0 C -4 -8, -12 -12, -12 -20 A 12 12 0 1 1 12 -20 C 12 -12, 4 -8, 0 0 Z"
                  fill={color}
                  stroke="#fff"
                  strokeWidth={isSelected ? 3 : 2}
                  transform={isSelected ? "scale(1.3)" : undefined}
                />
                <circle cy={isSelected ? -26 : -20} r="4.5" fill="#fff" />
              </g>
            );
          })}
        </svg>
      </div>

      <aside className="rounded-3xl border border-ink/10 bg-white p-5 shadow-sm" aria-live="polite">
        {selected ? (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink/40">#{selected.id}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[selected.status]}`}>
                {selected.status}
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold leading-tight">{selected.title}</h3>
            <p className="mt-1 text-sm text-ink/60">Bairro {selected.place}</p>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/50">Urgência</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="size-2 rounded-full" style={{ background: urgencyInfo[selected.urgency].color }} />
                  {urgencyInfo[selected.urgency].label}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/50">Confirmações</dt>
                <dd className="font-semibold">
                  👍 {selected.confirmations + (confirmed.has(selected.id) ? 1 : 0)} vizinhos
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={confirmed.has(selected.id)}
              className="mt-6 w-full rounded-xl border-2 border-brand-600 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 disabled:border-brand-600 disabled:bg-brand-600 disabled:text-white"
              onClick={() => setConfirmed((s) => new Set(s).add(selected.id))}
            >
              {confirmed.has(selected.id) ? "✓ Apoio registrado" : "Também vi isso"}
            </button>
            <p className="mt-2 text-xs text-ink/50">
              Em vez de criar um relato repetido, você soma seu apoio, e o problema sobe na fila de prioridade.
            </p>
          </>
        ) : (
          <p className="text-sm text-ink/60">Nenhum relato com esse filtro.</p>
        )}
        <p className="mt-5 border-t border-ink/5 pt-4 text-xs text-ink/40">
          Mapa e relatos ilustrativos. No app, os pontos vêm dos relatos reais da cidade.
        </p>
      </aside>
    </div>
  );
}
