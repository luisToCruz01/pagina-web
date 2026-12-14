import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  hasLocale,
  isBot,
  localeFromAcceptLanguage,
  localeFromCountry,
  type Locale,
} from "@/app/lib/i18n";

// Toda ruta lleva idioma (/es, /en, /pt). Si falta, se elige así.
// Los buscadores reciben siempre español (x-default). Las personas, en este orden:
// 1) el último idioma que la persona usó (cookie), 2) su país (Vercel), 3) el idioma del navegador, 4) español.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (hasLocale(first)) {
    // Recordar el idioma elegido para las próximas visitas sin prefijo
    const res = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== first) {
      res.cookies.set(LOCALE_COOKIE, first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return res;
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const lang: Locale = isBot(request.headers.get("user-agent"))
    ? DEFAULT_LOCALE
    : (cookie && hasLocale(cookie) ? cookie : null) ??
    localeFromCountry(request.headers.get("x-vercel-ip-country")) ??
    localeFromAcceptLanguage(request.headers.get("accept-language")) ??
    DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Todo menos la API, los archivos internos de Next, los de Vercel y los archivos con extensión
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
