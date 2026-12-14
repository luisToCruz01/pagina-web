import { ImageResponse } from "next/og";
import { LOCALES, asLocale, type Copy } from "@/app/lib/i18n";

// Imagen que muestran WhatsApp, LinkedIn, Facebook y X al compartir un enlace del sitio.
// Las páginas internas la heredan; los artículos del blog usan su propia foto.
export const alt = "RDMD & Co.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Slogan de RDMD & Co. (decisión de Luis, 2026-12-14). Mismo texto que el pie de página.
const TAGLINE: Copy<string> = {
  es: "Soluciones prácticas para empresas.",
  en: "Practical solutions for businesses.",
  pt: "Soluções práticas para empresas.",
};

// Fuentes desde Google Fonts. Si no hay red en el build, quedan las fuentes por defecto.
async function googleFont(family: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Mismo estilo que el pie de página: nombre en crema con el "&" dorado, línea dorada,
// slogan en cursiva gris y el dominio debajo.
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLocale((await params).lang);
  const [regular, italic, sans] = await Promise.all([
    googleFont("Cormorant+Garamond:wght@400"),
    googleFont("Cormorant+Garamond:ital,wght@1,400"),
    googleFont("DM+Sans:wght@400"),
  ]);
  const fonts = [
    regular && { name: "Cormorant", data: regular, weight: 400 as const, style: "normal" as const },
    italic && { name: "Cormorant", data: italic, weight: 400 as const, style: "italic" as const },
    sans && { name: "DM Sans", data: sans, weight: 400 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 110px",
          background: "#0A0A0A",
          color: "#F5F0E8",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Cormorant", fontSize: 150, lineHeight: 1 }}>
          RDMD&nbsp;<span style={{ color: "#C8973B" }}>&amp;</span>&nbsp;Co.
        </div>
        <div style={{ width: 120, height: 3, background: "#C8973B", margin: "44px 0 40px" }} />
        <div style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 64, color: "#7d7a75" }}>
          {TAGLINE[lang]}
        </div>
        <div style={{ fontFamily: "DM Sans", fontSize: 26, marginTop: 26, opacity: 0.45 }}>rdmdco.com</div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
