function Eyes({ variant }: { variant: number }) {
  // olhos olhando para lados diferentes; o terceiro está "sorrindo"
  if (variant === 2) {
    return (
      <svg viewBox="0 0 44 20" className="h-6 w-12" aria-hidden="true">
        <path d="M4 6q7 10 14 0M26 6q7 10 14 0" stroke="#141414" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  const dx = variant === 0 ? 3 : -3;
  const dy = variant === 1 ? 3 : 0;
  return (
    <svg viewBox="0 0 44 24" className="h-7 w-12" aria-hidden="true">
      <circle cx="11" cy="12" r="10" fill="#fff" />
      <circle cx="33" cy="12" r="10" fill="#fff" />
      <circle cx={11 + dx} cy={12 + dy} r="5.5" fill="#141414" />
      <circle cx={33 + dx} cy={12 + dy} r="5.5" fill="#141414" />
    </svg>
  );
}

export function Marquee() {
  const items = Array.from({ length: 10 });
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={key === "b"}>
      {items.map((_, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className="whitespace-nowrap text-2xl font-medium">cuide da sua rua</span>
          <Eyes variant={i % 4 === 3 ? 2 : i % 3} />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden bg-leaf-light py-4 text-white" role="presentation">
      <div className="marquee-track flex w-max">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
