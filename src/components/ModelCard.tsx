import { ChevronRightIcon } from "./Icons";
import { WHATSAPP_NUMBER } from "../constants";
import type { ModelFamily } from "../data/models";

function modelWhatsappUrl(modelName: string) {
  const text = `Olá! Tenho interesse no ${modelName}. Podem me informar disponibilidade e preço?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function ModelCard({ model, delayMs = 0 }: { model: ModelFamily; delayMs?: number }) {
  return (
    <article
      className="animate-fade-up group relative rounded-2xl border border-white/[0.07] bg-panel p-6 transition-all duration-200 hover:border-blue/40 hover:-translate-y-[3px]"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="mb-4 flex h-32 items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02]">
        <span className="text-[11px] font-medium tracking-wide text-paper/25">
          (foto do celular)
        </span>
      </div>

      <div className="flex items-start justify-between gap-2 mb-4">
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.08em] ${
            model.badge === "NOVO" ? "bg-gold-soft text-gold" : "bg-blue-soft text-blue"
          }`}
        >
          {model.badge}
        </span>
        <span className="text-[11px] font-medium text-paper/35">{model.year}</span>
      </div>

      <h3 className="text-[17px] font-bold text-paper">{model.name}</h3>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {model.capacities.map((cap) => (
          <span
            key={cap}
            className="rounded-full bg-blue-soft px-2.5 py-1 text-[11px] font-medium text-blue/90"
          >
            {cap}
          </span>
        ))}
      </div>

      <a
        href={modelWhatsappUrl(model.name)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar disponibilidade do ${model.name} no WhatsApp`}
        className="mt-5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-blue hover:gap-1.5 transition-all"
      >
        Consultar disponibilidade
        <ChevronRightIcon className="w-3.5 h-3.5" />
      </a>
    </article>
  );
}
