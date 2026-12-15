"use client";

import { motion } from "motion/react";
import { Container } from "@/app/components/ui/Container";
import { fadeUp, stagger, staggerItem } from "@/app/lib/motion";
import { useLang } from "@/app/components/ui/LangProvider";
import { localeHref, type Copy } from "@/app/lib/i18n";

const COPY: Copy<{
  nav: string[];
  contact: string[];
  tagline: string;
  columns: [string, string, string];
  rights: string;
}> = {
  es: {
    nav: ["Servicios", "Casos de uso", "Soluciones", "Contacto"],
    contact: ["Diagnóstico gratis", "WhatsApp"],
    tagline: "Soluciones prácticas para empresas.",
    columns: ["Navegación", "Contacto", "Síguenos"],
    rights: "Todos los derechos reservados.",
  },
  en: {
    nav: ["Services", "Use cases", "Solutions", "Contact"],
    contact: ["Free assessment", "WhatsApp"],
    tagline: "Practical solutions for businesses.",
    columns: ["Navigation", "Contact", "Follow us"],
    rights: "All rights reserved.",
  },
  pt: {
    nav: ["Serviços", "Casos de uso", "Soluções", "Contato"],
    contact: ["Diagnóstico grátis", "WhatsApp"],
    tagline: "Soluções práticas para empresas.",
    columns: ["Navegação", "Contato", "Siga-nos"],
    rights: "Todos os direitos reservados.",
  },
};

const NAV_HREFS = ["#servicios", "/#casos-de-uso", "#soluciones", "#contacto"];
const CONTACT_HREFS = ["/diagnostico", "https://wa.me/18299056168"];

const SOCIAL = [
  { label: "@rdmd.co", href: "https://www.instagram.com/rdmd.co/" },
];

const YEAR = new Date().getFullYear();

export function Footer() {
  const lang = useLang();
  const t = COPY[lang];
  const NAV = t.nav.map((label, i) => ({ label, href: localeHref(lang, NAV_HREFS[i]) }));
  const CONTACT = t.contact.map((label, i) => ({ label, href: localeHref(lang, CONTACT_HREFS[i]) }));
  return (
    <footer className="border-t border-rule">
      <Container className="py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]"
        >
          <motion.div variants={staggerItem}>
            <p className="font-display text-2xl font-medium tracking-tight text-fg">
              RDMD <span className="text-accent">&amp;</span> Co.
            </p>
            <p className="mt-3 font-display text-base italic text-fg-faint">
              {t.tagline}
            </p>
          </motion.div>

          <FooterColumn title={t.columns[0]} links={NAV} />
          <FooterColumn title={t.columns[1]} links={CONTACT} external />
          <FooterColumn title={t.columns[2]} links={SOCIAL} external />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-rule pt-8 sm:flex-row sm:items-center"
        >
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-fg-faint">
            © {YEAR} RDMD &amp; Co. — {t.rights}
          </p>
        </motion.div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  external,
}: {
  title: string;
  links: { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <motion.div variants={staggerItem}>
      <h4 className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-fg-faint">
        {title}
      </h4>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target={external && link.href.startsWith("http") ? "_blank" : undefined}
              rel={external && link.href.startsWith("http") ? "noreferrer noopener" : undefined}
              className="font-sans text-sm text-fg-muted transition-colors duration-200 hover:text-fg"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
