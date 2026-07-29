import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { WHATSAPP_URL } from "../constants";

const LINKS = [
  { to: "/#inicio", label: "Início", type: "anchor" as const },
  { to: "/modelos", label: "Modelos", type: "route" as const },
  { to: "/garantia", label: "Garantia", type: "route" as const },
  { to: "/#contato", label: "Contato", type: "anchor" as const },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink/80 backdrop-blur-2xl">
      <nav className="mx-auto max-w-7xl px-5 sm:px-10 h-20 lg:h-24 flex items-center justify-between">
        <Link to="/" aria-label="Play Cell — início" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <ul className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {LINKS.map((link) =>
            link.type === "route" ? (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-[13px] font-light tracking-wide transition-colors ${
                      isActive ? "text-paper" : "text-paper/60 hover:text-paper"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ) : (
              <li key={link.to}>
                <a
                  href={link.to}
                  className="text-[13px] font-light tracking-wide text-paper/60 hover:text-paper transition-colors"
                >
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a Play Cell no WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-4 sm:px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-blue/90 transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Falar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-paper"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/[0.07] bg-ink/95 backdrop-blur-2xl">
          <ul className="px-5 py-4 flex flex-col gap-1">
            {LINKS.map((link) =>
              link.type === "route" ? (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-[15px] font-medium transition-colors ${
                        isActive ? "text-blue" : "text-paper/80 hover:text-paper"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ) : (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-[15px] font-medium text-paper/80 hover:text-paper transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
