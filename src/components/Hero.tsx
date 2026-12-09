import { ArrowDown, ArrowUpRight, Baby, Check } from "lucide-react";
import { WA_DEFAULT } from "../data/site";
import { ToothIcon, WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

const HIGHLIGHTS = ["Atendimento humanizado", "Adultos e crianças", "Cuidado personalizado"];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-surface-alt">
      {/* Fundo decorativo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-lavender/60 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-[24rem] w-[24rem] rounded-full bg-sky-soft/25 blur-3xl" />
        <div className="dot-grid absolute left-[6%] top-24 hidden h-24 w-32 text-primary/25 lg:block" />
        <span className="absolute right-[8%] top-16 hidden text-3xl font-light text-primary/30 lg:block">+</span>
        <span className="absolute bottom-24 left-[45%] hidden text-2xl font-light text-primary/25 lg:block">+</span>
        <ToothIcon className="absolute -bottom-10 right-[38%] hidden h-40 w-40 rotate-12 text-primary/[0.06] lg:block" />
      </div>

      <div className="container-site relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-2 lg:gap-10 lg:pb-28 lg:pt-24">
        {/* Texto */}
        <div className="max-w-xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-lavender bg-white px-4 py-1.5 shadow-card">
              <ToothIcon className="h-4 w-4 text-primary" />
              <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-primary">
                Odontologia com cuidado e excelência
              </span>
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-balance mt-6 text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              Seu <span className="text-primary">sorriso</span> merece cuidado, atenção e confiança.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Cuide da sua saúde bucal com atendimento personalizado, conforto e soluções
              odontológicas para transformar e preservar seu sorriso.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-base font-extrabold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-vivid hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Agendar pelo WhatsApp
              </a>
              <a
                href="#tratamentos"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-7 py-3.5 text-base font-extrabold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Conhecer tratamentos
                <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-sm font-bold text-ink/75">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-lavender text-primary">
                    <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Foto */}
        <Reveal delay={200} className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-b-[3rem] rounded-t-[999px] bg-gradient-to-br from-primary-vivid via-primary to-sky-soft opacity-90 sm:-inset-4"
            />
            <div
              aria-hidden
              className="absolute -right-6 -top-8 h-28 w-28 rounded-full border-[10px] border-lavender/80"
            />
            <img
              src="/images/hero-dentist.jpg"
              alt="Dra. Juliana Laia sorrindo, de jaleco branco, em seu consultório odontológico no Barreiro"
              className="relative aspect-[4/5] w-full rounded-b-[2.6rem] rounded-t-[999px] object-cover object-top shadow-lift"
              loading="eager"
              fetchPriority="high"
            />

            {/* Card flutuante: público */}
            <div className="animate-float-soft absolute -left-3 bottom-10 flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 shadow-lift backdrop-blur sm:-left-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-lavender text-primary">
                <Baby className="h-6 w-6" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-extrabold text-ink">Adultos e crianças</span>
                <span className="block text-xs font-semibold text-muted">Cuidado para toda a família</span>
              </span>
            </div>

            {/* Card flutuante: agendamento */}
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute -right-2 top-10 flex items-center gap-2.5 rounded-full bg-navy/95 py-2.5 pl-3 pr-4 text-white shadow-lift backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 sm:-right-5"
              aria-label="Agendar consulta pelo WhatsApp"
            >
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-whatsapp">
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </span>
              <span className="text-sm font-extrabold">Agendar consulta</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
