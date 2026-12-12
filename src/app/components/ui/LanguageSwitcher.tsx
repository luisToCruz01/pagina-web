"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_LABELS, switchLocalePath, type Locale } from "@/app/lib/i18n";
import { useLang } from "@/app/components/ui/LangProvider";
import { cn } from "@/app/lib/cn";
import { ease } from "@/app/lib/motion";

// Enlace a la misma página en otro idioma; conserva el ancla (#seccion) si la hay
function useSwitchHref() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (lang: Locale) => switchLocalePath(pathname, lang) + hash;
}

const ARIA: Record<Locale, string> = { es: "Cambiar idioma", en: "Change language", pt: "Mudar idioma" };

export function LanguageSwitcher() {
  const lang = useLang();
  const hrefFor = useSwitchHref();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        aria-label={ARIA[lang]}
        aria-expanded={open}
        className="flex items-center gap-1.5 font-sans text-sm uppercase text-fg-muted transition-colors duration-200 hover:text-fg"
      >
        <Globe size={14} strokeWidth={1.75} aria-hidden />
        {lang}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: ease.outCinematic }}
            // pt-3.5 cubre el espacio entre el botón y el menú: el mouse no "sale" al bajar a las opciones
            className="absolute right-0 top-full z-50 pt-3.5"
          >
            <div className="w-40 rounded-xl border border-rule bg-surface/95 p-2 backdrop-blur-xl">
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={hrefFor(l)}
                hrefLang={l}
                onClick={() => setOpen(false)}
                aria-current={l === lang}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors duration-200 hover:bg-fg/5",
                  l === lang ? "text-accent" : "text-fg-muted hover:text-fg",
                )}
              >
                {LOCALE_LABELS[l]}
                <span className="text-xs uppercase tracking-[0.1em] opacity-60">{l}</span>
              </Link>
            ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Versión del menú móvil: los tres idiomas en fila
export function LanguageSwitcherInline({ onPick }: { onPick?: () => void }) {
  const lang = useLang();
  const hrefFor = useSwitchHref();
  return (
    <div className="flex items-center gap-2 py-3">
      <Globe size={14} strokeWidth={1.75} aria-hidden className="text-fg-faint" />
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          hrefLang={l}
          onClick={onPick}
          aria-current={l === lang}
          className={cn(
            "rounded-md px-2.5 py-1 font-sans text-sm transition-colors duration-200",
            l === lang ? "bg-fg/5 text-accent" : "text-fg-muted hover:text-fg",
          )}
        >
          {LOCALE_LABELS[l]}
        </Link>
      ))}
    </div>
  );
}
