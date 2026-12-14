import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { ArticleTemplate } from "@/app/components/sections/ArticleTemplate";
import { ARTICLE_SLUGS } from "@/app/lib/blog-data";
import { articleLocales, getLocalizedArticle } from "@/app/lib/blog-i18n";
import { SITE_NAME, SITE_URL, jsonLdString } from "@/app/lib/seo";
import { asLocale, languageAlternates } from "@/app/lib/i18n";

export function generateStaticParams() {
  return ARTICLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = getLocalizedArticle(slug, asLocale(lang));
  if (!article) return { title: "RDMD & Co." };
  return {
    title: `${article.title} — RDMD & Co.`,
    description: article.excerpt,
    // hreflang solo hacia los idiomas en que el artículo está traducido
    alternates: { canonical: `/${lang}/blog/${slug}`, languages: languageAlternates(`/blog/${slug}`, articleLocales(slug)) },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.dateISO,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const article = getLocalizedArticle(slug, asLocale(lang));
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.dateISO,
    inLanguage: lang,
    author: { "@type": "Person", name: article.author },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/${lang}/blog/${slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd) }} />
      <Nav />
      <main className="flex-1">
        <ArticleTemplate article={article} />
      </main>
      <Footer />
    </>
  );
}
