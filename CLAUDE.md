@AGENTS.md

# Reglas operativas — pagina-web (RDMD & Co.)

## Regla #1 — Revisar TODAS las skills disponibles antes de actuar

Antes de **responder, sugerir, o modificar** cualquier cosa en este chat, releer la lista de skills disponibles (aparece en `<system-reminder>` de cada turno) y evaluar cuáles aplican.

**Por qué:** En sesiones largas pierdo de vista qué tengo a mano y termino construyendo desde cero algo que ya está resuelto por una skill. A Luis le ha pasado varias veces que tuvo que recordarme. No debe pasar más.

**Cómo aplicarlo:**
- Pedido nuevo → escanear skills, listar las que apliquen, invocar las que sumen valor real
- Decisión de UI → `ui-ux-pro-max`, `design-ui-designer`
- Decisión de arquitectura/CSS → `design-ux-architect`
- Decisión de UX/comportamiento usuario → `design-ux-researcher`
- Decisión de backend/API → `engineering-backend-architect`
- Tokens / sistema de diseño → `design-system`
- Componentes shadcn/Tailwind → `ui-styling`

## Skills clave de este proyecto

### Diseño & UX (tier 1 — invocar siempre que aplique)

| Skill | Para qué |
|-------|----------|
| `ui-ux-pro-max` | Design intelligence con BM25 sobre 14 CSVs (estilos, paletas, fuentes, landing patterns, ux-guidelines, ui-reasoning). Generador de design system. |
| `design-ui-designer` | Specs visuales pixel-perfect, sistema de componentes |
| `design-ux-architect` | Arquitectura CSS, fundaciones técnicas, guía de implementación |
| `design-ux-researcher` | Análisis de comportamiento del usuario, usabilidad, decisiones data-driven |
| `design-system` | Tokens primitive → semantic → component |

### Polish y taste (instaladas Mayo 2026)

| Skill | Para qué |
|-------|----------|
| `emil-design-eng` | Filosofía Emil Kowalski (sonner, vaul). Polish, microinteracciones, decisiones de animación, los detalles invisibles que hacen que el software se sienta bien. |
| `impeccable` | Audit/redesign de UI. Visual hierarchy, IA, cognitive load, anti-patterns, theming. Usar para auditar después de construir. |
| `high-end-visual-design` | Bloquea defaults baratos. Define fonts, spacing, shadows, cards, animations que se ven "expensive". |
| `gpt-taste` | AIDA strict + GSAP ScrollTriggers, editorial typography wide, gapless bento grids. Layout variance via Python randomization. |
| `design-taste-frontend` | Senior UI/UX engineer con métricas estrictas, hardware acceleration, design engineering balanceado. |
| `minimalist-ui` | Editorial-style monochrome, typographic contrast, flat bento, no gradients ni shadows pesados. |
| `redesign-existing-projects` | Audita y eleva sitios existentes a nivel premium. Funciona con cualquier framework. |
| `industrial-brutalist-ui` | Swiss + military terminal. Para si queremos romper hacia un lado más crudo y editorial. |
| `stitch-design-taste` | Genera DESIGN.md anti-genérico para coding agents. |
| `brandkit` | Brand-kit boards, identity decks, mockups premium. Para cuando hagamos brand assets extendidos. |

### Imagen & assets

| Skill | Para qué |
|-------|----------|
| `imagegen-frontend-web` | Una imagen por sección de landing, composición variada, paleta consistente. Para references previas a build. |
| `imagegen-frontend-mobile` | Mobile screens en mockup de iPhone. |
| `image-to-code` | Genera design refs y los traduce a código. |

### Engineering (cuando aplique)

| Skill | Para qué |
|-------|----------|
| `engineering-backend-architect` | APIs, server-side, integraciones (form contacto, webhooks). En esta landing probablemente no aplica — Cal.com cubre la captura. |
| `ui-styling` | shadcn/ui sobre Radix + Tailwind |
| `brand` | Voz, copy, consistencia |
| `design` | Logo, CIP, identity completa |
| `full-output-enforcement` | Anti-truncation. Útil cuando pida outputs largos completos. |

