import { ArrowUpRight, Check } from "lucide-react";
import { WA_DEFAULT } from "../data/site";
import { ToothIcon } from "./icons";
import Reveal from "./Reveal";

const POINTS = [
  "Atendimento humanizado",
  "Cuidado individualizado",
  "Saúde e estética bucal",
  "Atenção em todas as etapas do tratamento",
];

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <ToothIcon className="absolute -left-12 top-16 h-52 w-52 -rotate-12 text-primary/[0.05]" />
      <div className="container-site relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Colagem de fotos */}
        <Reveal className="relative mx-auto w-full max-w-[32rem]">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -left-5 -top-5 h-full w-full rounded-[2.5rem] border-2 border-dashed border-lavender"
            />
            <img
              src="/images/about-atendimento.jpg"
              alt="Dentista explicando um exame radiográfico para uma jovem paciente no consultório"
              className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift"
              loading="lazy"
            />
            <img
              src="/images/cadeira-azul.jpg"
              alt="Cadeira odontológica azul em consultório moderno e iluminado"
              className="absolute -bottom-10 -right-2 hidden w-48 rotate-2 rounded-[1.75rem] border-[6px] border-white object-cover shadow-lift sm:block lg:-right-8 lg:w-56"
              loading="lazy"
            />
            <div className="absolute -bottom-6 left-5 flex items-center gap-3 rounded-2xl bg-primary px-5 py-4 text-white shadow-soft sm:left-8">
              <ToothIcon className="h-8 w-8 shrink-0" />
              <span className="leading-tight">
                <span className="block text-sm font-extrabold">Prevenção, conforto</span>
                <span className="block text-xs font-semibold text-lavender">
                  e acompanhamento contínuo
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div>
          <Reveal>
            <p className="eyebrow">Sobre a profissional</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-balance mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.75rem]">
              Cuidar do seu sorriso é nossa <span className="text-primary">prioridade</span>.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              O consultório da Dra. Juliana Laia oferece tratamentos completos para a saúde e
              estética do sorriso. Com atendimento para adultos e crianças, o trabalho é pautado
              na prevenção, conforto e acompanhamento personalizado.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Cada paciente é recebido com atenção e escuta, para que o tratamento seja conduzido
              de forma tranquila, transparente e adequada às suas necessidades.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.95rem] font-bold text-ink/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={400}>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Falar com a Dra. Juliana
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
