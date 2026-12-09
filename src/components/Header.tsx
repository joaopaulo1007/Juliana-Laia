import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, PHONE_DISPLAY, WA_DEFAULT } from "../data/site";
import { ToothIcon } from "./icons";

function Logo() {
  return (
    <a href="#inicio" className="group flex items-center gap-3" title="Dra. Juliana Laia — página inicial">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary-vivid to-primary text-white shadow-soft transition-transform duration-300 group-hover:-rotate-6">
        <ToothIcon className="h-6 w-6" />
      </span>
      <span className="leading-tight">
        <span className="block text-[1.05rem] font-extrabold tracking-tight text-ink">
          Dra. Juliana <span className="text-primary">Laia</span>
        </span>
        <span className="block text-[0.62rem] font-bold uppercase tracking-[0.24em] text-muted">
          Cirurgiã-dentista
        </span>
      </span>
    </a>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("inicio");

  // Destaca o link da seção visível
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Trava a rolagem quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Topbar */}
      <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-vivid text-white">
        <div className="container-site flex h-10 items-center justify-between gap-4 text-[0.8rem] font-semibold">
          <a
            href="tel:+5531972418790"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <span className="hidden items-center gap-2 sm:inline-flex">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="truncate">Rua José Brandão, 315 — Barreiro, Belo Horizonte/MG</span>
          </span>
          <a
            href="#localizacao"
            className="hidden items-center gap-1.5 transition-opacity hover:opacity-80 md:inline-flex"
          >
            Como chegar
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <span className="inline-flex items-center gap-2 md:hidden">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Barreiro · BH
          </span>
        </div>
      </div>

      {/* Navegação fixa */}
      <header className="sticky top-0 z-50 border-b border-line/70 bg-white/90 backdrop-blur-xl">
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[0.95rem] font-bold transition-colors duration-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive ? "text-primary" : "text-ink/80"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-extrabold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-vivid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
            >
              Agendar consulta
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div
          id="menu-mobile"
          className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out lg:hidden ${
            menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav aria-label="Navegação móvel" className="border-t border-line bg-white px-5 pb-6 pt-3">
            <ul className="divide-y divide-line/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 text-base font-bold text-ink transition-colors hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-faint" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-base font-extrabold text-white shadow-soft transition-colors hover:bg-primary-vivid"
            >
              Agendar consulta pelo WhatsApp
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
            <p className="mt-4 text-center text-sm font-semibold text-muted">
              {PHONE_DISPLAY} · Barreiro, Belo Horizonte/MG
            </p>
          </nav>
        </div>
      </header>
    </>
  );
}
