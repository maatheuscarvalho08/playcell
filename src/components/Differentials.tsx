import { CheckIcon } from "./Icons";

const ITEMS = [
  "Produtos originais",
  "Garantia real",
  "Atendimento especializado",
  "Parcelamento facilitado",
  "Modelos sempre atualizados",
  "Suporte pós-venda",
];

export default function Differentials() {
  return (
    <section className="relative bg-ink-soft border-b border-white/[0.06] py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y divide-white/[0.06] lg:divide-y-0">
          {ITEMS.map((item, i) => (
            <li
              key={item}
              className={`flex items-center gap-3 py-4 lg:py-0 lg:px-6 ${
                i % 3 !== 0 ? "lg:border-l lg:border-white/[0.06]" : ""
              }`}
            >
              <CheckIcon className="w-4 h-4 shrink-0 text-blue" />
              <span className="text-[14px] font-medium text-paper">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