## Stack actual

- Next.js 16.2.5 + Turbopack + App Router + TypeScript
- Tailwind v4 — `@theme` dentro de [globals.css](src/app/globals.css), NO existe `tailwind.config.js`
- Motion — usar `motion/react-client` para animaciones dentro de Server Components
- Fuentes vía `next/font/google` (Cormorant Garamond + DM Sans)

### Brand tokens activos en Tailwind
```
bg-rdmd-bg      #0A0A0A   (fondo)
text-rdmd-text  #F5F0E8   (texto principal, hueso)
text-rdmd-gold  #C8973B   (acento dorado)
font-display              (Cormorant Garamond)
font-sans                 (DM Sans)
```

## Posicionamiento del negocio

**RDMD & Co.** es una empresa de **automatización IA para empresas**, **especializada en agencias de marketing**. La especialización es un argumento de credibilidad (acumulamos casos del sector), NO una restricción de TAM. Cualquier empresa con procesos manuales repetitivos cabe.

## Cliente target — "Carlos"

**Carlos = fundador de agencia o empresa pequeña** (3-10 personas) en MX/CO/AR. La agencia de marketing es el caso prototípico (la especialización), pero el copy general no segmenta. Factura $800K–$3M MXN/año. Quiere escalar sin contratar más gente. Estética old money, confianza tranquila, no guru.

**Copy:** español, sin guiones tipográficos, sin emojis, sin exclamaciones, sin promesas vacías. Tono directo y específico.

## Decisiones de la landing (vs sitio actual rdmdco.com en Lovable)

Aplican estas decisiones de Luis (2026-05-06):

1. **Hero amplio a empresas, especialización visible en Trust.** El headline usa "tu empresa" para no cerrar TAM. La especialización en agencias de marketing aparece explícita en el párrafo de Trust ("operando para empresas en LATAM, especializados en agencias de marketing") y como detalle SEO en metadata.
2. **Precios:** mantener los **6 productos llave en mano con precio fijo** ($397–$997). Quitar los 3 tiers de retainer ($497/$997/custom) — no van con marca premium. El retainer se descubre en la conversación post-diagnóstico, no en pricing tiers tipo SaaS.
3. **Testimoniales del sitio actual son placeholder.** En la V1 de la nueva landing **NO se reusan testimoniales fake**. Se reemplaza esa sección con:
   - "Por qué confiar en RDMD" — narrativa breve del fundador (Luis) y filosofía de trabajo
   - Resultados típicos de cada producto llave en mano (sin nombres falsos)
   - Cuando Luis tenga testimoniales reales, se reactiva la sección.

**Captura de leads (desde v3.20):** todos los CTAs principales llevan al formulario `/diagnostico` (ver sección "Formulario de diagnóstico"). Cal.com ya no se usa en botones. Secondary: WhatsApp `wa.me/18299056168`.

## Anti-patrones — NUNCA hacer

- Colores neón brillantes
- Animaciones agresivas o rápidas (>400ms para transiciones de UI)
- Emojis como iconos (usar SVG: Heroicons, Lucide)
- Gradientes morado/rosa de "AI bro"
- Toggle de dark mode (la marca es dark por defecto, light no existe)
- Decoración sin función
- Stock photos genéricas
- Buzzwords ("revolucionario", "disruptivo", "synergy")

## Antes de cada feature visual

1. Consultar `ui-ux-pro-max` con la pregunta concreta
2. Validar contra anti-patrones
3. Implementar con tokens, no valores hardcoded
4. Verificar contraste WCAG AA mínimo
5. Probar en breakpoints 375 / 768 / 1024 / 1440

---

## Sistema de versionado del proyecto (OBLIGATORIO)

Cada modificación a la página web genera una nueva versión vía **git tags** dentro del repo `pagina-web/`. Esto permite que Luis pueda decir "vuelve a vX.Y" y restaurar ese estado exacto.

### Convención de versiones

