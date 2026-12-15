"use client";

// Chat del sitio. Vive en el layout, así no se cierra al cambiar de página.
// Cada respuesta puede traer una sección del sitio: el widget lleva al visitante ahí
// y deja un botón para volver a abrirla. La conversación queda en localStorage (7 días)
// y el servidor la guarda en Airtable (ver api/chat/route.ts).
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, ArrowUpRight, MessageCircle, X } from "lucide-react";
import { localeHref, type Copy } from "@/app/lib/i18n";
import { useLang } from "./LangProvider";

type Link = { href: string; title: string };
type Msg = { role: "user" | "assistant"; content: string; link?: Link | null };
type Stored = { id: string; ts: number; messages: Msg[] };

const STORE_KEY = "rdmd-chat";
const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const COPY: Copy<{
  open: string;
  title: string;
  subtitle: string;
  welcome: string;
  suggestions: string[];
  placeholder: string;
  send: string;
  close: string;
  goTo: string;
  thinking: string;
  error: string;
}> = {
  es: {
    open: "Pregúntanos",
    title: "Asistente",
    subtitle: "Responde con la información de este sitio",
    welcome:
      "Hola. Soy el asistente de RDMD & Co. Pregúntame por nuestros servicios, soluciones para clínicas, precios o forma de trabajo, y te llevo a la sección donde está el detalle.",
    suggestions: ["¿Hacen recordatorios de citas?", "¿Cuánto cuesta un sistema?", "¿Cómo trabajan?"],
    placeholder: "Escribe tu pregunta",
    send: "Enviar",
    close: "Cerrar chat",
    goTo: "Ver sección",
    thinking: "Escribiendo",
    error: "No pude conectarme. Intenta de nuevo o escríbenos por WhatsApp al +1 829 905 6168.",
  },
  en: {
    open: "Ask us",
    title: "Assistant",
    subtitle: "Answers with the information on this site",
    welcome:
      "Hi. I am the RDMD & Co. assistant. Ask me about our services, clinic solutions, pricing or how we work, and I will take you to the section with the details.",
    suggestions: ["Do you build appointment reminders?", "How much does a system cost?", "How do you work?"],
    placeholder: "Type your question",
    send: "Send",
    close: "Close chat",
    goTo: "View section",
    thinking: "Typing",
    error: "I could not connect. Try again or message us on WhatsApp at +1 829 905 6168.",
  },
  pt: {
    open: "Pergunte",
    title: "Assistente",
    subtitle: "Responde com as informações deste site",
    welcome:
      "Olá. Sou o assistente da RDMD & Co. Pergunte sobre nossos serviços, soluções para clínicas, preços ou forma de trabalho, e eu levo você à seção com os detalhes.",
    suggestions: ["Vocês fazem lembretes de consultas?", "Quanto custa um sistema?", "Como vocês trabalham?"],
    placeholder: "Escreva sua pergunta",
    send: "Enviar",
    close: "Fechar chat",
    goTo: "Ver seção",
    thinking: "Escrevendo",
    error: "Não consegui conectar. Tente de novo ou escreva para nós no WhatsApp +1 829 905 6168.",
  },
};

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function load(): Stored {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw) as Stored;
      if (s.id && Array.isArray(s.messages) && Date.now() - s.ts < MAX_AGE) return s;
    }
  } catch {}
  return { id: newId(), ts: Date.now(), messages: [] };
}

// Convierte URLs y el WhatsApp en enlaces
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|cal\.com\/rdmdco\/30min|\+1 829 905 6168)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (i % 2 === 0) return p;
        const clean = p.replace(/[.,;]+$/, "");
        const href = clean.startsWith("+1")
          ? "https://wa.me/18299056168"
          : clean.startsWith("http")
            ? clean
            : `https://${clean}`;
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
            {p}
          </a>
        );
      })}
    </>
  );
}

