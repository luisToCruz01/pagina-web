"use client";

// Formulario de diagnóstico gratuito: una pregunta por pantalla, tarjetas para tocar, barra de progreso.
// El contacto se pide al final. Envía a /api/diagnostico (Airtable + aviso a Luis por Telegram).

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";
import { getCountries, getCountryCallingCode, isValidPhoneNumber, type CountryCode } from "libphonenumber-js";
import { useLang } from "@/app/components/ui/LangProvider";
import { cn } from "@/app/lib/cn";
import type { Copy, Locale } from "@/app/lib/i18n";
import { GUIDANCE_GOAL, MAX_GOALS, OPTIONS, labelOf, type Answers } from "@/app/lib/diagnostico";

type Step = "industry" | "team" | "goals" | "priority" | "current" | "volume" | "hours" | "urgency" | "comment" | "contact";

type T = {
  eyebrow: string;
  questions: Record<Step, string>;
  goalsHint: string;
  other: string;
  software: string;
  commentPlaceholder: string;
  next: string;
  back: string;
  skip: string;
  submit: string;
  sending: string;
  step: (n: number, total: number) => string;
  name: string;
  company: string;
  whatsapp: string;
  country: string;
  whatsappHint: string;
  consent: string;
  errors: { phone: string; required: string; consent: string; generic: string };
  doneTitle: string;
  doneBody: string;
  doneCta: string;
  doneCtaHint: string;
  waText: (name: string, company: string, priority: string) => string;
};