- **vMAJOR.MINOR**, ejemplo: `v1.0`, `v1.1`, `v1.2`, `v2.0`
- **MINOR (+0.1)** — ajustes, mejoras, fixes, copy, polish, nuevas micro-secciones. Default.
- **MAJOR (+1.0)** — refactor estructural grande, reposicionamiento de marca, rediseño completo, cambio de stack. Confirmar con Luis antes.
- **No se salta números.** Después de v1.3 viene v1.4, no v1.5.

### Flujo OBLIGATORIO después de CADA modificación

```bash
cd "C:\Users\luisc\Downloads\Todo lo que hago en Claude Code\pagina-web"
git add .
git commit -m "vX.Y — descripción concisa del cambio"
git tag -a vX.Y -m "vX.Y — descripción"
```

Después, en la última línea de la respuesta a Luis, terminar SIEMPRE con:

```
**Versión actual: vX.Y**
```

Sin excepciones. Si hago varios commits en una sola respuesta, agrupo en una sola versión final (no creo v1.1, v1.2, v1.3 en el mismo turno — sería v1.1 final).

### Restaurar una versión anterior

Cuando Luis diga "vuelve a vX.Y" o "restaura vX.Y":

1. **Primero** crear tag de respaldo del estado actual: `git tag -a vCURRENT-backup-$(date +%Y%m%d-%H%M%S) -m "respaldo antes de restaurar a vX.Y"`. Esto evita pérdida de trabajo si Luis se arrepiente.
2. **Después** preguntar a Luis qué quiere exactamente:
   - **Reset duro:** `git reset --hard vX.Y` — borra todo lo posterior, deja main apuntando a vX.Y. Irreversible salvo por el tag de respaldo.
   - **Branch desde vX.Y:** `git checkout -b experimento-desde-vX.Y vX.Y` — preserva todo, crea rama nueva para iterar desde ese punto.
3. **No ejecutar reset --hard sin confirmación explícita** del usuario en el chat. Aplica la regla del CLAUDE.md global de Luis para acciones destructivas.

### Listar versiones

`git tag -l` muestra todas. `git log --oneline --decorate` muestra historia con tags inline.

### Inspeccionar una versión sin restaurarla

`git show vX.Y` para ver el commit. `git checkout vX.Y -- ruta/archivo.tsx` para extraer un archivo de esa versión sin afectar el resto.

### Estado actual del repo

- **Branch:** `main`
- **Identidad git local:** luiscruz1029384756@gmail.com / Luis Cruz (configurada solo para este repo, no global)
- **Tags activos:** `git tag -l` para verlos en cualquier momento
- **Remoto GitHub:** `https://github.com/luisToCruz01/pagina-web` (privado). `git push` para subir.

---

## Producción — DESPLEGADO Y LIVE (2026-05-21)

**rdmdco.com sirve este sitio Next.js.** Reemplazó al sitio viejo de Cloudflare Pages.

- **Hosting:** Vercel, proyecto `rdmd` (team `rdmd-projects`). Auto-deploy on push a `main`.
- **URL temporal Vercel:** `https://rdmd-beta.vercel.app`
- **Dominio producción:** `https://rdmdco.com` (apex) — HTTP 200, SSL Vercel automático.
- **www:** `https://www.rdmdco.com` → redirect 307 → `rdmdco.com`.

### DNS — OJO: el authoritative es CLOUDFLARE, no Namecheap

`rdmdco.com` usa nameservers de Cloudflare (`jaime.ns.cloudflare.com` / `isabel.ns.cloudflare.com`).
**Editar DNS SIEMPRE en Cloudflare**, NO en Namecheap (el panel de Namecheap deja "editar" pero esos cambios son invisibles para internet — eso costó 2 semanas de un dominio que no levantaba).

- Cloudflare account: `Luiscruz1029384756@gmail.com`, account id `d95300cb7478d43acf868b09ac783c46`
- Records relevantes (todos **DNS only**, gris, no proxied — Vercel maneja su propio SSL):
  - `rdmdco.com` → A → `76.76.21.21`
  - `www.rdmdco.com` → CNAME → `cname.vercel-dns.com` (Vercel hace el redirect 307 a apex)
  - `app.rdmdco.com` → A → `76.76.21.21` (dashboard atención, ya existía)
