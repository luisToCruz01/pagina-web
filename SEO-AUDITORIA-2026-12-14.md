# Auditoría SEO rdmdco.com (2026-12-14)

## Estado actual (verificado en producción)

| Punto | Estado | Impacto |
|---|---|---|
| robots.txt | 404, no existe | Alto |
| sitemap.xml | 404, no existe | Alto |
| Search Console | Sin verificar (no hay forma de saber si Google indexó algo) | Alto |
| Indexación | `site:rdmdco.com` no devuelve nada en el buscador probado | Alto |
| Raíz `/` | 307 temporal a `/en` desde US (Googlebot rastrea desde US) | Alto |
| x-default | Apunta a `/es`, pero la raíz manda a `/en`: señal contradictoria | Medio |
| hreflang + canonical | Bien hechos en todas las páginas | OK |
| `<html lang>` | Correcto por idioma | OK |
| Datos estructurados (JSON-LD) | Ninguno | Alto |
| Open Graph / Twitter cards | Ninguno (links en WhatsApp/LinkedIn salen sin imagen) | Medio |
| Imágenes sin `alt` | 17 con `alt=""`, pero son fondos decorativos con aria-hidden: correcto, no se tocan | OK |
| H1 de la home | "Soluciones..." genérico, sin palabra clave | Medio |
| Menciones de República Dominicana | 0 en todo el sitio | Alto para búsquedas locales |
| Posicionamiento en metadata | Dice "agencias de marketing" y "Latinoamérica"; la especialidad hoy es clínicas privadas | Alto |
| Blog | 9 artículos, sin estrategia de palabras clave locales | Medio |

## Competencia por la palabra "rdmd"

"RDMD" ya lo usan: una empresa de datos médicos en San Francisco (con prensa y financiamiento) y la herramienta `rdmd` del lenguaje D (documentación de Oracle/dlang). Ganar la búsqueda "rdmd" sola es posible pero lento. "RDMD Co", "RDMD & Co" y "RDMD automatización" se ganan rápido con las bases técnicas.

## Plan

### Fase 1: técnica (1 día, código)
1. `src/app/robots.ts` con sitemap declarado.
2. `src/app/sitemap.ts` con las 3 versiones de idioma de cada página y artículo (con `alternates.languages`).
3. Raíz `/`: que los bots reciban Español (o redirección 301/308 a `/es`), y x-default coherente.
4. JSON-LD: `Organization` + `ProfessionalService`/`LocalBusiness` (nombre "RDMD & Co.", alternateName "RDMD", país DO, áreas servidas, logo, redes `sameAs`), `Service` en cada servicio, `Article` en el blog, `FAQPage` en el FAQ, `BreadcrumbList`.
5. Open Graph + imagen OG 1200x630 por idioma.
7. Title y description de la home con marca + intención: ej. "RDMD & Co. | Optimización de procesos en República Dominicana".

### Fase 2: fuera del sitio (Luis, 1 hora)
1. Google Search Console: verificar dominio (registro TXT en DNS), enviar sitemap, pedir indexación.
2. Google Business Profile como negocio de servicios en RD (clave para "automatización ... cerca de mí" y el mapa).
3. Mismo nombre, web y descripción en Instagram, LinkedIn, Facebook, directorios RD (Páginas Amarillas DO, Clutch, GoodFirms). Todos enlazan a rdmdco.com.

### Fase 3: contenido para búsquedas de dueños de negocio
Páginas de aterrizaje en `/es` (una intención por página):
- Automatización de procesos en República Dominicana
- Automatización para clínicas privadas (citas, recordatorios, WhatsApp, expedientes)
- Chatbot de WhatsApp para negocios en RD
- Digitalización de empresas / transformación digital para pymes en RD
- Automatizar facturación electrónica e-CF y reportes DGII (606/607) — tema con demanda real en 2026
- Automatizar atención al cliente, seguimiento de leads, reportes

Blog: 2 artículos al mes respondiendo preguntas reales ("¿cuánto cuesta automatizar...?", "cómo conectar WhatsApp con mi sistema", "qué procesos automatizar primero en una clínica"). La automatización semanal del blog ya existe: reorientar sus temas a esta lista.

### Medición
Search Console (impresiones y posición por consulta) + Vercel Analytics. Revisar a las 4 y 8 semanas.

## Hecho en v3.1 (2026-12-14, rama idiomas, sin publicar)
- `robots.txt` y `sitemap.xml` (63 URLs con hreflang; artículos solo en los idiomas traducidos).
- Raíz `/`: buscadores y vistas previas de redes van a `/es`; las personas siguen con la detección por país.
- JSON-LD: ProfessionalService + WebSite (layout), FAQPage (home), BlogPosting (artículos).
- Open Graph y Twitter card en todo el sitio; imagen 1200x630 por idioma (`[lang]/opengraph-image.tsx`); artículos usan su foto.
- Title y description de la home: "RDMD & Co. | Optimización de procesos en República Dominicana" (sin "IA": RDMD vende soluciones, no IA). La description ya no dice "agencias de marketing".
- hreflang de artículos sin traducir ya no apunta a /en y /pt (evitaba contenido duplicado).
