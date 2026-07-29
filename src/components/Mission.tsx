const VALUES = [
  "Transparência",
  "Honestidade",
  "Compromisso",
  "Inovação",
  "Qualidade",
  "Agilidade",
];

export default function Mission() {
  return (
    <section className="relative py-14 sm:py-20 lg:py-28 border-b border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="text-[10px] font-semibold text-blue tracking-[0.14em] uppercase mb-3">
            Nossa missão
          </p>
          <h2 className="text-[1.9rem] sm:text-[2.3rem] font-bold tracking-[-0.03em] text-paper">
            Tecnologia que conecta. Confiança que permanece.
          </h2>
          <p className="mt-5 max-w-[60ch] text-[14px] leading-[1.7] text-paper/50">
            Na Play Cell, acreditamos que comprar um iPhone deve ser uma
            experiência segura e sem complicações. Por isso, oferecemos
            aparelhos selecionados, garantia de verdade e atendimento
            personalizado para que você faça a melhor escolha. Aqui, você
            encontra os principais modelos de iPhone, com procedência
            garantida, condições facilitadas e suporte em todas as etapas da
            compra. Mais do que vender celulares, nosso compromisso é
            entregar confiança.
          </p>
          <p className="mt-5 max-w-[60ch] text-[14px] leading-[1.7] text-paper/40 italic">
            Ser referência em São Gonçalo quando o assunto for compra de
            iPhones, reconhecida pela confiança, qualidade e excelência no
            atendimento.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-1.5">
          {VALUES.map((value, i) => (
            <span
              key={value}
              className="text-[1.6rem] sm:text-[2rem] font-bold tracking-[0.02em] text-paper"
              style={{ opacity: 0.9 - i * 0.13 }}
            >
              {value}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
