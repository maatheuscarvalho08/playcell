import { ShieldIcon, StarIcon, HeadsetIcon, CheckCircleIcon } from "./Icons";

const PILLARS = [
  {
    icon: ShieldIcon,
    title: "Confiança",
    description:
      "Cada aparelho passa por uma avaliação rigorosa para garantir qualidade e desempenho.",
  },
  {
    icon: StarIcon,
    title: "Qualidade",
    description:
      "Trabalhamos apenas com aparelhos de procedência, oferecendo a melhor experiência para nossos clientes.",
  },
  {
    icon: HeadsetIcon,
    title: "Atendimento",
    description:
      "Nossa equipe ajuda você a escolher o modelo ideal, sempre com transparência e suporte.",
  },
  {
    icon: CheckCircleIcon,
    title: "Garantia",
    description: "Mais tranquilidade para sua compra com garantia e pós-venda.",
  },
];

export default function Pillars() {
  return (
    <section id="garantia" className="relative py-14 sm:py-20 lg:py-28 border-b border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-[10px] font-semibold text-blue tracking-[0.14em] uppercase mb-3">
            Por que a Play Cell
          </p>
          <h2 className="text-[1.9rem] sm:text-[2.4rem] font-bold tracking-[-0.03em] text-paper">
            Compre com segurança. Receba com confiança.
          </h2>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-panel p-6"
            >
              <pillar.icon className="w-7 h-7 shrink-0 text-gold" />
              <div>
                <h3 className="text-[16px] font-semibold text-paper">{pillar.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-paper/45">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
