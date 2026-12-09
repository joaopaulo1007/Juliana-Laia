import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TREATMENTS, WA_DEFAULT, waLink } from "../data/site";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="tratamentos" className="relative overflow-hidden bg-surface-alt py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[26rem] w-[26rem] rounded-full bg-lavender/50 blur-3xl"
      />
      <div className="container-site relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Nossos tratamentos</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-balance mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.75rem]">
                Soluções completas para cuidar do seu <span className="text-primary">sorriso</span>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-base leading-relaxed text-muted">
              Do preventivo ao estético, tratamentos odontológicos para adultos e crianças no
              Barreiro, em Belo Horizonte.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((treatment, i) => {
            const Icon = treatment.icon;
            return (
              <Reveal key={treatment.title} delay={(i % 3) * 110}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line/70 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative overflow-hidden">
                    <img
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span className="absolute -bottom-0 left-1/2 grid h-14 w-14 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border-4 border-white bg-primary text-white shadow-soft transition-transform duration-500 group-hover:scale-110">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-6 pb-6 pt-11 text-center">
                    <h3 className="text-lg font-extrabold tracking-tight text-ink">
                      {treatment.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-muted">
                      {treatment.description}
                    </p>
                    <a
                      href={waLink(
                        `Olá, Dra. Juliana! Gostaria de mais informações sobre ${treatment.title.toLowerCase()}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-extrabold text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      aria-label={`Consultar pelo WhatsApp sobre ${treatment.title}`}
                    >
                      Consultar pelo WhatsApp
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Card de conversão para fechar a grade */}
          <Reveal delay={220}>
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-primary-vivid via-primary to-primary-dark px-8 py-12 text-center text-white shadow-soft">
              <div aria-hidden className="dot-grid absolute right-5 top-5 h-20 w-24 text-white/25" />
              <div
                aria-hidden
                className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-white/10 blur-xl"
              />
              <h3 className="text-balance relative text-2xl font-extrabold leading-snug tracking-tight">
                Não sabe qual tratamento você precisa?
              </h3>
              <p className="relative mt-3 text-base leading-relaxed text-lavender">
                Fale conosco e agende uma avaliação para receber a orientação adequada para o seu caso.
              </p>
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Tirar dúvida pelo WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
