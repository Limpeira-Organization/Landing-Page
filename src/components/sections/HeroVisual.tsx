import Image from "next/image";
import { BatteryFull, Camera, MapPin, Signal, Wifi, X } from "lucide-react";
import praca from "@/assets/fotos/praca-mato-alto.jpg";
import { HeroMascot } from "../HeroMascot";

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" fill="currentColor" />
    </svg>
  );
}

// Ilustração do topo: celular com a tela "Novo relato" + Fatia + cartão de protocolo.
// Tamanhos em "cqw" (porcentagem da largura da ilustração), para escalar junto no celular.
export function HeroVisual() {
  return (
    <div className="@container relative mx-auto aspect-square w-full max-w-[540px]">
      {/* fundo */}
      <div className="absolute inset-[7%] rounded-full bg-sun" />
      <div className="absolute inset-[18%] rounded-full bg-[#ffe27a]" />
      <Sparkle className="absolute left-[12%] top-[8%] size-[5cqw] text-white" />
      <Sparkle className="absolute bottom-[8%] right-[30%] size-[3.5cqw] text-white" />
      <Sparkle className="absolute right-[6%] top-[30%] size-[3cqw] text-white" />

      {/* celular */}
      <div
        className="absolute left-[38%] top-[4%] w-[42%] rotate-[4deg] rounded-[6.5cqw] border-[1.4cqw] border-ink bg-ink shadow-2xl shadow-brand-900/30"
        aria-hidden="true"
      >
        <div className="overflow-hidden rounded-[5cqw] bg-white px-[2.6cqw] pb-[3cqw] pt-[1.8cqw] text-ink">
          <div className="flex items-center justify-between text-[1.8cqw] font-semibold">
            <span>9:41</span>
            <span className="flex items-center gap-[0.6cqw]">
              <Signal className="size-[2.2cqw]" />
              <Wifi className="size-[2.2cqw]" />
              <BatteryFull className="size-[2.6cqw]" />
            </span>
          </div>

          <div className="mt-[2cqw] flex items-center justify-between">
            <span className="font-display text-[3.4cqw] font-bold">Novo relato</span>
            <X className="size-[3cqw] text-ink/40" />
          </div>

          <div className="relative mt-[1.8cqw] aspect-[4/3] overflow-hidden rounded-[2.6cqw]">
            <Image src={praca} alt="" fill placeholder="blur" sizes="240px" className="object-cover" />
            <span className="absolute left-[1.4cqw] top-[1.4cqw] flex items-center gap-[0.6cqw] rounded-full bg-black/55 px-[1.4cqw] py-[0.5cqw] text-[1.6cqw] font-semibold text-white">
              <Camera className="size-[2cqw]" /> Foto anexada
            </span>
            <span className="absolute left-[58%] top-[55%] -translate-x-1/2 -translate-y-full">
              <span className="pin-pulse absolute bottom-0 left-1/2 size-[3cqw] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand-500/70" />
              <svg viewBox="0 0 64 80" className="relative w-[5cqw] drop-shadow">
                <path d="M32 78C22 64 6 52 6 32a26 26 0 1 1 52 0c0 20-16 32-26 46Z" fill="#f26b1d" stroke="#fff" strokeWidth="4" />
                <circle cx="32" cy="32" r="12" fill="#fff4e8" />
              </svg>
            </span>
          </div>

          <div className="mt-[2cqw] flex items-center gap-[1.6cqw] rounded-[2cqw] border border-ink/10 p-[1.6cqw]">
            <span className="flex size-[5cqw] shrink-0 items-center justify-center rounded-[1.4cqw] bg-brand-500 text-white">
              <MapPin className="size-[3cqw]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[2.2cqw] font-bold">Praça do bairro</span>
              <span className="block text-[1.8cqw] text-ink/50">GPS · precisão de 4 m</span>
            </span>
          </div>

          <p className="mb-[1cqw] mt-[2cqw] text-[1.9cqw] font-semibold text-ink/55">Urgência</p>
          <div className="grid grid-cols-3 gap-[1cqw] text-center text-[1.9cqw] font-semibold">
            <span className="rounded-[1.4cqw] border border-ink/10 py-[1cqw] text-ink/45">Baixa</span>
            <span className="rounded-[1.4cqw] border border-ink/10 py-[1cqw] text-ink/45">Média</span>
            <span className="rounded-[1.4cqw] border-2 border-urg-alta bg-red-50 py-[1cqw] text-red-700">Alta</span>
          </div>

          <div className="mt-[2.4cqw] rounded-[2cqw] bg-brand-500 py-[2cqw] text-center text-[2.5cqw] font-bold text-white">
            Enviar relato
          </div>
        </div>
      </div>

      {/* cartão de protocolo */}
      <div
        className="float-slow absolute left-[1%] top-[15%] w-[40%] rounded-[3.5cqw] bg-white p-[2.8cqw] shadow-xl shadow-brand-900/15"
        aria-hidden="true"
      >
        <p className="text-[1.8cqw] font-semibold uppercase tracking-wide text-ink/40">Protocolo</p>
        <p className="font-display text-[3.2cqw] font-bold leading-tight">#LP-26-04821</p>
        <div className="mt-[1.6cqw] flex gap-[0.8cqw]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-[1cqw] flex-1 rounded-full ${i < 3 ? "bg-sky" : "bg-ink/10"}`} />
          ))}
        </div>
        <p className="mt-[1.4cqw] flex items-center gap-[1cqw] text-[2cqw] font-semibold text-[#1d6fc2]">
          <span className="size-[1.6cqw] rounded-full bg-sky" /> Equipe agendada
        </p>
      </div>

      {/* selo */}
      <div className="wiggle absolute bottom-[16%] right-[1%] flex size-[24%] flex-col items-center justify-center rounded-full bg-sky text-center text-white shadow-xl">
        <span className="font-display text-[6cqw] font-extrabold leading-none">100%</span>
        <span className="text-[2.4cqw] font-bold leading-tight">grátis<br />sem senha</span>
      </div>

      {/* mascote clicável */}
      <HeroMascot className="absolute bottom-[3%] left-[3%] w-[37%]" />
    </div>
  );
}