const COPY: Copy<T> = {
  es: {
    eyebrow: "Diagnóstico gratuito · 2 minutos",
    questions: {
      industry: "¿A qué se dedica tu empresa?",
      team: "¿Cuántas personas trabajan en la empresa?",
      goals: "¿Qué te gustaría que funcionara solo en tu empresa?",
      priority: "De esas, ¿cuál resolverías primero?",
      current: "¿Cómo lo manejan hoy?",
      volume: "¿Cuántos clientes atienden al mes, aproximadamente?",
      hours: "¿Cuántas horas a la semana le dedica el equipo a eso?",
      urgency: "¿Para cuándo te gustaría tenerlo funcionando?",
      comment: "¿Algo más que debamos saber?",
      contact: "¿A qué WhatsApp te enviamos tu diagnóstico?",
    },
    goalsHint: "Elige hasta 3.",
    other: "¿Cuál?",
    software: "¿Cuál sistema usan? (opcional)",
    commentPlaceholder: "Opcional. Cuéntanos lo que quieras.",
    next: "Continuar",
    back: "Atrás",
    skip: "Saltar",
    submit: "Enviar mis respuestas",
    sending: "Enviando",
    step: (n, total) => `${n} de ${total}`,
    name: "Tu nombre",
    company: "Nombre de tu empresa",
    whatsapp: "Número de WhatsApp",
    country: "País",
    whatsappHint: "Uno de nuestros representantes va a analizar tus respuestas y te enviará tu diagnóstico personalmente por WhatsApp.",
    consent: "Acepto que RDMD & Co. me contacte por WhatsApp sobre este diagnóstico.",
    errors: {
      phone: "Revisa el número. No parece válido para el país elegido.",
      required: "Completa tu nombre y el de tu empresa.",
      consent: "Necesitamos tu permiso para escribirte por WhatsApp.",
      generic: "No pudimos enviar tus respuestas. Inténtalo de nuevo en un momento.",
    },
    doneTitle: "Recibimos tus respuestas.",
    doneBody:
      "En menos de 24 horas laborables uno de nuestros representantes te escribirá por WhatsApp con tu diagnóstico.",
    doneCta: "Hablar con un representante",
    doneCtaHint: "Para resolver cualquier duda.",
    waText: (n, c, p) =>
      `Hola, soy ${n} de ${c}. Acabo de completar el diagnóstico en rdmdco.com${p ? ` (mi prioridad es ${p})` : ""} y tengo una pregunta.`,
  },
  en: {
    eyebrow: "Free assessment · 2 minutes",
    questions: {
      industry: "What does your business do?",
      team: "How many people work at the business?",
      goals: "What would you like to run on its own in your business?",
      priority: "Of those, which one would you solve first?",
      current: "How do you handle it today?",
      volume: "About how many clients do you serve per month?",
      hours: "How many hours a week does the team spend on it?",
      urgency: "When would you like to have it running?",
      comment: "Anything else we should know?",
      contact: "Which WhatsApp number should we send your assessment to?",
    },
    goalsHint: "Choose up to 3.",
    other: "Which one?",
    software: "Which system do you use? (optional)",
    commentPlaceholder: "Optional. Tell us anything you like.",
    next: "Continue",
    back: "Back",
    skip: "Skip",
    submit: "Send my answers",
    sending: "Sending",
    step: (n, total) => `${n} of ${total}`,
    name: "Your name",
    company: "Business name",
    whatsapp: "WhatsApp number",
    country: "Country",
    whatsappHint: "One of our representatives will review your answers and send you your assessment personally on WhatsApp.",
    consent: "I agree that RDMD & Co. may contact me on WhatsApp about this assessment.",
    errors: {
      phone: "Please check the number. It does not look valid for the selected country.",
      required: "Please fill in your name and your business name.",
      consent: "We need your permission to message you on WhatsApp.",
      generic: "We could not send your answers. Please try again in a moment.",
    },
    doneTitle: "We received your answers.",
    doneBody: "Within 24 business hours one of our representatives will message you on WhatsApp with your assessment.",
    doneCta: "Talk to a representative",
    doneCtaHint: "For any questions you may have.",
    waText: (n, c, p) =>
      `Hi, I am ${n} from ${c}. I just completed the assessment on rdmdco.com${p ? ` (my priority is ${p})` : ""} and I have a question.`,
  },
  pt: {
    eyebrow: "Diagnóstico gratuito · 2 minutos",
    questions: {
      industry: "Qual é a área da sua empresa?",
      team: "Quantas pessoas trabalham na empresa?",
      goals: "O que você gostaria que funcionasse sozinho na sua empresa?",
      priority: "Dessas, qual você resolveria primeiro?",
      current: "Como vocês fazem isso hoje?",
      volume: "Quantos clientes vocês atendem por mês, aproximadamente?",
      hours: "Quantas horas por semana a equipe dedica a isso?",
      urgency: "Para quando você gostaria de ter isso funcionando?",
      comment: "Algo mais que devemos saber?",
      contact: "Para qual WhatsApp enviamos seu diagnóstico?",
    },
    goalsHint: "Escolha até 3.",
    other: "Qual?",
    software: "Qual sistema vocês usam? (opcional)",
    commentPlaceholder: "Opcional. Conte o que quiser.",
    next: "Continuar",
    back: "Voltar",
    skip: "Pular",
    submit: "Enviar minhas respostas",
    sending: "Enviando",
    step: (n, total) => `${n} de ${total}`,
    name: "Seu nome",
    company: "Nome da sua empresa",
    whatsapp: "Número de WhatsApp",
    country: "País",
    whatsappHint: "Um dos nossos representantes vai analisar suas respostas e enviar seu diagnóstico pessoalmente pelo WhatsApp.",
    consent: "Aceito que a RDMD & Co. entre em contato comigo pelo WhatsApp sobre este diagnóstico.",
    errors: {
      phone: "Confira o número. Ele não parece válido para o país escolhido.",
      required: "Preencha seu nome e o nome da sua empresa.",
      consent: "Precisamos da sua permissão para escrever pelo WhatsApp.",
      generic: "Não conseguimos enviar suas respostas. Tente novamente em instantes.",
    },
    doneTitle: "Recebemos suas respostas.",
    doneBody: "Em até 24 horas úteis um dos nossos representantes vai escrever para você no WhatsApp com seu diagnóstico.",
    doneCta: "Falar com um representante",
    doneCtaHint: "Para tirar qualquer dúvida.",
    waText: (n, c, p) =>
      `Olá, sou ${n} da ${c}. Acabei de completar o diagnóstico em rdmdco.com${p ? ` (minha prioridade é ${p})` : ""} e tenho uma pergunta.`,
  },
};

