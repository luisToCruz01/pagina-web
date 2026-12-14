// Blog por idioma. blog-data.ts (español) no cambia de formato: la automatización semanal escribe ahí.
// Las traducciones viven en blog-data.en.ts y blog-data.pt.ts, por slug. En inglés y portugués solo se
// listan los artículos traducidos; si alguien abre uno sin traducir, ve la versión en español.
import { ARTICLES, type Article } from "./blog-data";
import { ARTICLES_EN } from "./blog-data.en";
import { ARTICLES_PT } from "./blog-data.pt";
import type { Locale } from "./i18n";

// Campos que cambian con el idioma; el resto (slug, imagen, fecha, relacionados) es el del original
export type ArticleTranslation = Pick<
  Article,
  "category" | "title" | "excerpt" | "author" | "dateLabel" | "readingTime" | "imageAlt" | "hook" | "blocks"
>;

const TRANSLATIONS: Record<Exclude<Locale, "es">, Record<string, ArticleTranslation>> = {
  en: ARTICLES_EN,
  pt: ARTICLES_PT,
};

function translate(article: Article, lang: Locale): Article | null {
  if (lang === "es") return article;
  const tr = TRANSLATIONS[lang][article.slug];
  return tr ? { ...article, ...tr } : null;
}

export function getArticles(lang: Locale): Article[] {
  return ARTICLES.map((a) => translate(a, lang)).filter((a): a is Article => a !== null);
}

export function getLocalizedArticle(slug: string, lang: Locale): Article | undefined {
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return undefined;
  return translate(article, lang) ?? article;
}

// Idiomas en los que existe el artículo (español siempre). Para hreflang y sitemap.
export function articleLocales(slug: string): Locale[] {
  return ["es", ...(["en", "pt"] as const).filter((l) => TRANSLATIONS[l][slug])];
}
