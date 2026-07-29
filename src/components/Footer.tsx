import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link to="/">
          <Logo showTagline={false} />
        </Link>
        <ul className="flex items-center gap-6">
          <li>
            <a href="/#inicio" className="text-[13px] font-medium text-paper/60 hover:text-paper transition-colors">
              Início
            </a>
          </li>
          <li>
            <Link to="/modelos" className="text-[13px] font-medium text-paper/60 hover:text-paper transition-colors">
              Modelos
            </Link>
          </li>
          <li>
            <Link to="/garantia" className="text-[13px] font-medium text-paper/60 hover:text-paper transition-colors">
              Garantia
            </Link>
          </li>
          <li>
            <a href="/#contato" className="text-[13px] font-medium text-paper/60 hover:text-paper transition-colors">
              Contato
            </a>
          </li>
        </ul>
      </div>
      <p className="mt-8 text-center text-[11px] text-paper/35">
        © 2026 Play Cell — Sua Loja de iPhone. São Gonçalo, RJ. Todos os
        direitos reservados.
      </p>
    </footer>
  );
}
