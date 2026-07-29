import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { WhatsAppIcon, ShieldIcon, StarIcon } from "../components/Icons";
import { WHATSAPP_URL } from "../constants";

const GARANTIAS = [
  {
    title: "[ Título da garantia 1 ]",
    description: "Aqui você adiciona as garantias que oferece — prazo, cobertura e o que está incluso.",
  },
  {
    title: "[ Título da garantia 2 ]",
    description: "Aqui você adiciona as garantias que oferece — prazo, cobertura e o que está incluso.",
  },
  {
    title: "[ Título da garantia 3 ]",
    description: "Aqui você adiciona as garantias que oferece — prazo, cobertura e o que está incluso.",
  },
  {
    title: "[ Título da garantia 4 ]",
    description: "Aqui você adiciona as garantias que oferece — prazo, cobertura e o que está incluso.",
  },
];

const AVALIACOES = [
  {
    name: "[ Nome do cliente ]",
    text: "Aqui você adiciona uma avaliação real de um cliente sobre a compra e a garantia.",
    rating: 5,
  },
  {
    name: "[ Nome do cliente ]",
    text: "Aqui você adiciona uma avaliação real de um cliente sobre a compra e a garantia.",
    rating: 5,
  },
  {
    name: "[ Nome do cliente ]",
    text: "Aqui você adiciona uma avaliação real de um cliente sobre a compra e a garantia.",
    rating: 5,
  },
];

const FAQ = [
  {
    question: "Vocês dão garantia mesmo?",
    answer: "Aqui você adiciona a resposta real sobre o prazo e a cobertura da garantia oferecida.",
  },
  {
    question: "O que a garantia cobre?",
    answer: "Aqui você adiciona o que está coberto — bateria, tela, componentes internos, etc.",
  },
  {
    question: "E se o aparelho apresentar defeito depois da compra?",
    answer: "Aqui você adiciona o processo de troca, reparo ou reembolso em caso de defeito.",
  },
  {
    question: "A garantia vale para todos os modelos?",
    answer: "Aqui você adiciona se a garantia é igual para seminovos e novos, ou se varia por modelo.",
  },
];

export default function Garantia() {
  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/[0.06] py-14 sm:py-20 lg:py-28">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-[10px] font-semibold text-blue tracking-[0.14em] uppercase mb-3">
              Garantia
            </p>
            <h1 className="text-[2.2rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] text-paper max-w-2xl">
              Compre com a confiança de quem vai estar ao seu lado depois da venda
            </h1>
            <p className="mt-4 max-w-xl text-[14px] leading-[1.65] text-paper/50">
              Aqui você adiciona um resumo do que representa a garantia Play
              Cell para o cliente.
            </p>
          </div>
        </section>

        {/* Garantias oferecidas */}
        <section id="garantia" className="py-12 sm:py-16 lg:py-20 border-b border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {GARANTIAS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-panel p-6"
                >
                  <ShieldIcon className="w-7 h-7 shrink-0 text-gold" />
                  <div>
                    <h3 className="text-[16px] font-semibold text-paper">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-paper/45">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Avaliações */}
        <section className="py-12 sm:py-16 lg:py-20 border-b border-white/[0.06] bg-ink-soft">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-[10px] font-semibold text-blue tracking-[0.14em] uppercase mb-3">
              Avaliações
            </p>
            <h2 className="text-[1.7rem] sm:text-[2rem] font-bold tracking-[-0.03em] text-paper max-w-xl">
              O que dizem os clientes que já compraram na Play Cell
            </h2>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {AVALIACOES.map((review, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/[0.07] bg-panel p-6"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <StarIcon key={j} className="w-4 h-4 text-gold" filled />
                    ))}
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-paper/60 italic">
                    "{review.text}"
                  </p>
                  <p className="mt-4 text-[12.5px] font-semibold text-paper/80">
                    {review.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 sm:py-16 lg:py-20 border-b border-white/[0.06]">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="text-[10px] font-semibold text-blue tracking-[0.14em] uppercase mb-3">
              Perguntas frequentes
            </p>
            <h2 className="text-[1.7rem] sm:text-[2rem] font-bold tracking-[-0.03em] text-paper mb-10">
              Dúvidas comuns sobre a garantia
            </h2>

            <div className="flex flex-col gap-4">
              {FAQ.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-white/[0.07] bg-panel p-6"
                >
                  <h3 className="text-[15px] font-semibold text-paper">{item.question}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-paper/50">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
            <h2 className="text-[1.7rem] sm:text-[2rem] font-bold tracking-[-0.03em] text-paper">
              Ainda tem dúvidas sobre a garantia?
            </h2>
            <p className="mt-3 text-[15px] text-paper/50">
              Fale com nossa equipe — vamos explicar tudo com transparência.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com a Play Cell no WhatsApp"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-blue px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-blue/90 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Falar no WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
