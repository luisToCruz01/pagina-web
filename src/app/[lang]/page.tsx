import { Nav } from "@/app/components/sections/Nav";
import { Hero } from "@/app/components/sections/Hero";
import { Benefits } from "@/app/components/sections/Benefits";
import { Audience } from "@/app/components/sections/Audience";
import { Expertise } from "@/app/components/sections/Expertise";
import { Services } from "@/app/components/sections/Services";
import { Newsletter } from "@/app/components/sections/Newsletter";
import { UseCases } from "@/app/components/sections/UseCases";
import { HowItWorks } from "@/app/components/sections/HowItWorks";
import { CaseStudies } from "@/app/components/sections/CaseStudies";
import { Journey } from "@/app/components/sections/Journey";
import { Faq } from "@/app/components/sections/Faq";
// import { Trust } from "@/app/components/sections/Trust";
import { BlogPreview } from "@/app/components/sections/BlogPreview";
import { CtaClosing } from "@/app/components/sections/CtaClosing";
import { Footer } from "@/app/components/sections/Footer";
import { FAQ_COPY } from "@/app/lib/faq-data";
import { asLocale } from "@/app/lib/i18n";
import { jsonLdString } from "@/app/lib/seo";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = asLocale((await params).lang);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_COPY[lang].faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <Audience />
        <Expertise />
        <Services />
        <Newsletter />
        <UseCases />
        <HowItWorks />
        <CaseStudies />
        <Journey />
        {/* Oculta (Por qué RDMD + casos viejos). Reactivar quitando el comentario */}
        {/* <Trust /> */}
        <BlogPreview />
        <Faq />
        <CtaClosing />
      </main>
      <Footer />
    </>
  );
}
