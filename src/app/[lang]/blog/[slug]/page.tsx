import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/app/components/sections/Nav";
import { Footer } from "@/app/components/sections/Footer";
import { ArticleTemplate } from "@/app/components/sections/ArticleTemplate";
import { ARTICLE_SLUGS } from "@/app/lib/blog-data";
import { getLocalizedArticle } from "@/app/lib/blog-i18n";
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
    alternates: { canonical: `/${lang}/blog/${slug}`, languages: languageAlternates(`/blog/${slug}`) },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const article = getLocalizedArticle(slug, asLocale(lang));
  if (!article) notFound();

  return (
    <>
      <Nav />
      <main className="flex-1">
        <ArticleTemplate article={article} />
      </main>
      <Footer />
    </>
  );
}
