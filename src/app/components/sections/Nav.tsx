"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Button } from "@/app/components/ui/Button";
import { cn } from "@/app/lib/cn";
import { ease } from "@/app/lib/motion";
import { areaLinks } from "@/app/components/sections/UseCases";
import { useLang } from "@/app/components/ui/LangProvider";
import { LanguageSwitcher, LanguageSwitcherInline } from "@/app/components/ui/LanguageSwitcher";
import { localeHref, type Copy, type Locale } from "@/app/lib/i18n";

type DropdownItem = { label: string; href: string };
type NavItem = { label: string; href: string; dropdown?: DropdownItem[] };

// En el home, /<idioma>#uso-<area> no recarga: actualiza el hash y avisa a UseCases para que baje al area
function onUseCaseClick(e: React.MouseEvent, href: string, lang: Locale) {
  if (!href.startsWith(`/${lang}#uso-`) || window.location.pathname !== `/${lang}`) return;
  e.preventDefault();
  window.history.pushState(null, "", href.slice(lang.length + 1));
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

const COPY: Copy<{
  services: string;
  serviceLinks: string[];
  solutionLinks: string[];
  clinics: string;
  clinicLinks: string[];
  systems: string;
  useCases: string;
  learn: string;
  blog: string;
  cases: string;
  cta: string;
  openMenu: string;
  closeMenu: string;
  expand: string;
}> = {
  es: {
    services: "Servicios",
    serviceLinks: ["Gestión de procesos", "Desarrollo de software", "Arquitectura tecnológica", "Tecnologías emergentes", "Pruebas de software (QA)"],
    solutionLinks: ["Chatbot de WhatsApp", "Procesos administrativos", "Facturación electrónica e-CF"],
    clinics: "Clínicas",
    clinicLinks: ["Clínicas privadas", "Recordatorios de citas", "Clínicas dentales", "Clínicas estéticas", "Fisioterapia"],
    systems: "Sistemas",
    useCases: "Casos de uso",
    learn: "Aprende",
    blog: "Blog",
    cases: "Casos de éxito",
    cta: "Conversemos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    expand: "Expandir",
  },
  en: {
    services: "Services",
    serviceLinks: ["Process management", "Software development", "Technology architecture", "Emerging technologies", "Software testing (QA)"],
    solutionLinks: ["WhatsApp chatbot", "Administrative processes", "e-CF electronic invoicing"],
    clinics: "Clinics",
    clinicLinks: ["Private clinics", "Appointment reminders", "Dental clinics", "Aesthetic clinics", "Physical therapy"],
    systems: "Systems",
    useCases: "Use cases",
    learn: "Learn",
    blog: "Blog",
    cases: "Case studies",
    cta: "Let's talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    expand: "Expand",
  },
  pt: {
    services: "Serviços",
    serviceLinks: ["Gestão de processos", "Desenvolvimento de software", "Arquitetura tecnológica", "Tecnologias emergentes", "Testes de software (QA)"],
    solutionLinks: ["Chatbot de WhatsApp", "Processos administrativos", "Faturamento eletrônico e-CF"],
    clinics: "Clínicas",
    clinicLinks: ["Clínicas privadas", "Lembretes de consulta", "Clínicas odontológicas", "Clínicas de estética", "Fisioterapia"],
    systems: "Sistemas",
    useCases: "Casos de uso",
    learn: "Aprenda",
    blog: "Blog",
    cases: "Casos de sucesso",
    cta: "Vamos conversar",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    expand: "Expandir",
  },
};

const SERVICE_SLUGS = ["gestion-procesos", "desarrollo-software", "arquitectura", "tecnologias-emergentes", "pruebas-qa"];
const SOLUTION_PATHS = ["/soluciones/chatbot-whatsapp-para-negocios", "/soluciones/automatizacion-procesos-administrativos", "/soluciones/facturacion-electronica-dgii"];
const CLINIC_PATHS = [
  "/sectores/clinicas-privadas",
  "/soluciones/recordatorios-de-citas-whatsapp",
  "/soluciones/sistema-para-clinicas-dentales",
  "/soluciones/sistema-para-clinicas-esteticas",
  "/soluciones/sistema-para-fisioterapia",
];

function navItems(lang: Locale): NavItem[] {
  const t = COPY[lang];
  const h = (href: string) => localeHref(lang, href);
  return [
    {
      label: t.services,
      href: h("/servicios"),
      dropdown: [
        ...SERVICE_SLUGS.map((slug, i) => ({ label: t.serviceLinks[i], href: h(`/servicios/${slug}`) })),
        ...SOLUTION_PATHS.map((path, i) => ({ label: t.solutionLinks[i], href: h(path) })),
      ],
    },
    {
      label: t.clinics,
      href: h(CLINIC_PATHS[0]),
      dropdown: CLINIC_PATHS.map((path, i) => ({ label: t.clinicLinks[i], href: h(path) })),
    },
    { label: t.systems, href: h("/sistemas") },
    { label: t.useCases, href: h("/#casos-de-uso"), dropdown: areaLinks(lang) },
    {
      label: t.learn,
      href: h("/blog"),
      dropdown: [
        { label: t.blog, href: h("/blog") },
        { label: t.cases, href: h("/casos") },
      ],
    },
  ];
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-px"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Nav() {
  const lang = useLang();
  const t = COPY[lang];
  const NAV_ITEMS = navItems(lang);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  const menuOpenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setScrolled(currentY > 80);

      if (menuOpenRef.current) {
        lastScrollY.current = currentY;
        return;
      }
      if (Math.abs(delta) < 4) return;

      if (currentY < 80) {
        setHidden(false);
      } else {
        const pastHero = currentY > window.innerHeight * 0.8;
        const goingDown = delta > 0;
        if (goingDown && pastHero) setHidden(true);
        else if (!goingDown) setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? "-100%" : 0 }}
      transition={{ duration: hidden ? 0.85 : 0.55, ease: ease.outExpo }}
      className={cn(
        "sticky top-0 z-50 w-full transition-[border-color,background-color,backdrop-filter] duration-500",
        scrolled
          ? "border-b border-rule bg-surface/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between transition-[height] duration-500",
          scrolled ? "h-14" : "h-16",
        )}
      >
        {/* Logo — left */}
        <Link
          href={localeHref(lang, "/")}
          className="font-display text-xl font-medium tracking-tight text-fg transition-opacity duration-300 hover:opacity-80"
        >
          RDMD <span className="text-accent">&amp;</span> Co.
        </Link>

        {/* Nav links — right, plain text */}
        <nav
          className="hidden items-center gap-8 md:flex"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {NAV_ITEMS.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() =>
                setOpenDropdown(item.dropdown ? item.label : null)
              }
            >
              <Link
                href={item.href}
                className="flex items-center gap-0.5 font-sans text-sm text-fg-muted transition-colors duration-200 hover:text-fg"
              >
                {item.label}
                {item.dropdown && <Chevron />}
              </Link>

              {item.dropdown && (
                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: ease.outCinematic }}
                      className="absolute right-0 top-[calc(100%+14px)] z-50 w-64 rounded-xl border border-rule bg-surface/95 p-2 backdrop-blur-xl"
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={(e) => {
                            onUseCaseClick(e, sub.href, lang);
                            setOpenDropdown(null);
                          }}
                          className="block rounded-lg px-3 py-2.5 text-sm text-fg-muted transition-colors duration-200 hover:bg-fg/5 hover:text-fg"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        {/* Idioma + CTA — derecha en escritorio */}
        <div className="hidden items-center gap-7 md:flex">
        <LanguageSwitcher />
        <a
          href="https://cal.com/rdmdco/30min"
          target="_blank"
          rel="noreferrer noopener"
          aria-label={t.cta}
          className="group relative inline-flex items-center gap-2 self-center py-1 font-sans text-sm text-fg"
        >
          <span className="flex transition-colors duration-300 group-hover:text-accent">
            {t.cta.split("").map((ch, i) => (
              ch === " " ? <span key={i} aria-hidden>&nbsp;</span> :
              <span
                key={i}
                aria-hidden
                className="inline-block group-hover:animate-[letterFlicker_420ms_ease-out_both]"
                style={{ animationDelay: `${(i * 53) % 260}ms` }}
              >
                {ch}
              </span>
            ))}
          </span>
          <ArrowUpRight
            size={14}
            strokeWidth={1.75}
            aria-hidden
            className="text-accent transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          <span
            aria-hidden
            className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="text-fg md:hidden"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </Container>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: ease.outCinematic }}
            className="absolute left-0 right-0 top-full z-40 border-b border-rule bg-surface/95 px-6 py-4 backdrop-blur-xl md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="border-b border-rule/60 last:border-0">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 py-3 font-sans text-sm text-fg-muted transition-colors duration-200 hover:text-fg"
                  >
                    {item.label}
                  </Link>
                  {item.dropdown && (
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(
                          mobileExpanded === item.label ? null : item.label,
                        )
                      }
                      className="p-3 text-fg-muted"
                      aria-label={`${t.expand} ${item.label}`}
                    >
                      <span
                        className={cn(
                          "block transition-transform duration-300",
                          mobileExpanded === item.label && "rotate-180",
                        )}
                      >
                        <Chevron />
                      </span>
                    </button>
                  )}
                </div>
                {item.dropdown && (
                  <AnimatePresence initial={false}>
                    {mobileExpanded === item.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: ease.outCinematic }}
                        className="overflow-hidden pb-2 pl-4"
                      >
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={(e) => {
                              onUseCaseClick(e, sub.href, lang);
                              setMenuOpen(false);
                            }}
                            className="block py-2.5 text-sm text-fg-faint transition-colors duration-200 hover:text-fg"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
            <LanguageSwitcherInline onPick={() => setMenuOpen(false)} />
            <div className="pt-4">
              <Button
                href="https://cal.com/rdmdco/30min"
                external
                variant="primary"
                className="h-11 w-full text-[13px]"
              >
                {t.cta}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
