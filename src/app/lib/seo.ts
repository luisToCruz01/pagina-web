// Datos de la empresa para SEO: URL base, JSON-LD de la organización y sitio.
import type { Locale } from "./i18n";

export const SITE_URL = "https://rdmdco.com";
export const SITE_NAME = "RDMD & Co.";

const DESCRIPTION: Record<Locale, string> = {
  es: "Optimización y automatización de procesos para empresas. Soluciones prácticas a la medida y consultoría, con especialidad en clínicas privadas. República Dominicana y Latinoamérica.",
  en: "Business process optimization and automation. Practical custom solutions and consulting, specialized in private clinics. Dominican Republic and the Americas.",
  pt: "Otimização e automação de processos para empresas. Soluções práticas sob medida e consultoria, com especialidade em clínicas privadas. República Dominicana e Américas.",
};

const SERVICES: Record<Locale, string[]> = {
  es: ["Optimización de procesos", "Automatización de procesos", "Soluciones a la medida", "Consultoría y estrategia"],
  en: ["Process optimization", "Process automation", "Custom solutions", "Consulting and strategy"],
  pt: ["Otimização de processos", "Automação de processos", "Soluções sob medida", "Consultoria e estratégia"],
};

export function organizationJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ["RDMD", "RDMD Co", "RDMD and Co"],
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        image: `${SITE_URL}/icon.png`,
        description: DESCRIPTION[lang],
        telephone: "+1-829-905-6168",
        address: { "@type": "PostalAddress", addressCountry: "DO" },
        areaServed: [
          { "@type": "Country", name: "República Dominicana" },
          { "@type": "Place", name: "Latinoamérica" },
        ],
        knowsAbout: ["optimización de procesos", "automatización de procesos", "digitalización de empresas", "gestión de clínicas privadas", "atención al cliente por WhatsApp"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: SITE_NAME,
          itemListElement: SERVICES[lang].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
        sameAs: ["https://www.instagram.com/rdmd.co/"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: lang,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

// <script type="application/ld+json">, escapando "<" para que el contenido no pueda cerrar el script
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
