import { Link } from "react-router-dom";
import { WhatsAppIcon } from "./Icons";
import { IPhone3D } from "./IPhone3D";
import CircuitBackdrop from "./CircuitBackdrop";
import { WHATSAPP_URL } from "../constants";

const SPECS = ["Produtos Originais", "Garantia Real", "Atendimento Especializado"];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/[0.06] lg:min-h-screen flex flex-col"
    >
      <CircuitBackdrop />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-8 sm:pt-14 lg:pt-20 pb-10 flex-1 flex flex-col">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-6 lg:gap-6 items-center flex-1">
          {/* Coluna esquerda — modelo 3D */}
          <div className="order-1 h-[300px] sm:h-[420px] lg:h-full">
            <IPhone3D />
          </div>

          {/* Coluna direita — texto */}
          <div className="animate-fade-up order-2 text-center lg:text-left">
            <p className="text-[10px] font-semibold text-blue tracking-[0.14em] uppercase mb-4">
              Sua loja de iPhone em São Gonçalo
            </p>
            <h1 className="text-[2rem] sm:text-[2.6rem] lg:text-[3.25rem] leading-[1.08] font-bold tracking-[-0.03em] text-paper">
              O iPhone que você procura,
              <br />
              com a confiança
              <br />
              que você merece.
            </h1>
            <p className="mt-5 max-w-[420px] mx-auto lg:mx-0 text-[14px] leading-[1.65] text-paper/50">
              Na Play Cell você encontra iPhones seminovos e novos, revisados,
              com garantia, procedência e atendimento especializado para
              comprar sem preocupações.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com a Play Cell no WhatsApp"
                className="inline-flex items-center gap-2.5 rounded-full bg-blue px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-blue/90 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Falar no WhatsApp
              </a>
              <Link
                to="/modelos"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[14px] font-semibold text-paper/90 hover:border-white/30 hover:bg-white/[0.03] transition-colors"
              >
                Ver modelos
              </Link>
            </div>
          </div>
        </div>

        {/* Mini specs bar */}
        <div className="mt-8 sm:mt-10 lg:mt-14 flex flex-wrap items-center justify-center lg:justify-end gap-x-5 gap-y-2 border-t border-white/[0.07] pt-6">
          {SPECS.map((spec, i) => (
            <span key={spec} className="flex items-center gap-5 text-[10.5px] sm:text-[11px] font-medium text-paper/45">
              {i > 0 && <span className="hidden sm:block w-px h-3 bg-white/10" aria-hidden="true" />}
              {spec}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
