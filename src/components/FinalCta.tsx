import { WhatsAppIcon } from "./Icons";
import { WHATSAPP_URL } from "../constants";

export default function FinalCta() {
  return (
    <section
      id="contato"
      className="relative border-t border-gold/30 py-14 sm:py-20 lg:py-28"
      style={{ background: "linear-gradient(180deg, var(--color-ink), var(--color-ink-soft))" }}
    >
      <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
        <h2 className="text-[1.9rem] sm:text-[2.2rem] font-bold tracking-[-0.03em] text-paper">
          Encontre o iPhone ideal para você.
        </h2>
        <p className="mt-4 text-[16px] text-paper/50">
          Fale com nossa equipe agora mesmo e descubra as melhores ofertas
          disponíveis.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Play Cell no WhatsApp agora"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue px-8 py-4 text-[15px] font-semibold text-white hover:bg-blue/90 transition-colors"
        >
          <WhatsAppIcon className="w-4.5 h-4.5" />
          Falar no WhatsApp agora
        </a>

        <p className="mt-5 text-[11px] font-semibold text-gold tracking-[0.12em] uppercase">
          Atendimento em São Gonçalo · RJ
        </p>
      </div>
    </section>
  );
}