export function ChatWidget() {
  const lang = useLang();
  const t = COPY[lang];
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  // En la parte de arriba de la página (hero) el botón va solo con el ícono, pegado al borde,
  // para no tapar los botones del hero. Al bajar aparece el texto.
  const [compact, setCompact] = useState(true);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY < window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [store, setStore] = useState<Stored | null>(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (store) localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }, [store]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [store?.messages.length, busy, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const goTo = useCallback(
    (href: string) => {
      const target = localeHref(lang, href);
      const [path, hash] = target.split("#");
      if (path === pathname) {
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push(target);
      }
    },
    [lang, pathname, router],
  );

  const send = useCallback(
    async (text: string) => {
      const content = text.trim().slice(0, 600);
      if (!content || busy || !store) return;
      const messages: Msg[] = [...store.messages, { role: "user", content }];
      setStore({ ...store, ts: Date.now(), messages });
      setInput("");
      setBusy(true);
      let reply: Msg;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: store.id,
            lang,
            page: pathname,
            messages: messages.map(({ role, content }) => ({ role, content })),
          }),
        });
        const data = await res.json();
        reply =
          typeof data.reply === "string"
            ? { role: "assistant", content: data.reply, link: data.ok ? data.link : null }
            : { role: "assistant", content: t.error };
      } catch {
        reply = { role: "assistant", content: t.error };
      }
      setStore((s) => (s ? { ...s, ts: Date.now(), messages: [...s.messages, reply] } : s));
      setBusy(false);
      if (reply.link) goTo(reply.link.href);
    },
    [busy, store, lang, pathname, t.error, goTo],
  );

  const messages = store?.messages ?? [];

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => {
            if (!store) setStore(load());
            setOpen(true);
          }}
          aria-label={t.open}
          className="fixed bottom-4 right-3 z-[60] flex cursor-pointer items-center gap-2 rounded-full border border-accent/40 bg-surface-raised px-3.5 py-3.5 font-sans text-sm text-fg shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-colors duration-200 hover:border-accent md:bottom-6 md:right-4"
        >
          <MessageCircle size={18} strokeWidth={1.75} className="text-accent" />
          {!compact && <span className="hidden pr-1 sm:inline">{t.open}</span>}
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={`RDMD & Co. ${t.title}`}
          className="fixed inset-x-2 bottom-2 z-[60] flex h-[72dvh] flex-col overflow-hidden rounded-2xl border border-rule bg-surface-raised shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:inset-x-auto sm:bottom-8 sm:right-8 sm:h-[min(600px,calc(100dvh-6rem))] sm:w-[400px]"
        >
          <div className="flex items-start justify-between border-b border-rule px-5 py-4">
            <div>
              <p className="font-display text-xl leading-none text-fg">
                RDMD <span className="text-accent">&amp;</span> Co.
              </p>
              <p className="mt-1.5 font-sans text-xs text-fg-faint">
                {t.title}. {t.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="-mr-1 cursor-pointer rounded-full p-1.5 text-fg-muted transition-colors hover:bg-fg-faintest hover:text-fg"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            <p className="max-w-[90%] font-sans text-sm leading-relaxed text-fg-muted">{t.welcome}</p>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {t.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="cursor-pointer rounded-full border border-rule px-3 py-1.5 text-left font-sans text-xs text-fg-muted transition-colors hover:border-accent/60 hover:text-fg"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-fg-faintest px-4 py-2.5 font-sans text-sm leading-relaxed text-fg">
                    {m.content}
                  </p>
                </div>
              ) : (
                <div key={i} className="max-w-[90%]">
                  <p className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-fg">
                    <Linkified text={m.content} />
                  </p>
                  {m.link && (
                    <button
                      type="button"
                      onClick={() => goTo(m.link!.href)}
                      className="group mt-2.5 flex cursor-pointer items-center gap-2 rounded-lg border border-accent/30 bg-accent-soft px-3 py-2 text-left font-sans text-xs text-fg transition-colors hover:border-accent"
                    >
                      <span className="shrink-0 whitespace-nowrap text-fg-faint">{t.goTo}:</span>
                      <span>{m.link.title}</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        className="shrink-0 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </button>
                  )}
                </div>
              ),
            )}

            {busy && (
              <p className="flex items-center gap-1.5 font-sans text-xs text-fg-faint" aria-label={t.thinking}>
                {t.thinking}
                <span className="inline-flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1 w-1 animate-pulse rounded-full bg-accent"
                      style={{ animationDelay: `${d * 200}ms` }}
                    />
                  ))}
                </span>
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t border-rule px-3 py-3"
          >
            <label htmlFor="rdmd-chat-input" className="sr-only">
              {t.placeholder}
            </label>
            <textarea
              id="rdmd-chat-input"
              ref={inputRef}
              rows={1}
              maxLength={600}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder={t.placeholder}
              className="max-h-28 min-h-10 flex-1 resize-none bg-transparent px-2 py-2.5 font-sans text-base text-fg placeholder:text-fg-faint focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label={t.send}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent text-surface transition-opacity disabled:cursor-default disabled:opacity-30"
            >
              <ArrowUp size={18} strokeWidth={2} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
