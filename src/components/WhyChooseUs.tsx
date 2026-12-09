import { Armchair, HeartHandshake, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type Reason = { icon: LucideIcon; title: string; text: string };

const REASONS: Reason[] = [
  {
    icon: Users,
    title: "Adultos e crianças",
    text: "Atendimento odontológico para todas as idades, com cuidado adequado para cada fase da vida.",
  },
  {
    icon: HeartHandshake,
    title: "Cuidado personalizado",
    text: "Avaliação individualizada e acompanhamento próximo em todas as etapas do tratamento.",
  },
  {
    icon: ShieldCheck,
    title: "Prevenção e saúde",
    text: "Foco na prevenção e na preservação da saúde bucal, muito além da estética do sorriso.",
  },
  {
    icon: Armchair,
    title: "Conforto do paciente",
    text: "Ambiente acolhedor e atendimento tranquilo, pensado para reduzir a ansiedade e o desconforto.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="diferenciais" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow justify-center [&>span]:hidden">Por que escolher?</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-balance mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.75rem]">
              Seu sorriso em <span className="text-primary">boas mãos</span>.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Odontologia humanizada no Barreiro, com atenção genuína às suas necessidades e ao
              seu bem-estar.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={i * 120}>
                <div className="group h-full rounded-[1.75rem] border border-line/70 bg-surface-alt p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-lavender hover:bg-white hover:shadow-lift">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary-vivid to-primary text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-lg font-extrabold tracking-tight text-ink">
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{reason.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
