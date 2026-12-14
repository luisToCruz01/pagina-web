# Playbook — Artículo semanal automático del blog RDMD

> Este archivo es la instrucción completa para la routine semanal que escribe y
> publica un artículo nuevo en rdmdco.com cada lunes por la mañana.
> El agente que corre la routine NO tiene contexto previo: este playbook es
> autosuficiente. Léelo completo y ejecuta el flujo de principio a fin.
>
> Modo de publicación decidido por Luis (2026-06-09): **publica solo y avisa.**
> El artículo sale a producción sin revisión previa, y al final se notifica a
> Luis con el link para que lo revise después.
>
> **Actualizado 2026-12-14:** cliente nuevo (clínicas privadas, foco República
> Dominicana), portada tipográfica local en vez de Higgsfield, y cada artículo
> se publica en español, inglés y portugués.

---

## Objetivo

Cada lunes: escribir un artículo nuevo (voz RDMD), generar su portada, agregarlo
al blog en los tres idiomas, hacer push (Vercel publica solo), publicarlo como
novedad en Google Business y avisar a Luis.

---

## Contexto del proyecto

- Repo: `C:\Users\luisc\Downloads\Todo lo que hago en Claude Code\pagina-web`
- Artículos en español: `src/app/lib/blog-data.ts` (array `ARTICLES`)
- Traducciones: `src/app/lib/blog-data.en.ts` (`ARTICLES_EN`) y
  `src/app/lib/blog-data.pt.ts` (`ARTICLES_PT`), por slug. Un artículo sin
  traducción no aparece en /en ni en /pt.
- Portadas: `public/blog/<slug>.webp` (1600x900)
- El sitio tiene auto-deploy: cada push a `main` publica en rdmdco.com en ~2 min.
- Las URLs llevan idioma: `/es/blog/<slug>`, `/en/blog/<slug>`, `/pt/blog/<slug>`.

---

## Voz RDMD (no negociable)

- **Quién es RDMD & Co.:** empresa de optimización de procesos con base en
  República Dominicana. Slogan: "Soluciones prácticas para empresas."
  Especialidad: clínicas privadas (odontológicas, estética y dermatología,
  médicas y de especialistas, fisioterapia). También trabaja con otras industrias.
- **RDMD no vende IA.** Vende la solución al problema. La IA solo aparece como
  herramienta dentro de un caso concreto, nunca como el tema central ni como
  producto. Nada de "agencia de IA" ni "con IA" en títulos.
- **Lector:** dueño o director médico de una clínica privada en República
  Dominicana (la mayoría de los artículos), o dueño de una empresa pequeña o
  mediana. Su negocio ya funciona: el artículo le muestra cómo operar con más
  orden. Aspiracional, nunca de dolor.
- **Salud:** nunca prometer resultados clínicos ni hablar de diagnósticos o
  tratamientos. Se habla de la operación de la clínica, no de la medicina.
- Español neutro, natural para República Dominicana. Sin guiones tipográficos
  (— ni –). Sin emojis. Sin exclamaciones. Sin buzzwords (revolucionario,
  disruptivo, sinergia). Sin AI-tells (delve, aprovechar, robusto, en el
  panorama, cabe destacar, imagina un mundo donde).
- **Cifras:** no inventar estadísticas. Si no hay una fuente que se pueda
  nombrar, usar lenguaje cualitativo. El "Caso real" debe ser ilustrativo y
  realista, sin nombres de clientes.
- No usar "Casio", "reloj suizo" ni "15 horas a la semana".
- Longitud objetivo: 1.000 a 1.400 palabras.

---

## Flujo paso a paso

### 1. Ver qué ya existe
Lee `src/app/lib/blog-data.ts` y lista los `slug` y `title` ya publicados, para
no repetir tema.

### 2. Elegir el siguiente tema
Toma el primer tema del banco de abajo que NO tenga ya un artículo. Si todos
están usados, elige un ángulo nuevo sobre la operación de clínicas o de empresas
pequeñas en República Dominicana que no se solape con los existentes.

**Banco de temas (en orden de prioridad; salen de búsquedas reales en RD):**
1. Cómo reducir las ausencias de pacientes en tu clínica
2. Recordatorios de citas por WhatsApp: cómo funcionan y qué decir en el mensaje
3. Qué debe tener el sistema de una clínica dental, más allá de la agenda
4. Chatbot de WhatsApp para negocios: qué puede hacer, qué no y de qué depende el precio
5. Facturación electrónica e-CF: cómo dejar de facturar dos veces
6. Cómo digitalizar tu negocio paso a paso, empezando por un solo proceso
7. Clínicas estéticas: cómo responder cada mensaje de Instagram y WhatsApp sin vivir pegado al teléfono
8. Fisioterapia: cómo lograr que los pacientes completen su plan de sesiones
9. WhatsApp Business o la vía oficial para empresas: cuál necesita tu negocio
10. Cinco señales de que tu clínica necesita un sistema, no más personal
11. Reportes 606 y 607: qué parte se puede preparar sola
12. Cómo cuidar los datos de tus pacientes cuando ordenas la operación

**Página de solución relacionada** (mencionarla en el último párrafo, como texto,
porque los bloques no llevan enlaces): recordatorios y ausencias →
"Recordatorios de citas por WhatsApp"; dental → "Sistema para clínicas
dentales"; estética → "Sistema para clínicas estéticas"; fisioterapia →
"Sistema para centros de fisioterapia"; chatbot y WhatsApp → "Chatbot de
WhatsApp para negocios"; digitalización → "Automatización de procesos
administrativos"; e-CF y 606/607 → "Facturación electrónica e-CF".

