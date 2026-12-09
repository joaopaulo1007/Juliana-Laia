import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check, ChevronDown, MapPin, Phone } from "lucide-react";
import { ADDRESS, PHONE_DISPLAY, TREATMENTS, WA_DEFAULT, waLink } from "../data/site";
import { WhatsAppIcon } from "./icons";
import Reveal from "./Reveal";

type FormState = { name: string; phone: string; treatment: string; message: string };
type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = { name: "", phone: "", treatment: "", message: "" };

/** Aplica máscara brasileira de telefone: (00) 00000-0000 */
function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const inputClasses = (error?: string) =>
  `w-full rounded-2xl border bg-surface-alt/60 px-4.5 py-3.5 text-base font-semibold text-ink placeholder:font-medium placeholder:text-faint transition-all duration-300 focus:bg-white focus:outline-none focus:ring-4 ${
    error
      ? "border-red-400 focus:border-red-400 focus:ring-red-100"
      : "border-line hover:border-lavender focus:border-primary focus:ring-primary/10"
  }`;

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const next = name === "phone" ? maskPhone(value) : value;
    setForm((prev) => ({ ...prev, [name]: next }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSent(false);
  };

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    const digits = form.phone.replace(/\D/g, "");
    if (form.name.trim().length < 3) errs.name = "Por favor, informe seu nome completo.";
    if (digits.length !== 10 && digits.length !== 11)
      errs.phone = "Informe um telefone válido com DDD, por exemplo (31) 99999-9999.";
    if (!form.treatment) errs.treatment = "Selecione o tratamento de interesse.";
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const lines = [
      "Olá, Dra. Juliana! Gostaria de agendar uma avaliação.",
      "",
      `Nome: ${form.name.trim()}`,
      `Telefone: ${form.phone}`,
      `Tratamento de interesse: ${form.treatment}`,
    ];
    if (form.message.trim()) lines.push("", `Mensagem: ${form.message.trim()}`);

    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contato" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-44 top-10 h-[26rem] w-[26rem] rounded-full bg-lavender/45 blur-3xl"
      />
      <div className="container-site relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Informações */}
        <div>
          <Reveal>
            <p className="eyebrow">Fale conosco</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-balance mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[2.75rem]">
              Vamos conversar sobre seu <span className="text-primary">sorriso</span>?
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Preencha o formulário ou fale diretamente pelo WhatsApp. Retornaremos com atenção
              para ajudar você a agendar sua avaliação.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 space-y-4">
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-[1.5rem] border border-line/70 bg-surface-alt p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender hover:bg-white hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-whatsapp text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-sm font-bold uppercase tracking-wider text-muted">
                    WhatsApp
                  </span>
                  <span className="block text-xl font-extrabold text-ink">{PHONE_DISPLAY}</span>
                </span>
              </a>

              <a
                href="tel:+5531972418790"
                className="group flex items-center gap-4 rounded-[1.5rem] border border-line/70 bg-surface-alt p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender hover:bg-white hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-primary text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
                  <Phone className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-bold uppercase tracking-wider text-muted">
                    Telefone
                  </span>
                  <span className="block text-xl font-extrabold text-ink">{PHONE_DISPLAY}</span>
                </span>
              </a>

              <a
                href="#localizacao"
                className="group flex items-center gap-4 rounded-[1.5rem] border border-line/70 bg-surface-alt p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender hover:bg-white hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-lavender text-primary transition-transform duration-300 group-hover:scale-105">
                  <MapPin className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-bold uppercase tracking-wider text-muted">
                    Consultório
                  </span>
                  <span className="block font-extrabold leading-snug text-ink">
                    {ADDRESS.street} · {ADDRESS.district}
                  </span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Formulário */}
        <Reveal delay={200}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[2rem] border border-line/70 bg-white p-6 shadow-lift sm:p-9"
            aria-label="Formulário de contato para agendamento pelo WhatsApp"
          >
            <h3 className="text-xl font-extrabold tracking-tight text-ink">
              Solicite seu contato
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-muted">
              Ao enviar, abriremos o WhatsApp com sua mensagem pronta para enviar.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label htmlFor="campo-nome" className="mb-2 block text-sm font-extrabold text-ink">
                  Nome completo
                </label>
                <input
                  id="campo-nome"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "erro-nome" : undefined}
                  className={inputClasses(errors.name)}
                />
                {errors.name && (
                  <p id="erro-nome" role="alert" className="mt-2 text-sm font-bold text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="campo-telefone" className="mb-2 block text-sm font-extrabold text-ink">
                  Telefone (WhatsApp)
                </label>
                <input
                  id="campo-telefone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(31) 99999-9999"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "erro-telefone" : undefined}
                  className={inputClasses(errors.phone)}
                />
                {errors.phone && (
                  <p id="erro-telefone" role="alert" className="mt-2 text-sm font-bold text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="campo-tratamento" className="mb-2 block text-sm font-extrabold text-ink">
                  Tratamento de interesse
                </label>
                <div className="relative">
                  <select
                    id="campo-tratamento"
                    name="treatment"
                    value={form.treatment}
                    onChange={handleChange}
                    aria-invalid={!!errors.treatment}
                    aria-describedby={errors.treatment ? "erro-tratamento" : undefined}
                    className={`${inputClasses(errors.treatment)} appearance-none pr-12 ${
                      form.treatment ? "" : "text-muted"
                    }`}
                  >
                    <option value="" disabled>
                      Selecione um tratamento
                    </option>
                    <option value="Avaliação geral">Avaliação geral</option>
                    {TREATMENTS.map((t) => (
                      <option key={t.title} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                    <option value="Outro">Outro</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint"
                    aria-hidden
                  />
                </div>
                {errors.treatment && (
                  <p id="erro-tratamento" role="alert" className="mt-2 text-sm font-bold text-red-500">
                    {errors.treatment}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="campo-mensagem" className="mb-2 block text-sm font-extrabold text-ink">
                  Mensagem <span className="font-semibold text-muted">(opcional)</span>
                </label>
                <textarea
                  id="campo-mensagem"
                  name="message"
                  rows={4}
                  placeholder="Conte um pouco sobre o que você procura..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClasses()} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-4 text-base font-extrabold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enviar pelo WhatsApp
            </button>

            {sent && (
              <p
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-2xl bg-green-50 px-4 py-3 text-sm font-bold text-green-800"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden />
                Abrimos o WhatsApp com sua mensagem pronta. É só tocar em enviar por lá!
              </p>
            )}

            <p className="mt-4 text-center text-xs font-semibold leading-relaxed text-muted">
              Seus dados são usados apenas para montar a mensagem no WhatsApp. Nenhuma
              informação é armazenada neste site.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
