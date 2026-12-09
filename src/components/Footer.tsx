import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Phone, X } from "lucide-react";
import { ADDRESS, NAV_LINKS, PHONE_DISPLAY, TREATMENTS, WA_DEFAULT } from "../data/site";
import { ToothIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    if (!privacyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrivacyOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [privacyOpen]);

  return (
    <footer className="bg-navy text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr] lg:gap-10">
        {/* Marca */}
        <div>
          <a href="#inicio" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-primary-vivid to-primary text-white">
              <ToothIcon className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block text-[1.05rem] font-extrabold tracking-tight">
                Dra. Juliana <span className="text-sky-soft">Laia</span>
              </span>
              <span className="block text-[0.62rem] font-bold uppercase tracking-[0.24em] text-sky-soft">
                Cirurgiã-dentista
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-sm leading-relaxed text-white/70">
            Consultório odontológico no Barreiro, em Belo Horizonte. Tratamentos para adultos e
            crianças com atendimento humanizado, prevenção e cuidado personalizado.
          </p>
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-6 py-3 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Agendar pelo WhatsApp
          </a>
        </div>

        {/* Navegação */}
        <nav aria-label="Links do rodapé">
          <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-sky-soft">
            Navegação
          </h3>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1.5 font-semibold text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Tratamentos */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-sky-soft">
            Tratamentos
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {TREATMENTS.map((t) => (
              <li key={t.title}>
                <a
                  href="#tratamentos"
                  className="font-semibold text-white/75 transition-colors hover:text-white"
                >
                  {t.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.2em] text-sky-soft">
            Contato
          </h3>
          <address className="mt-5 space-y-4 not-italic">
            <p className="flex items-start gap-3 leading-relaxed text-white/75">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-sky-soft" aria-hidden />
              <span>
                {ADDRESS.street}
                <br />
                {ADDRESS.building}
                <br />
                {ADDRESS.district}
                <br />
                {ADDRESS.cep}
              </span>
            </p>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-semibold text-white/75 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp" />
              WhatsApp: {PHONE_DISPLAY}
            </a>
            <a
              href="tel:+5531972418790"
              className="flex items-center gap-3 font-semibold text-white/75 transition-colors hover:text-white"
            >
              <Phone className="h-5 w-5 shrink-0 text-sky-soft" aria-hidden />
              {PHONE_DISPLAY}
            </a>
          </address>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-6 text-sm font-semibold text-white/60">
          <p>© {year} Dra. Juliana Laia. Todos os direitos reservados.</p>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-soft"
          >
            Política de privacidade
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* Modal: Política de privacidade */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-privacidade"
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] bg-white p-7 text-ink shadow-lift sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="titulo-privacidade" className="text-xl font-extrabold tracking-tight">
                Política de privacidade
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Fechar política de privacidade"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-[0.95rem] leading-relaxed text-muted">
              <p>
                Este site tem caráter institucional e não coleta, armazena ou transmite seus
                dados para servidores próprios.
              </p>
              <p>
                O formulário de contato apenas organiza as informações que você digita e abre o
                WhatsApp com a mensagem pronta. O envio acontece diretamente no aplicativo ou
                serviço do WhatsApp, conforme as políticas da plataforma.
              </p>
              <p>
                O mapa incorporado carrega recursos do Google Maps, que podem tratar dados de
                conexão conforme a política do Google. Nenhuma informação pessoal inserida no
                formulário é compartilhada a partir deste site para fins de marketing.
              </p>
              <p>
                Para solicitar informações ou a exclusão de qualquer dado eventualmente
                compartilhado em conversas, fale conosco pelo WhatsApp{" "}
                <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline underline-offset-2">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
