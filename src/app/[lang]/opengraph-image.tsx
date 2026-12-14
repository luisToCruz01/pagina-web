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

const TAGLINE: Copy<string> = {
  es: "Soluciones prácticas para empresas",
  en: "Practical solutions for businesses",
  pt: "Soluções práticas para empresas",
};

// Cormorant Garamond desde Google Fonts; si no hay red en el build, queda la fuente por defecto
async function cormorant(): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500")).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLocale((await params).lang);
  const font = await cormorant();
  const display = font ? "Cormorant" : "serif";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0A0A0A",
          color: "#F5F0E8",
        }}
      >
        <div style={{ fontFamily: display, fontSize: 132, lineHeight: 1 }}>RDMD &amp; Co.</div>
        <div style={{ width: 120, height: 3, background: "#C8973B", margin: "44px 0" }} />
        <div style={{ fontFamily: display, fontSize: 54, color: "#C8973B" }}>{TAGLINE[lang]}</div>
        <div style={{ fontSize: 28, marginTop: 28, opacity: 0.6 }}>rdmdco.com</div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Cormorant", data: font, weight: 500, style: "normal" }] : undefined },
  );
}