- El sitio viejo sigue existiendo en `rdmdco.pages.dev` (Cloudflare Pages) pero desconectado del dominio. Reversible.

### Analytics — ELU instalado (2026-05-21)

ELU Analytics SDK (https://elu.dev) embebido en `src/app/layout.tsx` (`<Script>` afterInteractive, key pública `elu_pk_live_D1ZYRDeC6K5iRcZNakMgMAowdx`). Graba sesiones, detecta fricción UX, y vía su MCP server (configurado en Claude Desktop/Cursor/Windsurf/VS Code) puede abrir PRs con fixes en el repo de GitHub. Internamente usa PostHog. Identity (`window.elu.identify`) NO cableado porque la landing no tiene auth.

---

## Idiomas (es / en / pt) — desde idiomas-v1 (2026-12-12)

- **Rutas con prefijo:** todas las páginas viven en `src/app/[lang]/...` y se sirven como `/es/...`, `/en/...`, `/pt/...`. Los slugs (`/servicios/arquitectura`, `/blog/<slug>`) son iguales en los tres idiomas.
- **Detección:** `src/proxy.ts` (en Next 16 el middleware se llama `proxy`). Si la ruta no trae idioma, redirige en este orden: cookie `NEXT_LOCALE` (último idioma visitado) > país (`x-vercel-ip-country`: US/CA → en, BR → pt, resto de América → es) > `Accept-Language` > es. Lógica en `src/app/lib/i18n.ts`.
- **Selector:** `components/ui/LanguageSwitcher.tsx` (globo en la barra; fila de idiomas en el menú móvil). Visitar una ruta con prefijo guarda la cookie.
- **Textos de componentes:** cada componente tiene su objeto `COPY: Copy<...>` con `es`, `en` y `pt`, y lee el idioma con `useLang()` (`components/ui/LangProvider.tsx`). Páginas de servidor: `asLocale((await params).lang)`.
- **Enlaces internos:** siempre con `localeHref(lang, "/ruta")`. Un `href="/blog"` sin prefijo funciona (el proxy redirige) pero agrega un salto.
- **Datos:** `services-data.en.ts` / `.pt.ts` (getters `getServices`, `getService(slug, lang)`), y traducciones dentro de `cases-data.ts`, `solutions-data.ts` y `sectors-data.ts`.
- **Blog:** `blog-data.ts` sigue en español y con el mismo formato (lo usa la automatización semanal). Traducciones por slug en `blog-data.en.ts` / `blog-data.pt.ts`; getters en `blog-i18n.ts`. En en/pt solo se listan artículos traducidos; un artículo sin traducir se ve en español si alguien llega por enlace. **Cada artículo nuevo hay que traducirlo** para que aparezca en inglés y portugués.

---

## SEO (desde v3.1, 2026-12-14)

- `src/app/robots.ts` y `src/app/sitemap.ts` (sitemap con hreflang; los artículos solo listan los idiomas traducidos vía `articleLocales`). Páginas o servicios nuevos: si salen de `SERVICE_SLUGS` / `SECTOR_SLUGS` / `ARTICLES` entran solos; una página nueva fija hay que agregarla a la lista de `sitemap.ts`.
- JSON-LD: datos de la empresa en `src/app/lib/seo.ts` (layout), FAQPage en la home (textos en `lib/faq-data.ts`, compartidos con el componente Faq), BlogPosting en cada artículo.
- Open Graph: imagen generada en `src/app/[lang]/opengraph-image.tsx`; los artículos usan su foto.
- `src/proxy.ts`: los bots (`isBot` en `i18n.ts`) reciben `/es` en la raíz; no quitarlo, Googlebot rastrea desde US y sin esto indexaría la raíz en inglés.
- Auditoría y plan completo: `SEO-AUDITORIA-2026-12-14.md`.

- `public/llms.txt` (desde v3.6): resumen para IA (ChatGPT, Perplexity, etc.) de quién es RDMD & Co., servicios, especialidad y páginas. Actualizarlo si cambian servicios, especialidad o se agregan páginas importantes.

## Páginas de solución (desde v3.10, 2026-12-14)

- Ruta `src/app/[lang]/soluciones/[slug]`, datos en `src/app/lib/landings-data.ts` (es/en/pt, mismos slugs). Usan `SectorTemplate` con preguntas frecuentes (campo `faqs`) y JSON-LD Service + FAQPage.
- 7 páginas: recordatorios de citas por WhatsApp, sistema para clínicas dentales / estéticas / fisioterapia, chatbot de WhatsApp, procesos administrativos, facturación electrónica e-CF (RDMD no es proveedor certificado: integra con el que use el cliente).
- Menú: apartado "Clínicas" y tres enlaces extra en "Servicios" (`Nav.tsx`, `CLINIC_PATHS` / `SOLUTION_PATHS`). Página nueva: agregarla en `landings-data.ts`; el sitemap la toma sola. Actualizar `public/llms.txt`.
- Blog: portada tipográfica con `scripts/blog-cover.py`; playbook en `BLOG-AUTOMATION.md` (tarea `blog-rdmd-semanal`, lunes 9:00).

## Chatbot del sitio (desde v3.17, 2026-12-15)

- Widget `components/ui/ChatWidget.tsx`, montado en `[lang]/layout.tsx` (no se cierra al navegar). Desde v3.21, en la primera media pantalla se ve solo el ícono (pegado a la derecha) para no tapar "Conoce RDMD" del hero en 1280x800; al bajar aparece "Pregúntanos". Ruta `src/app/api/chat/route.ts`.
- Base de conocimiento: `lib/chat-knowledge.ts`, armada con los mismos datos de la página (servicios, soluciones, sectores, sistemas, casos, FAQ, blog). Página nueva con datos propios: sumarla ahí. El bot solo puede llevar a rutas que estén en esa lista.
- Modelo (desde v3.18): Gemini gratis por su API compatible con OpenAI. Variables en Vercel y `.env.local`: `LLM_API_KEY` (clave de aistudio.google.com/apikey; las claves nuevas empiezan con `AQ.`, no `AIza`), `LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai`, `LLM_MODEL=gemini-3.5-flash-lite,gemini-2.5-flash,gemini-3.1-flash-lite` (lista de respaldo: si uno falla o tarda más de 20 s, prueba el siguiente).
- Verificado 2026-12-15 en el plan gratis: `gemini-3.8-flash` y `gemini-3.5-flash` dan 503 "high demand" o se cuelgan; `gemini-2.5-flash-lite` falla. Los tres de la lista responden entre 1 y 10 s. Sin clave responde con un mensaje de respaldo que manda a WhatsApp.
- **Verificado 2026-12-15:** la API de Ollama cloud devuelve 402 "Add usage credits" con la cuenta de Luis en todos los modelos (el uso gratis no alcanza o no cubre la API). Groq gratis tampoco sirve: el prompt pesa unos 12,500 tokens y su límite gratis con gpt-oss-120b es 8,000 tokens por minuto. Alternativa gratis que sí cabe: Gemini por su API compatible con OpenAI (`LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai`, `LLM_MODEL=gemini-2.5-flash`).
- Conversaciones: Airtable base RDMD CRM, tabla `Chatbot Web` (`tblEhIg8PPkH7j9Qx`), una fila por visitante (id en localStorage 7 días), upsert por `Sesion`. Usa el mismo `AIRTABLE_TOKEN` del newsletter.
- Aviso por Telegram (v3.23): cada mensaje del visitante llega a Luis por el mismo bot y chat del diagnóstico (`TELEGRAM_DIAG_BOT_TOKEN` / `TELEGRAM_DIAG_CHAT_ID`), con la pregunta, la respuesta del bot, la sección a la que lo llevó y `#xxxxxx` (primeros 6 caracteres de `Sesion`) para agrupar la conversación. Sin esas variables (local) no avisa.
- En Vercel (producción) `LLM_API_KEY` y `GOOGLE_API` tienen la misma clave de Google. El código lee `LLM_API_KEY` primero: si se cambia la clave, cambiar esa. Verificado 2026-12-15: un `LLM_API_KEY` viejo con la clave de Ollama hacía que Google respondiera 400 "Please pass a valid API key".
- Variables de entorno y firewall de Vercel: el MCP de Vercel da 403/404, pero la CLI sí funciona (sesión iniciada 2026-12-15): `npx vercel --scope rdmd-projects env ls --project rdmd`, `printf 'valor' | npx vercel --scope rdmd-projects env add NOMBRE production --project rdmd --force --sensitive`, y para aplicar `npx vercel --scope rdmd-projects redeploy <url-del-deploy> --target production`.
- Anti-abuso (v3.19): solo acepta pedidos con Origin de rdmdco.com, previews `*.vercel.app` o localhost (403 si no); 8 mensajes por minuto y 40 por hora por IP; 60 llamadas al modelo por minuto en total por instancia; cuerpo máximo 40 KB; 600 caracteres por mensaje y 30 mensajes por conversación. Los contadores son en memoria por instancia: si algún día hace falta un límite global real, agregar una regla de rate limit en Vercel Firewall (dashboard, proyecto rdmd), porque el MCP de Vercel no tiene permiso de firewall ni de variables de entorno.

## Formulario de diagnóstico (desde v3.20, 2026-12-15)

- Página `src/app/[lang]/diagnostico`, componente `components/sections/DiagnosticForm.tsx`. Una pregunta por pantalla (8 preguntas + comentario opcional + contacto al final). Preguntas, opciones y reglas del servicio recomendado en `lib/diagnostico.ts` (es/en/pt); informe, Airtable, Telegram y reescritura en `lib/diagnostico-server.ts`.
- Todos los botones que antes iban a cal.com (hero, menú, casos de uso, FAQ, cierre, footer, servicios, sectores, artículos, sistemas, pestaña Estrategia de Expertise) van a `/diagnostico` con el texto "Haz tu diagnóstico gratis" / "Get your free assessment" / "Faça seu diagnóstico grátis" (footer: "Diagnóstico gratis"). Excepción desde v3.21: el botón "Conversemos" del menú (escritorio y móvil) va a WhatsApp `wa.me/18299056168`, pedido de Luis. `Solutions.tsx` no se usa en ninguna página y quedó con cal.com.
- Prefijo de WhatsApp: `GET /api/diagnostico` devuelve el país (`x-vercel-ip-country`); si no hay, es→DO, en→US, pt→BR. El visitante puede elegir cualquier país. Validación con `libphonenumber-js` en cliente y servidor; se guarda en E.164.
- `POST /api/diagnostico`: mismo filtro de Origin que el chatbot, campo trampa `website`, 5 envíos por hora por IP. Guarda en Airtable base RDMD CRM, tabla `Diagnosticos` (`tbl7FKGYaz8GbHQSG`), y manda a Luis por Telegram dos mensajes: las respuestas y el informe (en el idioma del cliente) con botón que abre WhatsApp del cliente con el informe ya escrito. No se le muestra el informe al cliente: Luis lo envía personalmente.
- Bot de Telegram: webhook `POST /api/telegram` en Vercel (funciona con la PC apagada). Luis responde al mensaje del informe con un cambio y el bot lo reescribe con Gemini (mismas variables `LLM_*` del chatbot) y manda la versión nueva; responder "enviado" marca `Estado = Enviado`. Solo obedece al chat `TELEGRAM_DIAG_CHAT_ID`; cualquiera que escriba `/start` recibe su chat id (para configurarlo).
- Variables en Vercel: `TELEGRAM_DIAG_BOT_TOKEN`, `TELEGRAM_DIAG_CHAT_ID`, `TELEGRAM_DIAG_SECRET` (+ las de Airtable y LLM que ya existen; `AIRTABLE_DIAGNOSTICO_TABLE` es opcional). Activar el webhook una vez: `https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://rdmdco.com/api/telegram&secret_token=<SECRETO>&allowed_updates=["message"]`.
- Es un bot propio, no `@rdmd_atencion_bot`: ese tiene su webhook apuntando al sistema de atención y cambiarlo lo rompería.
