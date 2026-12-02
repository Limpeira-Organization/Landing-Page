const faqs = [
  {
    q: "O que é o LimPeira?",
    a: "Um aplicativo gratuito de zeladoria urbana. Moradores de Limeira registram problemas como mato alto em calçadas, praças e terrenos públicos, com foto e localização, e a prefeitura usa esses dados para organizar as equipes de manutenção.",
  },
  {
    q: "Qual é a missão do LimPeira?",
    a: "Aproximar quem vive a cidade de quem cuida dela, sem burocracia. Quanto mais fácil for avisar, mais rápido o problema chega a quem pode resolver.",
  },
  {
    q: "Preciso criar conta com e-mail e senha?",
    a: "Não. Você entra com um nome ou com um apelido gerado pelo app, como “Relâmpago Gelado”. Se quiser, pode vincular um telefone depois para receber avisos em outro aparelho.",
  },
  {
    q: "Como baixo o aplicativo?",
    a: "O LimPeira estará disponível gratuitamente na Google Play e na App Store. Os links aparecem nesta página assim que o app for lançado.",
  },
  {
    q: "Minha localização fica exposta?",
    a: "Não. O GPS é usado só no momento do relato, para marcar o local do problema, e o app não acompanha você. Publicamente aparecem apenas o ponto do relato e o seu apelido.",
  },
  {
    q: "E se alguém já tiver relatado o mesmo problema?",
    a: "Antes de enviar, o app mostra os relatos próximos. É só tocar em “Também vi isso”: seu apoio aumenta a prioridade do relato sem criar duplicatas.",
  },
  {
    q: "Quanto custa?",
    a: "Para o cidadão, é e sempre será gratuito.",
  },
  {
    q: "Sou da prefeitura. Como funciona o painel do gestor?",
    a: "O painel reúne todos os relatos num mapa, com uma fila priorizada por urgência e confirmações, mapa de calor por bairro, agrupamento de relatos próximos em ordens de serviço e relatórios. Fale com a gente para conhecer.",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-20 bg-white px-6 pb-32 pt-8">
      <div className="mx-auto max-w-[560px]">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight">Perguntas frequentes</h2>
        <div className="mt-10">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-ink/25 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4">
                <span>{f.q}</span>
                <span className="text-lg leading-none transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
