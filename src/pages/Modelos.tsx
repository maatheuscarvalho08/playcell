import { useMemo, useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ModelCard from "../components/ModelCard";
import { WhatsAppIcon } from "../components/Icons";
import { MODELS } from "../data/models";
import { WHATSAPP_URL } from "../constants";

const LINE_ORDER = ["XS/XR", "11", "SE", "12", "13", "14", "15", "16", "17"];
const LINES = ["Todos", ...LINE_ORDER.filter((l) => MODELS.some((m) => m.line === l))];

export default function Modelos() {
  const [line, setLine] = useState("Todos");

  const filtered = useMemo(
    () => (line === "Todos" ? MODELS : MODELS.filter((m) => m.line === line)),
    [line]
  );

  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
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
              Catálogo
            </p>
            <h1 className="text-[1.9rem] sm:text-[2.8rem] font-bold tracking-[-0.03em] text-paper max-w-2xl">
              Os melhores iPhones, você encontra aqui
            </h1>
            <p className="mt-4 max-w-xl text-[14px] leading-[1.65] text-paper/50">
              Seminovos e novos, revisados, com garantia e procedência. Todos
              os modelos disponíveis em São Gonçalo.
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-20 border-b border-white/[0.06]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            {/* Filtro por modelo */}
            <div className="mb-8 flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
              {LINES.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLine(l)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold whitespace-nowrap transition-colors ${
                    line === l
                      ? "bg-blue text-white"
                      : "bg-white/5 text-paper/60 hover:bg-white/10 hover:text-paper"
                  }`}
                >
                  {l === "Todos" ? "Todos" : `iPhone ${l}`}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((model, i) => (
                <ModelCard key={model.name} model={model} delayMs={(i % 8) * 60} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
            <h2 className="text-[1.5rem] sm:text-[2rem] font-bold tracking-[-0.03em] text-paper">
              Não encontrou o modelo que procura?
            </h2>
            <p className="mt-3 text-[15px] text-paper/50">
              Fale com nossa equipe — temos mais opções disponíveis.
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
