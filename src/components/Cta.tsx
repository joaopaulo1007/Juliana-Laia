import { ArrowUpRight } from "lucide-react";
import { WA_DEFAULT } from "../data/site";
import { ToothIcon, WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function Cta() {
  return (
    <section aria-label="Agendamento de consulta" className="bg-white pb-20 lg:pb-28">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary-vivid via-primary to-primary-dark shadow-soft">
            {/* Decoração */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="dot-grid absolute left-8 top-8 h-24 w-32 text-white/20" />
              <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-sky-soft/30 blur-3xl" />
              <ToothIcon className="absolute -right-6 bottom-6 h-44 w-44 rotate-12 text-white/[0.08]" />
              <span className="absolute left-[42%] top-10 text-2xl font-light text-white/30">+</span>
            </div>

            <div className="relative grid items-center gap-10 px-7 py-12 sm:px-12 lg:grid-cols-[1.15fr_1fr] lg:px-16 lg:py-16">
              <div>
                <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-lavender">
                  Agende sua avaliação
                </p>
                <h2 className="text-balance mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
                  Está na hora de cuidar do seu sorriso?
                </h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-lavender">
                  Agende sua avaliação e descubra os cuidados odontológicos mais adequados para você.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={WA_DEFAULT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-base font-extrabold text-primary shadow-lift transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Agendar pelo WhatsApp
                  </a>
                  <a
                    href="#localizacao"
                    className="group inline-flex items-center gap-2 text-base font-extrabold text-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Ver endereço
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </a>
                </div>
              </div>

              <div className="relative hidden lg:block">
                <img
                  src="/images/consultorio.jpg"
                  alt="Consultório odontológico moderno e iluminado"
                  className="aspect-[4/3] w-full rounded-[2rem] border-[6px] border-white/25 object-cover shadow-lift"
                  loading="lazy"
                />
                <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-lavender text-primary">
                    <ToothIcon className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-extrabold text-ink">Barreiro</span>
                    <span className="block text-xs font-semibold text-muted">Belo Horizonte · MG</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