const RDMD_WHATSAPP = "18299056168";
const FALLBACK_COUNTRY: Record<Locale, CountryCode> = { es: "DO", en: "US", pt: "BR" };

const EMPTY: Answers = {
  industry: "",
  industryOther: "",
  team: "",
  goals: [],
  priority: "",
  current: "",
  software: "",
  volume: "",
  hours: "",
  urgency: "",
  comment: "",
};

function OptionCard({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "group flex w-full items-center justify-between gap-4 rounded-[2px] border px-5 py-4 text-left",
        "font-sans text-base transition-[border-color,background-color,color] duration-200 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
        selected
          ? "border-accent bg-accent-soft text-fg"
          : "border-fg/15 text-fg-muted hover:border-fg/40 hover:bg-fg/5 hover:text-fg",
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
          selected ? "border-accent bg-accent text-surface" : "border-fg/25",
        )}
      >
        {selected && <Check className="size-3" strokeWidth={3} />}
      </span>
    </button>
  );
}

const inputClass =
  "w-full rounded-[2px] border border-fg/15 bg-transparent px-4 py-3 font-sans text-base text-fg placeholder:text-fg-faint " +
  "transition-colors duration-200 focus:border-accent focus:outline-none";

export function DiagnosticForm() {
  const lang = useLang();
  const t = COPY[lang];
  const [a, setA] = useState<Answers>(EMPTY);
  const [stepIndex, setStepIndex] = useState(0);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState<CountryCode>(FALLBACK_COUNTRY[lang]);
  const [countryTouched, setCountryTouched] = useState(false);
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // campo trampa
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  // Prefijo por país del visitante; si ya eligió uno a mano, no se pisa
  useEffect(() => {
    let alive = true;
    fetch("/api/diagnostico")
      .then((r) => r.json())
      .then((d: { country?: string | null }) => {
        const c = d.country?.toUpperCase();
        if (alive && c && (getCountries() as string[]).includes(c)) {
          setCountry((prev) => (countryTouched ? prev : (c as CountryCode)));
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const countries = useMemo(() => {
    const names = new Intl.DisplayNames([lang], { type: "region" });
    return getCountries()
      .map((code) => ({ code, name: names.of(code) ?? code, dial: getCountryCallingCode(code) }))
      .sort((x, y) => x.name.localeCompare(y.name, lang));
  }, [lang]);

  const guidance = a.goals.includes(GUIDANCE_GOAL);
  const steps: Step[] = useMemo(() => {
    const list: Step[] = ["industry", "team", "goals"];
    if (a.goals.length > 1 && !guidance) list.push("priority");
    list.push("current", "volume", "hours", "urgency", "comment", "contact");
    return list;
  }, [a.goals.length, guidance]);

  const step = steps[Math.min(stepIndex, steps.length - 1)];

  // En pantallas chicas, al cambiar de pregunta, volver al inicio del formulario si quedó arriba
  const topRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stepIndex, status]);
  const total = steps.length;
  const progress = status === "done" ? 1 : (stepIndex + 1) / total;

  const go = (delta: number) => {
    setError("");
    setStepIndex((i) => Math.max(0, Math.min(steps.length - 1, i + delta)));
  };

  // Respuesta única: marca y avanza solo (menos un toque por pregunta)
  const pick = (field: "industry" | "team" | "current" | "volume" | "hours" | "urgency" | "priority", id: string) => {
    setA((prev) => ({ ...prev, [field]: id }));
    const staysOpen = (field === "industry" && id === "otra") || (field === "current" && id === "software");
    if (!staysOpen) window.setTimeout(() => go(1), 220);
  };

  const toggleGoal = (id: string) => {
    setA((prev) => {
      if (id === GUIDANCE_GOAL) return { ...prev, goals: prev.goals.includes(id) ? [] : [id], priority: "" };
      const base = prev.goals.filter((g) => g !== GUIDANCE_GOAL);
      const goals = base.includes(id) ? base.filter((g) => g !== id) : base.length < MAX_GOALS ? [...base, id] : base;
      const priority = goals.length === 1 ? goals[0] : goals.includes(prev.priority) ? prev.priority : "";
      return { ...prev, goals, priority };
    });
  };

  const canContinue: Record<Step, boolean> = {
    industry: !!a.industry && (a.industry !== "otra" || !!a.industryOther.trim()),
    team: !!a.team,
    goals: a.goals.length > 0,
    priority: !!a.priority,
    current: !!a.current,
    volume: !!a.volume,
    hours: !!a.hours,
    urgency: !!a.urgency,
    comment: true,
    contact: true,
  };

  const submit = async () => {
    setError("");
    if (!name.trim() || !company.trim()) return setError(t.errors.required);
    if (!isValidPhoneNumber(phone, country)) return setError(t.errors.phone);
    if (!consent) return setError(t.errors.consent);
    setStatus("sending");
    try {
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, answers: a, contact: { name, company, country, phone, consent }, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setStatus("idle");
        return setError(data.error === "phone" ? t.errors.phone : t.errors.generic);
      }
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("idle");
      setError(t.errors.generic);
    }
  };

  const options = (q: Exclude<Step, "priority" | "comment" | "contact" | "goals">) =>
    OPTIONS[q].map((opt) => (
      <OptionCard key={opt.id} selected={a[q] === opt.id} onClick={() => pick(q, opt.id)}>
        {opt.label[lang]}
      </OptionCard>
    ));

  const priorityLabel = a.priority ? labelOf("goals", a.priority, lang).toLowerCase() : "";

  return (
    <div ref={topRef} className="mx-auto w-full max-w-2xl scroll-mt-28">
      {/* Progreso */}
      <div className="flex items-center justify-between gap-6">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-accent">{t.eyebrow}</p>
        {status !== "done" && (
          <p className="shrink-0 whitespace-nowrap font-sans text-xs tabular-nums text-fg-faint" aria-live="polite">
            {t.step(stepIndex + 1, total)}
          </p>
        )}
      </div>
      <div className="mt-4 h-px w-full bg-rule" aria-hidden>
        <motion.div
          className="h-px bg-accent"
          initial={false}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="pt-12"
          >
            <h2 className="font-display font-light leading-tight text-fg" style={{ fontSize: "var(--text-h2)" }}>
              {t.doneTitle}
            </h2>
            <p className="mt-5 max-w-xl font-sans text-lg leading-relaxed text-fg-muted">{t.doneBody}</p>
            <div className="mt-10">
              <a
                href={`https://wa.me/${RDMD_WHATSAPP}?text=${encodeURIComponent(t.waText(name.trim(), company.trim(), priorityLabel))}`}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-accent px-8 font-sans text-sm font-medium tracking-[0.02em] text-surface transition-opacity duration-200 hover:opacity-90"
              >
                {t.doneCta}
                <ArrowRight className="size-4" />
              </a>
              <p className="mt-3 font-sans text-sm text-fg-faint">{t.doneCtaHint}</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="pt-10"
          >
            <h2
              className="font-display font-light leading-[1.1] tracking-[-0.01em] text-fg"
              style={{ fontSize: "var(--text-h2)" }}
            >
              {t.questions[step]}
            </h2>
            {step === "goals" && <p className="mt-3 font-sans text-sm text-fg-faint">{t.goalsHint}</p>}

            <div className="mt-8 grid gap-3">
              {step === "industry" && (
                <>
                  {options("industry")}
                  {a.industry === "otra" && (
                    <input
                      autoFocus
                      className={inputClass}
                      placeholder={t.other}
                      value={a.industryOther}
                      maxLength={80}
                      onChange={(e) => setA({ ...a, industryOther: e.target.value })}
                      onKeyDown={(e) => e.key === "Enter" && a.industryOther.trim() && go(1)}
                    />
                  )}
                </>
              )}
              {step === "team" && options("team")}
              {step === "goals" &&
                OPTIONS.goals.map((opt) => (
                  <OptionCard key={opt.id} selected={a.goals.includes(opt.id)} onClick={() => toggleGoal(opt.id)}>
                    {opt.label[lang]}
                  </OptionCard>
                ))}
              {step === "priority" &&
                a.goals.map((id) => (
                  <OptionCard key={id} selected={a.priority === id} onClick={() => pick("priority", id)}>
                    {labelOf("goals", id, lang)}
                  </OptionCard>
                ))}
              {step === "current" && (
                <>
                  {options("current")}
                  {a.current === "software" && (
                    <input
                      autoFocus
                      className={inputClass}
                      placeholder={t.software}
                      value={a.software}
                      maxLength={80}
                      onChange={(e) => setA({ ...a, software: e.target.value })}
                      onKeyDown={(e) => e.key === "Enter" && go(1)}
                    />
                  )}
                </>
              )}
              {step === "volume" && options("volume")}
              {step === "hours" && options("hours")}
              {step === "urgency" && options("urgency")}
              {step === "comment" && (
                <textarea
                  className={cn(inputClass, "min-h-36 resize-y")}
                  placeholder={t.commentPlaceholder}
                  value={a.comment}
                  maxLength={1000}
                  onChange={(e) => setA({ ...a, comment: e.target.value })}
                />
              )}
              {step === "contact" && (
                <form
                  className="grid gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit();
                  }}
                >
                  <label className="grid gap-2">
                    <span className="font-sans text-sm text-fg-muted">{t.name}</span>
                    <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} />
                  </label>
                  <label className="grid gap-2">
                    <span className="font-sans text-sm text-fg-muted">{t.company}</span>
                    <input
                      className={inputClass}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      autoComplete="organization"
                      maxLength={120}
                    />
                  </label>
                  <div className="grid gap-2">
                    <span className="font-sans text-sm text-fg-muted">{t.whatsapp}</span>
                    <div className="grid grid-cols-[7.5rem_1fr] gap-3">
                      {/* Se ve "DO +1"; el select nativo (invisible encima) muestra la lista con nombres completos */}
                      <div className="relative">
                        <span
                          aria-hidden
                          className={cn(inputClass, "flex h-full items-center justify-between gap-2 tabular-nums")}
                        >
                          {country} +{getCountryCallingCode(country)}
                          <ChevronDown className="size-4 text-fg-faint" />
                        </span>
                      <select
                        aria-label={t.country}
                        className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-surface text-fg opacity-0"
                        value={country}
                        onChange={(e) => {
                          setCountryTouched(true);
                          setCountry(e.target.value as CountryCode);
                        }}
                      >
                        {countries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name} +{c.dial}
                          </option>
                        ))}
                      </select>
                      </div>
                      <input
                        className={inputClass}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        value={phone}
                        maxLength={25}
                        placeholder={`+${getCountryCallingCode(country)}`}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-fg-faint">{t.whatsappHint}</p>
                  </div>
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute left-[-9999px] h-0 w-0 opacity-0"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    name="website"
                  />
                  <label className="mt-2 flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 size-4 shrink-0 accent-[var(--color-accent)]"
                    />
                    <span className="font-sans text-sm leading-relaxed text-fg-muted">{t.consent}</span>
                  </label>
                  <button type="submit" hidden />
                </form>
              )}
            </div>

            {error && (
              <p role="alert" className="mt-5 font-sans text-sm text-accent">
                {error}
              </p>
            )}

            <div className="mt-10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                className={cn(
                  "inline-flex items-center gap-2 font-sans text-sm text-fg-muted transition-colors duration-200 hover:text-fg",
                  stepIndex === 0 && "invisible",
                )}
              >
                <ArrowLeft className="size-4" />
                {t.back}
              </button>
              {step === "contact" ? (
                <button
                  type="button"
                  onClick={submit}
                  disabled={status === "sending"}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-accent px-8 font-sans text-sm font-medium tracking-[0.02em] text-surface transition-opacity duration-200 hover:opacity-90 disabled:opacity-50"
                >
                  {status === "sending" ? t.sending : t.submit}
                  <ArrowRight className="size-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={!canContinue[step]}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] border border-fg/15 px-7 font-sans text-sm font-medium text-fg transition-[opacity,border-color] duration-200 hover:border-fg/40 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {step === "comment" && !a.comment.trim() ? t.skip : t.next}
                  <ArrowRight className="size-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
