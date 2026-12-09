import { MapPin, Navigation } from "lucide-react";
import { ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, PHONE_DISPLAY, WA_DEFAULT } from "../data/site";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

export default function Location() {
  return (
    <section id="localizacao" className="relative overflow-hidden bg-surface-alt py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-lavender/50 blur-3xl"
      />
      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">Onde estamos</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="text-balance mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.75rem]">
                Estamos no <span className="text-primary">Barreiro</span>, em Belo Horizonte.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Consultório odontológico no Barreiro, em endereço de fácil acesso para você
                cuidar do seu sorriso com tranquilidade.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <address className="mt-8 rounded-[1.75rem] border border-line/70 bg-white p-6 not-italic shadow-card">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lavender text-primary">
                    <MapPin className="h-6 w-6" aria-hidden />
                  </span>
                  <div className="leading-relaxed">
                    <p className="font-extrabold text-ink">{ADDRESS.street}</p>
                    <p className="text-muted">{ADDRESS.building}</p>
                    <p className="text-muted">{ADDRESS.district}</p>
                    <p className="text-muted">{ADDRESS.cep}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-vivid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Navigation className="h-4 w-4" aria-hidden />
                    Como chegar
                  </a>
                  <a
                    href={WA_DEFAULT}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-extrabold text-ink transition-all duration-300 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </address>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] border border-line/70 shadow-card lg:min-h-full">
              <iframe
                title="Mapa — Consultório da Dra. Juliana Laia, Rua José Brandão, 315, Barreiro, Belo Horizonte/MG"
                src={MAPS_EMBED_URL}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
