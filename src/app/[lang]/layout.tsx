import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { CustomCursor } from "@/app/components/ui/CustomCursor";
import { Preloader } from "@/app/components/ui/Preloader";
import { LangProvider } from "@/app/components/ui/LangProvider";
import { LOCALES, hasLocale, languageAlternates, type Copy } from "@/app/lib/i18n";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL, jsonLdString, organizationJsonLd } from "@/app/lib/seo";

const OG_LOCALE: Copy<string> = { es: "es_DO", en: "en_US", pt: "pt_BR" };

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const META: Copy<{ title: string; description: string }> = {
  es: {
    title: "RDMD & Co. | Automatización de procesos con IA en República Dominicana",
    description:
      "Automatizamos y digitalizamos los procesos de tu empresa con IA: atención por WhatsApp, citas, reportes y seguimiento de clientes. República Dominicana y Latinoamérica.",
  },
  en: {
    title: "RDMD & Co. | AI process automation for businesses",
    description:
      "We build AI automation systems for businesses across the Americas, so your team spends less time on repetitive work.",
  },
  pt: {
    title: "RDMD & Co. | Automação de processos com IA para empresas",
    description:
      "Construímos sistemas de automação com IA para empresas nas Américas, para que sua equipe gaste menos tempo com trabalho repetitivo.",
  },
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const m = META[hasLocale(lang) ? lang : "es"];
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    applicationName: SITE_NAME,
    alternates: { canonical: `/${lang}`, languages: languageAlternates("/") },
    // Sin título ni URL: las páginas internas heredan esto y las redes usan su <title>
    openGraph: { type: "website", siteName: SITE_NAME, locale: OG_LOCALE[hasLocale(lang) ? lang : "es"] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-fg font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd(lang)) }}
        />
        <CustomCursor />
        <Preloader />
        <LangProvider lang={lang}>{children}</LangProvider>
        {/* ELU Analytics: product analytics + session replay. Detecta dónde
            los usuarios se traban y permite que el coding agent reciba
            sugerencias via MCP. Ver https://elu.dev */}
        <Script
          src="https://elu.dev/v1/elu_pk_live_D1ZYRDeC6K5iRcZNakMgMAowdx.js"
          strategy="afterInteractive"
        />
        {/* Vercel Web Analytics: visitas, páginas vistas, países, dispositivos y referidos */}
        <Analytics />
      </body>
    </html>
  );
}
