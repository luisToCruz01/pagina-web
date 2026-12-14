// Datos de la empresa para SEO: URL base, JSON-LD de la organización y sitio.
import type { Locale } from "./i18n";

export const SITE_URL = "https://rdmdco.com";
export const SITE_NAME = "RDMD & Co.";

const DESCRIPTION: Record<Locale, string> = {
  es: "Automatización de procesos con IA, soluciones a la medida y consultoría para empresas en República Dominicana y Latinoamérica.",
  en: "AI process automation, custom software and consulting for businesses in the Dominican Republic and across the Americas.",
  pt: "Automação de processos com IA, soluções sob medida e consultoria para empresas na República Dominicana e nas Américas.",
};

const SERVICES: Record<Locale, string[]> = {
  es: ["Automatización de procesos", "Soluciones a la medida", "Consultoría y estrategia", "Chatbots de WhatsApp con IA"],
  en: ["Process automation", "Custom solutions", "Consulting and strategy", "AI WhatsApp chatbots"],
  pt: ["Automação de processos", "Soluções sob medida", "Consultoria e estratégia", "Chatbots de WhatsApp com IA"],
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
        knowsAbout: ["automatización de procesos", "inteligencia artificial", "transformación digital", "chatbots de WhatsApp", "n8n"],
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