### 3. Escribir el artículo
Sigue exactamente la estructura del tipo `Article` en blog-data.ts:
- `slug`: kebab-case, descriptivo, sin acentos
- `category`: una de "Clínicas", "Procesos", "Automatización", "Casos de éxito"
- `title`, `excerpt` (1 frase), `author`: "Editorial RDMD"
- `dateISO` y `dateLabel`: la fecha del lunes en curso (el dateLabel en formato "DD de mes, AAAA")
- `readingTime`: "X min de lectura" (estimar ~200 palabras/min)
- `image`: `"/blog/<slug>.webp"`; `imageAlt`: describe la portada, por ejemplo
  `Portada tipográfica: <título>`
- `hook`: 1-2 frases que enganchan, una pregunta o contraste
- `blocks`: 4-6 secciones `h2` (con `id` único en kebab-case), párrafos `p`, al
  menos una `list`, un `callout` (caso ilustrativo titulado "Caso real") y un
  `stat` (dato grande; sin cifras inventadas: puede ser un plazo, un paso o un
  hecho verificable). Mira los artículos existentes como molde exacto.
- `relatedSlugs`: 2 slugs de otros artículos existentes.

### 4. Generar la portada (local, sin costo)
Desde la carpeta del repo:
```
python scripts/blog-cover.py <slug> "<título>" "<categoría>"
```
Sale `public/blog/<slug>.webp` (1600x900, estilo de la marca) y una copia
`public/blog/<slug>.jpg` para Google Business. Sube las dos. Ábrela y
revisa que el título se lea completo. Si el script falla por falta de internet
(fuentes de Google), reintenta una vez; si sigue fallando, no publiques y avisa.

### 5. Insertar el artículo en los tres idiomas
- Español: agrega el objeto al **inicio** del array `ARTICLES` en blog-data.ts.
- Inglés: agrega la traducción en `blog-data.en.ts` con la misma clave (slug).
  Campos: `category`, `title`, `excerpt`, `author` ("RDMD Editorial"),
  `dateLabel` ("Month D, YYYY"), `readingTime` ("X min read"), `imageAlt`,
  `hook`, `blocks` (mismos ids de h2). Copia el formato de las entradas
  existentes. Categorías en inglés: "Clinics", "Processes", "Automation",
  "Case studies".
- Portugués: igual en `blog-data.pt.ts` (`author`: "Editorial RDMD",
  `dateLabel` "D de mês de AAAA", `readingTime` "X min de leitura"). Categorías:
  "Clínicas", "Processos", "Automação", "Casos de sucesso".
- Las traducciones siguen las mismas reglas de voz.

### 6. Verificar y publicar
```
cd "C:\Users\luisc\Downloads\Todo lo que hago en Claude Code\pagina-web"
npx tsc --noEmit        # debe pasar sin errores
git add -A
git commit -m "blog: <titulo del articulo> (articulo semanal automatico)"
git push origin main
```
El push dispara el deploy de Vercel. Espera ~60-90s y verifica que las tres
respondan 200:
`curl -s -o /dev/null -w "%{http_code}" https://rdmdco.com/es/blog/<slug>`
(y lo mismo con `/en/` y `/pt/`).

### 7. Publicar la novedad en Google Business (vía Metricool)
El perfil de Google Business de RDMD & Co. está conectado a Metricool (marca
`blogId` 7475180; confírmalo con `getBrandSettings`: debe aparecer Google
Business en las redes de la marca).
1. Llama `createScheduledPost` del MCP de Metricool con:
   - `blogId`: "7475180"
   - `date`: ahora + 15 minutos en la zona horaria de la marca (`getBrandSettings`,
     hoy `America/Chicago`). Calcúlala con Python, no con `TZ=... date` (en Git Bash
     de Windows esa variable no funciona y da la hora UTC):
     `python -c "from datetime import datetime,timedelta;from zoneinfo import ZoneInfo;print((datetime.now(ZoneInfo('America/Chicago'))+timedelta(minutes=15)).isoformat(timespec='seconds'))"`
     Usa ese mismo valor en `publicationDate.dateTime` (sin el desfase) con
     `timezone` = la de la marca.
   - `info`: `providers` = `[{"network":"gmb"}]`, `gmbData` = `{"type":"publication"}`,
     `autoPublish` = true, `media` = `["https://rdmdco.com/blog/<slug>.jpg"]` (JPG: Google Business no acepta webp), y
     `text` (máximo 1500 caracteres, voz RDMD, sin emojis ni exclamaciones):
     2 o 3 frases que resumen el artículo y cierran con
     `Lee el artículo completo en rdmdco.com/es/blog/<slug>`
2. Si Metricool responde con error (Google Business no conectado, plan sin
   acceso, etc.), NO reintentes en bucle: manda un recordatorio a Luis con
   `PushNotification` (status "proactive"), por ejemplo:
   `Publica en Google Business el articulo nuevo: rdmdco.com/es/blog/<slug> (Metricool fallo)`
   e incluye el texto preparado en el mensaje de cierre para que lo pegue a mano
   en business.google.com > Publicaciones > Agregar novedad, con la portada.

### 8. Avisar a Luis
Manda un mensaje de cierre con: título del artículo, link
`https://rdmdco.com/es/blog/<slug>`, una línea de qué trata y si la novedad de
Google Business quedó programada (con el `plannerUrl` de Metricool) o no. Recordar que él
revisa después y si algo está mal, se corrige.

---

## Reglas de seguridad

- Si `tsc` falla, NO hagas push. Corrige el error primero. Si no se puede,
  revierte los cambios y avisa a Luis que el artículo de esta semana no salió.
- Solo toca `blog-data.ts`, `blog-data.en.ts`, `blog-data.pt.ts` y `public/blog/`.
  No modifiques otros archivos del sitio.
- Un artículo por ejecución. No publiques varios.
