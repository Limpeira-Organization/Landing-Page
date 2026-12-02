// "Fatia": o mascote do LimPeira, uma fatia de laranja com cara de sol.
// A "família cítrica" (limão, siciliano, toranja) aparece como coadjuvante.

export type Mood = "feliz" | "piscando" | "uau" | "orgulhoso";
export type Fruta = "laranja" | "limao" | "siciliano" | "toranja";

const INK = "#141414";

const frutas: Record<Fruta, { casca: string; branco: string; polpa: string; bochecha: string }> = {
  laranja: { casca: "#f26b1d", branco: "#fff4e8", polpa: "#ff9a3c", bochecha: "#c2410c" },
  limao: { casca: "#3f9b3a", branco: "#f2fbe6", polpa: "#9fd356", bochecha: "#2f7a2b" },
  siciliano: { casca: "#f2b705", branco: "#fffbe6", polpa: "#ffdc4a", bochecha: "#c2410c" },
  toranja: { casca: "#e8553f", branco: "#fff1ec", polpa: "#ff8f86", bochecha: "#b42318" },
};

type MascotProps = {
  mood?: Mood;
  fruta?: Fruta;
  /** com braços e pernas (true) ou só a fatia, para avatares (false) */
  corpo?: boolean;
  /** cor dos braços e pernas; use uma cor clara em fundos escuros */
  membros?: string;
  /** pisca, respira, acena e gira os gomos */
  animado?: boolean;
  className?: string;
};

function Eye({ x, y, s, big }: { x: number; y: number; s: number; big?: boolean }) {
  return (
    <>
      <ellipse cx={x} cy={y} rx={(big ? 4.6 : 3.6) * s} ry={(big ? 5.8 : 4.6) * s} fill={INK} />
      <circle cx={x + 1.2 * s} cy={y - 1.6 * s} r={1.3 * s} fill="#fff" />
    </>
  );
}

function ArcEye({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      d={`M${x - 4 * s} ${y + s} q${4 * s} ${-6 * s} ${8 * s} 0`}
      stroke={INK}
      strokeWidth={3 * s}
      fill="none"
      strokeLinecap="round"
    />
  );
}

function Face({ cx, cy, s, mood, bochecha, animado }: { cx: number; cy: number; s: number; mood: Mood; bochecha: string; animado?: boolean }) {
  const L = cx - 11 * s;
  const R = cx + 11 * s;
  const my = cy + 8 * s;
  return (
    <g>
      <g className={animado && mood !== "orgulhoso" ? "mascot-eyes" : undefined}>
        {mood === "piscando" || mood === "orgulhoso" ? <ArcEye x={L} y={cy} s={s} /> : <Eye x={L} y={cy} s={s} big={mood === "uau"} />}
        {mood === "orgulhoso" ? <ArcEye x={R} y={cy} s={s} /> : <Eye x={R} y={cy} s={s} big={mood === "uau"} />}
      </g>
      <ellipse cx={L - 3 * s} cy={cy + 8 * s} rx={4 * s} ry={2.6 * s} fill={bochecha} opacity={0.35} />
      <ellipse cx={R + 3 * s} cy={cy + 8 * s} rx={4 * s} ry={2.6 * s} fill={bochecha} opacity={0.35} />
      {mood === "uau" ? (
        <ellipse cx={cx} cy={my + 3 * s} rx={3.2 * s} ry={4.2 * s} fill={INK} />
      ) : mood === "orgulhoso" ? (
        <path d={`M${cx - 7 * s} ${my - s} Q${cx} ${my + 11 * s} ${cx + 7 * s} ${my - s}Z`} fill={INK} />
      ) : (
        <path
          d={`M${cx - 6 * s} ${my} Q${cx} ${my + 6 * s} ${cx + 6 * s} ${my}`}
          stroke={INK}
          strokeWidth={3 * s}
          fill="none"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function Fatia({ cx, cy, r, cores, animado }: { cx: number; cy: number; r: number; cores: (typeof frutas)[Fruta]; animado?: boolean }) {
  const k = r / 46;
  const raio = 36 * k;
  const gomos = [0, 45, 90, 135].map((a) => {
    const rad = (a * Math.PI) / 180;
    const x = raio * Math.cos(rad);
    const y = raio * Math.sin(rad);
    return `M${cx - x} ${cy - y}L${cx + x} ${cy + y}`;
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={cores.casca} />
      <circle cx={cx} cy={cy} r={40 * k} fill={cores.branco} />
      <circle cx={cx} cy={cy} r={raio} fill={cores.polpa} />
      <path className={animado ? "mascot-spin" : undefined} d={gomos.join("")} stroke={cores.branco} strokeWidth={3 * k} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={22 * k} fill={cores.branco} />
    </g>
  );
}

export function Mascot({
  mood = "feliz",
  fruta = "laranja",
  corpo = true,
  membros = INK,
  animado = false,
  className = "size-24",
}: MascotProps) {
  const cores = frutas[fruta];

  if (!corpo) {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <Fatia cx={50} cy={50} r={48} cores={cores} animado={animado} />
        <Face cx={50} cy={47} s={0.9} mood={mood} bochecha={cores.bochecha} animado={animado} />
      </svg>
    );
  }

  const up = mood === "orgulhoso";
  const wave = mood === "feliz";
  const bracoE = up ? "M18 70 q-8 -6 -10 -18" : "M18 70 q-8 4 -10 14";
  const bracoD = up || wave ? "M102 70 q8 -6 10 -18" : "M102 70 q8 4 10 14";

  return (
    <svg viewBox="0 0 120 124" className={className} aria-hidden="true">
      <g stroke={membros} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d={bracoE} />
        <path d={bracoD} className={animado && wave ? "mascot-wave" : undefined} />
        <path d="M48 104v10M72 104v10" />
      </g>
      <ellipse cx="46" cy="115" rx="6" ry="3" fill={membros} />
      <ellipse cx="74" cy="115" rx="6" ry="3" fill={membros} />
      <g className={animado ? "mascot-bob" : undefined}>
        <Fatia cx={60} cy={62} r={46} cores={cores} animado={animado} />
        <Face cx={60} cy={59} s={0.85} mood={mood} bochecha={cores.bochecha} animado={animado} />
      </g>
    </svg>
  );
}
