/**
 * Páginas de solución para búsquedas concretas (fase de contenido SEO, 2026-12-14).
 * Se sirven en /[lang]/soluciones/[slug] con la misma plantilla de los sectores (SectorTemplate)
 * más preguntas frecuentes. Los slugs son iguales en los tres idiomas.
 *
 * Reglas de copy: sin guiones tipográficos, sin emojis, sin exclamaciones, sin cifras inventadas.
 * RDMD no vende IA: vende la solución. En páginas de clínicas, nunca prometer resultados clínicos.
 */

import type { Locale } from "./i18n";
import type { Sector } from "./sectors-data";

export type Landing = Sector & { faqs: { q: string; a: string }[] };

const ES: Landing[] = [
  {
    slug: "recordatorios-de-citas-whatsapp",
    eyebrow: "Clínicas privadas",
    title: "Recordatorios de citas por WhatsApp para clínicas",
    subtitle:
      "Tus pacientes reciben su recordatorio por WhatsApp, confirman o reagendan con un mensaje, y la recepción se entera a tiempo de quién no viene.",
    metaDescription:
      "Recordatorios automáticos de citas por WhatsApp para clínicas en República Dominicana: confirmación, reagendamiento y aviso a la recepción cuando un paciente no confirma.",
    intro:
      "La mayoría de las ausencias no son falta de interés: el paciente se olvidó o no pudo avisar. Un recordatorio a tiempo, por el canal que ya usa todos los días, resuelve buena parte de eso. Lo conectamos a tu agenda para que salga solo, sin que nadie de la recepción tenga que escribir uno por uno.",
    challenges: [
      { icon: "calendar-check", title: "Confirmar citas a mano", body: "Llamadas y mensajes uno por uno para confirmar la agenda del día siguiente, todos los días." },
      { icon: "users", title: "Huecos en la agenda", body: "El paciente que no llega deja un espacio que otro paciente pudo haber usado." },
      { icon: "message-square", title: "Cambios que llegan tarde", body: "Quien quiere reagendar escribe a última hora, o no escribe, y la recepción se entera cuando el paciente ya no llegó." },
    ],
    solutions: [
      { title: "Recordatorio automático", body: "Cada paciente recibe su recordatorio por WhatsApp antes de la cita, con su nombre, el día, la hora y el médico.", serviceSlug: "gestion-procesos" },
      { title: "Confirmar o reagendar con un mensaje", body: "El paciente responde para confirmar o pedir otro horario. La agenda se actualiza y la recepción solo atiende los casos que necesitan a una persona.", serviceSlug: "desarrollo-software" },
      { title: "Aviso a tiempo para llenar el espacio", body: "Si alguien no confirma o cancela, la recepción recibe el aviso con tiempo para ofrecer ese horario a otro paciente.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "1 mensaje", label: "le basta al paciente para confirmar o reagendar su cita" },
    faqs: [
      { q: "¿Funciona con la agenda que ya usamos?", a: "En la mayoría de los casos sí. Nos conectamos a la agenda que ya tienen, sea un sistema de la clínica, Google Calendar o una hoja de cálculo. Si la agenda vive en papel, la pasamos primero a un formato digital simple." },
      { q: "¿Se envía desde el número de la clínica?", a: "Sí. Los mensajes salen del WhatsApp de la clínica, conectado por la vía oficial de WhatsApp para empresas, para que el número no corra riesgo de bloqueo." },
      { q: "¿Cuánto tiempo antes se envía el recordatorio?", a: "Lo decides tú. Lo más común es un recordatorio el día anterior y otro unas horas antes. Se ajusta por tipo de cita o por médico." },
      { q: "¿Cuánto tarda en estar funcionando?", a: "Entre 3 y 15 días laborables, según cómo esté organizada la agenda hoy. El plazo exacto queda definido en el diagnóstico gratuito." },
    ],
  },
  {
    slug: "sistema-para-clinicas-dentales",
    eyebrow: "Clínicas dentales",
    title: "Sistema para clínicas dentales",
    subtitle:
      "Agenda, recordatorios, seguimiento de tratamientos y atención por WhatsApp para clínicas odontológicas, hechos a la medida de cómo ya trabaja tu clínica.",
    metaDescription:
      "Sistema para clínicas dentales en República Dominicana: agenda y recordatorios por WhatsApp, seguimiento de tratamientos por sesiones, cobros y reportes para el dueño.",
    intro:
      "Una clínica dental vive de tratamientos que toman varias citas: ortodoncia, implantes, endodoncias, limpiezas periódicas. Cada paciente que no vuelve a su siguiente sesión es un tratamiento a medias. No te vendemos un programa genérico: ordenamos tu operación y la conectamos con lo que ya usas, para que la agenda, los recordatorios y el seguimiento corran solos.",
    challenges: [
      { icon: "refresh-cw", title: "Tratamientos que se quedan a medias", body: "El paciente de ortodoncia que no agenda su control, o la limpieza de cada seis meses que nadie le recordó." },
      { icon: "calendar-check", title: "Una agenda que se confirma a mano", body: "La recepción pasa parte del día confirmando citas por llamada o mensaje." },
      { icon: "file-text", title: "Cobros y ARS sin un cuadre claro", body: "Abonos por tratamiento, pagos parciales y autorizaciones de seguro que alguien concilia al final del día." },
    ],
    solutions: [
      { title: "Seguimiento por tratamiento", body: "Cada tratamiento tiene sus próximas citas. Si el paciente no agenda la siguiente, recibe un mensaje y la recepción lo ve en su lista.", serviceSlug: "gestion-procesos" },
      { title: "Agenda y recordatorios por WhatsApp", body: "Recordatorios automáticos con opción de confirmar o reagendar, y recordatorios de limpieza periódica sin que nadie lleve la cuenta.", serviceSlug: "desarrollo-software" },
      { title: "Reporte de la clínica para el dueño", body: "Citas, ausencias, tratamientos activos y cobros en un reporte claro que llega solo cada semana.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Cada sesión", label: "del tratamiento queda agendada y recordada, sin que la recepción lleve la cuenta a mano" },
    faqs: [
      { q: "¿Es un software que tenemos que aprender desde cero?", a: "No. Partimos de cómo trabaja hoy tu clínica y de las herramientas que ya usan. Lo que construimos se adapta a ese flujo y capacitamos a la recepción para usarlo." },
      { q: "¿Reemplaza nuestro programa de historias clínicas?", a: "No hace falta. Nos enfocamos en la operación: agenda, recordatorios, seguimiento, cobros y reportes. Si ya tienen un programa de historias clínicas, lo dejamos como está o lo conectamos cuando se puede." },
      { q: "¿Qué pasa con los datos de nuestros pacientes?", a: "Se manejan con confidencialidad. Usamos solo los datos necesarios para la operación, con acceso restringido al equipo de la clínica." },
      { q: "¿Cuánto cuesta?", a: "Depende del alcance. En el diagnóstico gratuito de 30 minutos vemos qué conviene resolver primero y te damos un precio cerrado y un plazo antes de empezar." },
    ],
  },
  {
    slug: "sistema-para-clinicas-esteticas",
    eyebrow: "Clínicas estéticas",
    title: "Sistema para clínicas estéticas y de dermatología",
    subtitle:
      "Respuesta inmediata a quien escribe por Instagram o WhatsApp, agenda y recordatorios automáticos, y seguimiento para que tus pacientes vuelvan.",
    metaDescription:
      "Sistema para clínicas estéticas y de dermatología en República Dominicana: respuesta a mensajes de Instagram y WhatsApp, agenda, recordatorios y seguimiento de pacientes.",
    intro:
      "En una clínica estética, buena parte de los pacientes nuevos llega por Instagram y WhatsApp, a cualquier hora, preguntando precios y disponibilidad. Quien responde primero suele quedarse con la cita. Organizamos esa entrada de mensajes, la conectamos con la agenda y damos seguimiento a cada paciente para que vuelva a su siguiente sesión.",
    challenges: [
      { icon: "message-square", title: "Mensajes que llegan a cualquier hora", body: "Preguntas por precios, promociones y disponibilidad que se acumulan de noche y en fin de semana." },
      { icon: "users", title: "Interesados que se enfrían", body: "Quien preguntó por un tratamiento y no recibió respuesta a tiempo termina agendando en otro lugar." },
      { icon: "refresh-cw", title: "Paquetes y sesiones sin seguimiento", body: "Tratamientos de varias sesiones donde el paciente deja de venir porque nadie le recordó la siguiente." },
    ],
    solutions: [
      { title: "Respuesta inmediata en Instagram y WhatsApp", body: "Las preguntas de siempre se responden al momento con la información real de tu clínica. Quien quiere agendar pasa a la agenda o a la recepción.", serviceSlug: "tecnologias-emergentes" },
      { title: "Agenda y recordatorios", body: "La cita queda en la agenda, el paciente recibe su recordatorio y confirma con un mensaje.", serviceSlug: "gestion-procesos" },
      { title: "Seguimiento de paquetes y sesiones", body: "Cada paquete lleva la cuenta de sus sesiones. Si el paciente no agenda la siguiente, recibe un mensaje a tiempo.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Cada mensaje", label: "de Instagram o WhatsApp recibe respuesta, aunque llegue de noche o en fin de semana" },
    faqs: [
      { q: "¿Las respuestas suenan a robot?", a: "No. Se escriben con el tono de tu clínica y con tu información real: tratamientos, precios que quieras publicar, horarios y ubicación. Lo que necesita criterio pasa a una persona." },
      { q: "¿Puede dar precios?", a: "Solo los que tú decidas. Muchas clínicas prefieren dar un rango o invitar a una evaluación; se configura como prefieras." },
      { q: "¿Sirve para promociones?", a: "Sí. Podemos avisar a tus pacientes de una promoción o de una fecha disponible, siempre a quienes aceptaron recibir mensajes." },
      { q: "¿Cuánto tarda en estar funcionando?", a: "Entre 3 y 15 días laborables, según lo que se resuelva primero. El plazo exacto queda definido en el diagnóstico gratuito." },
    ],
  },
  {
    slug: "sistema-para-fisioterapia",
    eyebrow: "Fisioterapia",
    title: "Sistema para centros de fisioterapia",
    subtitle:
      "Agenda de sesiones, recordatorios, seguimiento de planes de tratamiento y cobros por paquete para centros de fisioterapia y rehabilitación.",
    metaDescription:
      "Sistema para centros de fisioterapia en República Dominicana: agenda de sesiones, recordatorios por WhatsApp, seguimiento de planes de tratamiento y cobros por paquete.",
    intro:
      "Un plan de fisioterapia funciona cuando el paciente completa sus sesiones. En la práctica, la agenda cambia todo el tiempo, los paquetes se pagan por partes y los pacientes abandonan a mitad del plan sin que nadie lo note. Ordenamos esa operación para que cada plan se cumpla y la recepción no persiga a cada paciente.",
    challenges: [
      { icon: "calendar-check", title: "Una agenda que cambia todos los días", body: "Sesiones que se mueven, se cancelan o se repiten, administradas a mano entre varios terapeutas." },
      { icon: "refresh-cw", title: "Planes que se abandonan", body: "El paciente deja de venir a la sesión seis de diez y nadie lo nota hasta mucho después." },
      { icon: "file-text", title: "Paquetes y pagos parciales", body: "Llevar la cuenta de sesiones pagadas, usadas y pendientes de cada paciente." },
    ],
    solutions: [
      { title: "Agenda por terapeuta y recordatorios", body: "Cada sesión queda en la agenda del terapeuta correcto y el paciente recibe su recordatorio con opción de confirmar o reagendar.", serviceSlug: "gestion-procesos" },
      { title: "Seguimiento del plan", body: "Si un paciente falta o no agenda su siguiente sesión, recibe un mensaje y la recepción lo ve en su lista del día.", serviceSlug: "desarrollo-software" },
      { title: "Control de paquetes", body: "Sesiones pagadas, usadas y pendientes de cada paciente, siempre al día y en un reporte para el dueño.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Cada plan", label: "con sus sesiones agendadas, recordadas y controladas, sin hojas sueltas" },
    faqs: [
      { q: "¿Funciona con varios terapeutas?", a: "Sí. La agenda se organiza por terapeuta, sala o tipo de sesión, según cómo trabaje tu centro." },
      { q: "¿Puede llevar los paquetes de sesiones?", a: "Sí. Cada paquete registra cuántas sesiones se pagaron, cuántas se usaron y cuántas faltan." },
      { q: "¿Tenemos que cambiar las herramientas que ya usamos?", a: "No necesariamente. Partimos de lo que ya tienen y lo conectamos. Solo cambiamos algo si de verdad mejora la operación." },
      { q: "¿Cuánto cuesta?", a: "Depende del alcance. En el diagnóstico gratuito de 30 minutos definimos qué resolver primero, con precio cerrado y plazo." },
    ],
  },
  {
    slug: "chatbot-whatsapp-para-negocios",
    eyebrow: "WhatsApp para empresas",
    title: "Chatbot de WhatsApp para negocios",
    subtitle:
      "Tu WhatsApp responde las preguntas de siempre al momento, agenda, toma datos y pasa a una persona lo que necesita criterio. Con la información real de tu negocio.",
    metaDescription:
      "Chatbot de WhatsApp Business para negocios en República Dominicana: respuestas inmediatas, agenda, captura de datos y paso a una persona cuando hace falta.",
    intro:
      "Para muchos negocios, WhatsApp es el canal principal con sus clientes. También es donde más tiempo se va: las mismas preguntas todo el día, clientes que esperan respuesta y conversaciones que se pierden. Configuramos tu WhatsApp para que responda lo repetitivo al instante y tu equipo atienda lo que de verdad necesita a una persona.",
    challenges: [
      { icon: "message-square", title: "Las mismas preguntas todo el día", body: "Precios, horarios, ubicación, disponibilidad. Preguntas que alguien responde a mano decenas de veces." },
      { icon: "users", title: "Clientes que esperan", body: "Fuera de horario o en horas pico, el cliente escribe y no recibe respuesta a tiempo." },
      { icon: "git-merge", title: "Información que no llega a ningún lado", body: "Pedidos, citas y datos de clientes que se quedan en el chat y alguien tiene que copiar." },
    ],
    solutions: [
      { title: "Respuestas con tu información real", body: "Responde con lo que tu negocio ofrece, tus precios y tus políticas, en el tono de tu marca. No inventa: lo que no sabe, lo pasa a una persona.", serviceSlug: "tecnologias-emergentes" },
      { title: "Agenda, pedidos y datos", body: "Agenda citas, toma pedidos o registra los datos del cliente directo en tu sistema, hoja de cálculo o CRM.", serviceSlug: "desarrollo-software" },
      { title: "Paso a una persona", body: "Cuando la conversación necesita criterio, pasa a tu equipo con todo el contexto, sin que el cliente repita nada.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "24/7", label: "respuestas con la información real de tu negocio, y una persona cuando hace falta" },
    faqs: [
      { q: "¿Cuánto cuesta un chatbot de WhatsApp?", a: "Depende de lo que tenga que hacer: responder preguntas, agendar, tomar pedidos o conectarse a tus sistemas. Tenemos una versión con precio fijo en nuestros sistemas llave en mano, y para casos más grandes te damos precio cerrado en el diagnóstico." },
      { q: "¿Funciona con WhatsApp Business?", a: "Sí. Lo conectamos al número de tu negocio por la vía oficial de WhatsApp para empresas, para que el número no corra riesgo de bloqueo." },
      { q: "¿Y si un cliente pregunta algo que no sabe responder?", a: "Pasa la conversación a una persona de tu equipo con todo el contexto. Preferimos que diga no sé a que invente una respuesta." },
      { q: "¿Sirve para cualquier tipo de negocio?", a: "Para casi cualquiera que atienda clientes por WhatsApp: clínicas, servicios profesionales, tiendas, restaurantes, inmobiliarias. En el diagnóstico vemos si en tu caso vale la pena." },
    ],
  },
  {
    slug: "automatizacion-procesos-administrativos",
    eyebrow: "Procesos administrativos",
    title: "Automatización de procesos administrativos",
    subtitle:
      "Facturas, reportes, cobros, documentos y tareas repetitivas que hoy se hacen a mano, resueltos con soluciones prácticas para que tu equipo dedique su tiempo a lo que mueve el negocio.",
    metaDescription:
      "Automatización de procesos administrativos y digitalización de empresas en República Dominicana: reportes, cobros, documentos y tareas repetitivas resueltos con soluciones prácticas.",
    intro:
      "Digitalizar un negocio no empieza por comprar un programa: empieza por entender qué procesos consumen más tiempo y cuáles se pueden resolver. Revisamos cómo opera tu empresa, elegimos lo que conviene resolver primero y lo dejamos funcionando, conectado con las herramientas que ya usas.",
    challenges: [
      { icon: "file-text", title: "Datos que se copian a mano", body: "Información que pasa de correos, facturas o formularios a hojas de cálculo, una y otra vez." },
      { icon: "gauge", title: "Reportes que toman días", body: "Cada fin de mes alguien arma los mismos reportes juntando datos de varios lugares." },
      { icon: "git-merge", title: "Herramientas que no se hablan", body: "El sistema contable, el CRM, el correo y las hojas de cálculo, cada uno por su lado." },
    ],
    solutions: [
      { title: "Diagnóstico de procesos", body: "Mapeamos tus procesos, medimos cuánto tiempo consume cada uno y proponemos qué resolver primero, con plazo y precio claros.", serviceSlug: "gestion-procesos" },
      { title: "Automatización de tareas repetitivas", body: "Captura de datos, generación de documentos, recordatorios de cobro y reportes que se arman solos.", serviceSlug: "gestion-procesos" },
      { title: "Herramientas conectadas", body: "Integramos tus sistemas para que la información fluya sola entre ellos, sin copiar y pegar.", serviceSlug: "arquitectura" },
    ],
    stat: { value: "30 min", label: "de diagnóstico gratuito para encontrar qué proceso conviene resolver primero" },
    faqs: [
      { q: "¿Por dónde empiezo a digitalizar mi negocio?", a: "Por el proceso que más tiempo consume y que más se repite. En el diagnóstico gratuito lo identificamos contigo y te decimos si conviene resolverlo ahora." },
      { q: "¿Tengo que cambiar los programas que ya uso?", a: "Casi nunca. La mayoría de las veces conectamos lo que ya tienes. Solo proponemos cambiar algo si de verdad mejora la operación." },
      { q: "¿Mi empresa es muy pequeña para esto?", a: "No. Trabajamos sobre todo con empresas pequeñas y medianas, donde cada hora que se libera se nota." },
      { q: "¿Cuánto tarda un proyecto?", a: "Entre 3 y 15 días laborables, según el alcance. El plazo queda definido antes de empezar." },
    ],
  },
  {
    slug: "facturacion-electronica-dgii",
    eyebrow: "Facturación electrónica",
    title: "Integración de facturación electrónica e-CF con la DGII",
    subtitle:
      "Conectamos tu sistema con tu proveedor de facturación electrónica para que cada venta emita su e-CF sola, y automatizamos los reportes que pide la DGII.",
    metaDescription:
      "Integración de facturación electrónica e-CF en República Dominicana: conectamos tu sistema con tu proveedor certificado por la DGII y automatizamos la emisión y los reportes 606 y 607.",
    intro:
      "Con la Ley 32-23, emitir comprobantes fiscales electrónicos ya es parte de la operación de la mayoría de las empresas en República Dominicana. El reto suele estar en el día a día: que cada venta se facture sin digitar dos veces, que los datos cuadren y que los reportes salgan sin perseguir a nadie. No somos proveedor certificado de facturación electrónica: trabajamos con el que ya usas, o te ayudamos a elegir uno, y conectamos todo lo demás.",
    challenges: [
      { icon: "file-text", title: "Facturar dos veces", body: "La venta se registra en un sistema y la factura se emite a mano en otro, con el riesgo de errores." },
      { icon: "git-merge", title: "Sistemas que no se conectan", body: "El punto de venta, la agenda o el sistema contable no están conectados con el proveedor de facturación electrónica." },
      { icon: "gauge", title: "Reportes que se arman a mano", body: "Los reportes de compras y ventas se preparan cada mes juntando datos de varios lugares." },
    ],
    solutions: [
      { title: "Emisión automática del e-CF", body: "Conectamos tu sistema de ventas con tu proveedor de facturación electrónica para que cada venta emita su comprobante sin volver a digitarla.", serviceSlug: "arquitectura" },
      { title: "Datos que cuadran", body: "Validaciones antes de emitir y conciliación de lo facturado con lo cobrado, para detectar diferencias a tiempo.", serviceSlug: "gestion-procesos" },
      { title: "Reportes 606 y 607 preparados", body: "Preparamos los reportes de compras y ventas a partir de lo que ya está registrado, listos para que tu contador los revise y los envíe.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "606 y 607", label: "preparados a partir de lo que ya facturas, listos para revisar y enviar" },
    faqs: [
      { q: "¿Ustedes son proveedores de facturación electrónica?", a: "No. Los proveedores de servicios de facturación electrónica están certificados por la DGII. Nosotros conectamos tu operación con el proveedor que uses, para que la emisión y los reportes funcionen sin trabajo manual." },
      { q: "¿Funciona con el sistema que ya tengo?", a: "En la mayoría de los casos sí. Revisamos tu sistema de ventas, tu punto de venta o tu sistema contable y vemos cómo conectarlo con tu proveedor." },
      { q: "¿Reemplaza a mi contador?", a: "No. Le quita el trabajo de juntar datos y armar reportes a mano. La revisión y el criterio contable siguen siendo de tu contador." },
      { q: "¿Cuánto tarda?", a: "Depende de los sistemas que haya que conectar. En el diagnóstico gratuito te damos plazo y precio cerrado." },
    ],
  },
];

const EN: Landing[] = [
  {
    slug: "recordatorios-de-citas-whatsapp",
    eyebrow: "Private clinics",
    title: "WhatsApp appointment reminders for clinics",
    subtitle:
      "Your patients get their reminder on WhatsApp, confirm or reschedule with one message, and the front desk knows in time who is not coming.",
    metaDescription:
      "Automated WhatsApp appointment reminders for clinics: confirmation, rescheduling and an alert to the front desk when a patient does not confirm.",
    intro:
      "Most no-shows are not a lack of interest: the patient forgot or could not let you know. A timely reminder, on the channel they already use every day, solves much of that. We connect it to your schedule so it goes out on its own, without anyone at the front desk writing them one by one.",
    challenges: [
      { icon: "calendar-check", title: "Confirming appointments by hand", body: "Calls and messages one by one to confirm the next day's schedule, every day." },
      { icon: "users", title: "Gaps in the schedule", body: "The patient who does not show up leaves a slot another patient could have used." },
      { icon: "message-square", title: "Changes that arrive too late", body: "Whoever wants to reschedule writes at the last minute, or not at all, and the front desk finds out when the patient never arrives." },
    ],
    solutions: [
      { title: "Automatic reminder", body: "Every patient gets a WhatsApp reminder before the appointment, with their name, day, time and doctor.", serviceSlug: "gestion-procesos" },
      { title: "Confirm or reschedule with one message", body: "The patient replies to confirm or ask for another time. The schedule updates and the front desk only handles the cases that need a person.", serviceSlug: "desarrollo-software" },
      { title: "An alert in time to fill the slot", body: "If someone does not confirm or cancels, the front desk is alerted with enough time to offer that slot to another patient.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "1 message", label: "is all the patient needs to confirm or reschedule" },
    faqs: [
      { q: "Does it work with the schedule we already use?", a: "In most cases, yes. We connect to the schedule you already have, whether it is a clinic system, Google Calendar or a spreadsheet. If it lives on paper, we first move it to a simple digital format." },
      { q: "Is it sent from the clinic's number?", a: "Yes. Messages go out from the clinic's WhatsApp, connected through the official WhatsApp business channel, so the number is not at risk of being blocked." },
      { q: "How far in advance is the reminder sent?", a: "You decide. The most common setup is one reminder the day before and another a few hours before. It can be adjusted by appointment type or doctor." },
      { q: "How long until it is running?", a: "Between 3 and 15 business days, depending on how the schedule is organized today. The exact timeline is set in the free assessment." },
    ],
  },
  {
    slug: "sistema-para-clinicas-dentales",
    eyebrow: "Dental clinics",
    title: "System for dental clinics",
    subtitle:
      "Scheduling, reminders, treatment follow-up and WhatsApp service for dental clinics, built around how your clinic already works.",
    metaDescription:
      "System for dental clinics: WhatsApp scheduling and reminders, multi-session treatment follow-up, payments and reports for the owner.",
    intro:
      "A dental clinic runs on treatments that take several visits: orthodontics, implants, root canals, regular cleanings. Every patient who misses their next session is a treatment left halfway. We do not sell you generic software: we organize your operation and connect it to what you already use, so scheduling, reminders and follow-up run on their own.",
    challenges: [
      { icon: "refresh-cw", title: "Treatments left halfway", body: "The orthodontic patient who never books their checkup, or the six-month cleaning nobody reminded them about." },
      { icon: "calendar-check", title: "A schedule confirmed by hand", body: "The front desk spends part of the day confirming appointments by phone or message." },
      { icon: "file-text", title: "Payments and insurance without a clear close", body: "Treatment deposits, partial payments and insurance authorizations someone reconciles at the end of the day." },
    ],
    solutions: [
      { title: "Follow-up by treatment", body: "Every treatment has its next appointments. If the patient does not book the next one, they get a message and the front desk sees it on their list.", serviceSlug: "gestion-procesos" },
      { title: "WhatsApp scheduling and reminders", body: "Automatic reminders with the option to confirm or reschedule, and regular cleaning reminders without anyone keeping count.", serviceSlug: "desarrollo-software" },
      { title: "A clinic report for the owner", body: "Appointments, no-shows, active treatments and payments in a clear report that arrives on its own every week.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Every session", label: "of the treatment booked and reminded, without the front desk keeping count by hand" },
    faqs: [
      { q: "Is it software we have to learn from scratch?", a: "No. We start from how your clinic works today and the tools you already use. What we build fits that flow, and we train the front desk to use it." },
      { q: "Does it replace our clinical records software?", a: "It does not need to. We focus on operations: scheduling, reminders, follow-up, payments and reports. If you already have a clinical records program, we leave it as is or connect it when possible." },
      { q: "What happens with our patients' data?", a: "It is handled confidentially. We only use the data the operation needs, with access restricted to the clinic's team." },
      { q: "How much does it cost?", a: "It depends on the scope. In the free 30 minute assessment we see what is worth solving first and give you a fixed price and timeline before we start." },
    ],
  },
  {
    slug: "sistema-para-clinicas-esteticas",
    eyebrow: "Aesthetic clinics",
    title: "System for aesthetic and dermatology clinics",
    subtitle:
      "Instant replies to people who message you on Instagram or WhatsApp, automated scheduling and reminders, and follow-up so your patients come back.",
    metaDescription:
      "System for aesthetic and dermatology clinics: replies to Instagram and WhatsApp messages, scheduling, reminders and patient follow-up.",
    intro:
      "In an aesthetic clinic, many new patients arrive through Instagram and WhatsApp, at any hour, asking about prices and availability. Whoever answers first usually gets the appointment. We organize that flow of messages, connect it to the schedule and follow up with every patient so they come back for their next session.",
    challenges: [
      { icon: "message-square", title: "Messages at any hour", body: "Questions about prices, promotions and availability that pile up at night and on weekends." },
      { icon: "users", title: "Leads that go cold", body: "Someone who asked about a treatment and did not get a timely reply ends up booking somewhere else." },
      { icon: "refresh-cw", title: "Packages and sessions without follow-up", body: "Multi-session treatments where the patient stops coming because nobody reminded them of the next one." },
    ],
    solutions: [
      { title: "Instant replies on Instagram and WhatsApp", body: "The usual questions are answered right away with your clinic's real information. Whoever wants to book goes to the schedule or the front desk.", serviceSlug: "tecnologias-emergentes" },
      { title: "Scheduling and reminders", body: "The appointment goes on the schedule, the patient gets a reminder and confirms with one message.", serviceSlug: "gestion-procesos" },
      { title: "Package and session follow-up", body: "Every package keeps count of its sessions. If the patient does not book the next one, they get a message in time.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Every message", label: "on Instagram or WhatsApp gets a reply, even at night or on the weekend" },
    faqs: [
      { q: "Do the replies sound robotic?", a: "No. They are written in your clinic's tone and with your real information: treatments, the prices you choose to share, hours and location. Anything that needs judgment goes to a person." },
      { q: "Can it share prices?", a: "Only the ones you decide. Many clinics prefer to give a range or invite people to an evaluation; it is set up however you prefer." },
      { q: "Does it work for promotions?", a: "Yes. We can let your patients know about a promotion or an open date, always to people who agreed to receive messages." },
      { q: "How long until it is running?", a: "Between 3 and 15 business days, depending on what is solved first. The exact timeline is set in the free assessment." },
    ],
  },
  {
    slug: "sistema-para-fisioterapia",
    eyebrow: "Physical therapy",
    title: "System for physical therapy centers",
    subtitle:
      "Session scheduling, reminders, treatment plan follow-up and package payments for physical therapy and rehabilitation centers.",
    metaDescription:
      "System for physical therapy centers: session scheduling, WhatsApp reminders, treatment plan follow-up and package payments.",
    intro:
      "A physical therapy plan works when the patient completes their sessions. In practice, the schedule changes all the time, packages are paid in parts and patients drop out halfway without anyone noticing. We organize that operation so every plan is completed and the front desk does not have to chase every patient.",
    challenges: [
      { icon: "calendar-check", title: "A schedule that changes every day", body: "Sessions that move, get cancelled or repeat, managed by hand across several therapists." },
      { icon: "refresh-cw", title: "Plans that get abandoned", body: "The patient stops coming at session six of ten and nobody notices until much later." },
      { icon: "file-text", title: "Packages and partial payments", body: "Keeping count of every patient's paid, used and remaining sessions." },
    ],
    solutions: [
      { title: "Scheduling by therapist and reminders", body: "Every session goes on the right therapist's schedule and the patient gets a reminder with the option to confirm or reschedule.", serviceSlug: "gestion-procesos" },
      { title: "Plan follow-up", body: "If a patient misses a session or does not book the next one, they get a message and the front desk sees it on the day's list.", serviceSlug: "desarrollo-software" },
      { title: "Package tracking", body: "Every patient's paid, used and remaining sessions, always up to date and in a report for the owner.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Every plan", label: "with its sessions scheduled, reminded and tracked, without loose sheets" },
    faqs: [
      { q: "Does it work with several therapists?", a: "Yes. The schedule is organized by therapist, room or session type, depending on how your center works." },
      { q: "Can it track session packages?", a: "Yes. Every package records how many sessions were paid, how many were used and how many remain." },
      { q: "Do we have to change the tools we already use?", a: "Not necessarily. We start from what you have and connect it. We only change something if it truly improves the operation." },
      { q: "How much does it cost?", a: "It depends on the scope. In the free 30 minute assessment we define what to solve first, with a fixed price and timeline." },
    ],
  },
  {
    slug: "chatbot-whatsapp-para-negocios",
    eyebrow: "WhatsApp for business",
    title: "WhatsApp chatbot for businesses",
    subtitle:
      "Your WhatsApp answers the usual questions instantly, books appointments, takes details and hands anything that needs judgment to a person. With your business's real information.",
    metaDescription:
      "WhatsApp Business chatbot for companies: instant replies, scheduling, data capture and handoff to a person when needed.",
    intro:
      "For many businesses, WhatsApp is the main channel with customers. It is also where most time goes: the same questions all day, customers waiting for a reply and conversations that get lost. We set up your WhatsApp to answer the repetitive part instantly so your team handles what truly needs a person.",
    challenges: [
      { icon: "message-square", title: "The same questions all day", body: "Prices, hours, location, availability. Questions someone answers by hand dozens of times." },
      { icon: "users", title: "Customers left waiting", body: "After hours or at peak times, the customer writes and does not get a timely reply." },
      { icon: "git-merge", title: "Information that goes nowhere", body: "Orders, appointments and customer details that stay in the chat for someone to copy." },
    ],
    solutions: [
      { title: "Replies with your real information", body: "It answers with what your business offers, your prices and your policies, in your brand's tone. It does not make things up: what it does not know goes to a person.", serviceSlug: "tecnologias-emergentes" },
      { title: "Appointments, orders and data", body: "It books appointments, takes orders or records customer details straight into your system, spreadsheet or CRM.", serviceSlug: "desarrollo-software" },
      { title: "Handoff to a person", body: "When the conversation needs judgment, it goes to your team with the full context, without the customer repeating anything.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "24/7", label: "replies with your business's real information, and a person when needed" },
    faqs: [
      { q: "How much does a WhatsApp chatbot cost?", a: "It depends on what it needs to do: answer questions, book appointments, take orders or connect to your systems. We have a fixed price version among our ready-made systems, and for larger cases we give you a fixed price in the assessment." },
      { q: "Does it work with WhatsApp Business?", a: "Yes. We connect it to your business number through the official WhatsApp business channel, so the number is not at risk of being blocked." },
      { q: "What if a customer asks something it cannot answer?", a: "It hands the conversation to someone on your team with the full context. We would rather it say it does not know than make up an answer." },
      { q: "Does it work for any type of business?", a: "For almost any business that serves customers on WhatsApp: clinics, professional services, stores, restaurants, real estate. In the assessment we see whether it is worth it in your case." },
    ],
  },
  {
    slug: "automatizacion-procesos-administrativos",
    eyebrow: "Administrative processes",
    title: "Administrative process automation",
    subtitle:
      "Invoices, reports, collections, documents and repetitive tasks done by hand today, solved with practical solutions so your team spends its time on what moves the business.",
    metaDescription:
      "Administrative process automation and business digitalization: reports, collections, documents and repetitive tasks solved with practical solutions.",
    intro:
      "Digitalizing a business does not start by buying software: it starts by understanding which processes take the most time and which can be solved. We review how your company operates, choose what is worth solving first and leave it running, connected to the tools you already use.",
    challenges: [
      { icon: "file-text", title: "Data copied by hand", body: "Information moved from emails, invoices or forms into spreadsheets, over and over." },
      { icon: "gauge", title: "Reports that take days", body: "Every month someone builds the same reports by gathering data from several places." },
      { icon: "git-merge", title: "Tools that do not talk", body: "The accounting system, the CRM, email and spreadsheets, each on its own." },
    ],
    solutions: [
      { title: "Process assessment", body: "We map your processes, measure how much time each one takes and propose what to solve first, with a clear timeline and price.", serviceSlug: "gestion-procesos" },
      { title: "Repetitive task automation", body: "Data capture, document generation, payment reminders and reports that build themselves.", serviceSlug: "gestion-procesos" },
      { title: "Connected tools", body: "We integrate your systems so information flows between them on its own, with no copy and paste.", serviceSlug: "arquitectura" },
    ],
    stat: { value: "30 min", label: "free assessment to find which process is worth solving first" },
    faqs: [
      { q: "Where do I start digitalizing my business?", a: "With the process that takes the most time and repeats the most. In the free assessment we identify it with you and tell you whether it is worth solving now." },
      { q: "Do I have to change the programs I already use?", a: "Rarely. Most of the time we connect what you have. We only suggest a change if it truly improves the operation." },
      { q: "Is my company too small for this?", a: "No. We mostly work with small and midsize businesses, where every hour freed up shows." },
      { q: "How long does a project take?", a: "Between 3 and 15 business days, depending on the scope. The timeline is set before we start." },
    ],
  },
  {
    slug: "facturacion-electronica-dgii",
    eyebrow: "Electronic invoicing",
    title: "e-CF electronic invoicing integration with the DGII",
    subtitle:
      "We connect your system to your electronic invoicing provider so every sale issues its e-CF on its own, and we automate the reports the DGII requires.",
    metaDescription:
      "e-CF electronic invoicing integration in the Dominican Republic: we connect your system to your DGII certified provider and automate issuing and the 606 and 607 reports.",
    intro:
      "Under Law 32-23, issuing electronic tax receipts is now part of daily operations for most companies in the Dominican Republic. The challenge is usually day to day: invoicing every sale without typing it twice, keeping the data consistent and getting reports out without chasing anyone. We are not a certified electronic invoicing provider: we work with the one you already use, or help you choose one, and connect everything else.",
    challenges: [
      { icon: "file-text", title: "Invoicing twice", body: "The sale is recorded in one system and the invoice is issued by hand in another, with the risk of errors." },
      { icon: "git-merge", title: "Systems that do not connect", body: "The point of sale, the schedule or the accounting system are not connected to the electronic invoicing provider." },
      { icon: "gauge", title: "Reports built by hand", body: "Purchase and sales reports prepared every month by gathering data from several places." },
    ],
    solutions: [
      { title: "Automatic e-CF issuing", body: "We connect your sales system to your electronic invoicing provider so every sale issues its receipt without typing it again.", serviceSlug: "arquitectura" },
      { title: "Data that adds up", body: "Checks before issuing and reconciliation of what was invoiced against what was collected, to catch differences in time.", serviceSlug: "gestion-procesos" },
      { title: "606 and 607 reports prepared", body: "We prepare the purchase and sales reports from what is already recorded, ready for your accountant to review and file.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "606 and 607", label: "prepared from what you already invoice, ready to review and file" },
    faqs: [
      { q: "Are you an electronic invoicing provider?", a: "No. Electronic invoicing service providers are certified by the DGII. We connect your operation to the provider you use, so issuing and reporting work without manual work." },
      { q: "Does it work with the system I already have?", a: "In most cases, yes. We review your sales system, point of sale or accounting system and see how to connect it to your provider." },
      { q: "Does it replace my accountant?", a: "No. It takes away the work of gathering data and building reports by hand. Review and accounting judgment stay with your accountant." },
      { q: "How long does it take?", a: "It depends on the systems to connect. In the free assessment we give you a fixed price and timeline." },
    ],
  },
];

const PT: Landing[] = [
  {
    slug: "recordatorios-de-citas-whatsapp",
    eyebrow: "Clínicas privadas",
    title: "Lembretes de consulta pelo WhatsApp para clínicas",
    subtitle:
      "Seus pacientes recebem o lembrete pelo WhatsApp, confirmam ou remarcam com uma mensagem, e a recepção fica sabendo a tempo de quem não vem.",
    metaDescription:
      "Lembretes automáticos de consulta pelo WhatsApp para clínicas: confirmação, remarcação e aviso à recepção quando um paciente não confirma.",
    intro:
      "A maioria das faltas não é falta de interesse: o paciente esqueceu ou não conseguiu avisar. Um lembrete na hora certa, pelo canal que ele já usa todos os dias, resolve boa parte disso. Conectamos à sua agenda para que saia sozinho, sem que ninguém da recepção precise escrever um por um.",
    challenges: [
      { icon: "calendar-check", title: "Confirmar consultas à mão", body: "Ligações e mensagens uma a uma para confirmar a agenda do dia seguinte, todos os dias." },
      { icon: "users", title: "Buracos na agenda", body: "O paciente que não aparece deixa um horário que outro paciente poderia ter usado." },
      { icon: "message-square", title: "Mudanças que chegam tarde", body: "Quem quer remarcar escreve em cima da hora, ou não escreve, e a recepção descobre quando o paciente não chega." },
    ],
    solutions: [
      { title: "Lembrete automático", body: "Cada paciente recebe o lembrete pelo WhatsApp antes da consulta, com nome, dia, horário e médico.", serviceSlug: "gestion-procesos" },
      { title: "Confirmar ou remarcar com uma mensagem", body: "O paciente responde para confirmar ou pedir outro horário. A agenda se atualiza e a recepção só cuida dos casos que precisam de uma pessoa.", serviceSlug: "desarrollo-software" },
      { title: "Aviso a tempo de preencher o horário", body: "Se alguém não confirma ou cancela, a recepção recebe o aviso com tempo de oferecer esse horário a outro paciente.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "1 mensagem", label: "basta para o paciente confirmar ou remarcar a consulta" },
    faqs: [
      { q: "Funciona com a agenda que já usamos?", a: "Na maioria dos casos, sim. Nos conectamos à agenda que vocês já têm, seja um sistema da clínica, o Google Agenda ou uma planilha. Se a agenda está no papel, primeiro a passamos para um formato digital simples." },
      { q: "É enviado do número da clínica?", a: "Sim. As mensagens saem do WhatsApp da clínica, conectado pelo canal oficial do WhatsApp para empresas, para que o número não corra risco de bloqueio." },
      { q: "Com quanto tempo de antecedência o lembrete é enviado?", a: "Você decide. O mais comum é um lembrete no dia anterior e outro algumas horas antes. Pode ser ajustado por tipo de consulta ou por médico." },
      { q: "Quanto tempo leva para funcionar?", a: "Entre 3 e 15 dias úteis, conforme a organização atual da agenda. O prazo exato é definido no diagnóstico gratuito." },
    ],
  },
  {
    slug: "sistema-para-clinicas-dentales",
    eyebrow: "Clínicas odontológicas",
    title: "Sistema para clínicas odontológicas",
    subtitle:
      "Agenda, lembretes, acompanhamento de tratamentos e atendimento pelo WhatsApp para clínicas odontológicas, feitos sob medida para o jeito que sua clínica já trabalha.",
    metaDescription:
      "Sistema para clínicas odontológicas: agenda e lembretes pelo WhatsApp, acompanhamento de tratamentos por sessões, pagamentos e relatórios para o dono.",
    intro:
      "Uma clínica odontológica vive de tratamentos que levam várias consultas: ortodontia, implantes, canais, limpezas periódicas. Cada paciente que não volta para a próxima sessão é um tratamento pela metade. Não vendemos um programa genérico: organizamos sua operação e conectamos com o que você já usa, para que agenda, lembretes e acompanhamento funcionem sozinhos.",
    challenges: [
      { icon: "refresh-cw", title: "Tratamentos pela metade", body: "O paciente de ortodontia que não marca o retorno, ou a limpeza semestral que ninguém lembrou." },
      { icon: "calendar-check", title: "Uma agenda confirmada à mão", body: "A recepção passa parte do dia confirmando consultas por telefone ou mensagem." },
      { icon: "file-text", title: "Pagamentos e convênios sem fechamento claro", body: "Entradas por tratamento, pagamentos parciais e autorizações de convênio que alguém concilia no fim do dia." },
    ],
    solutions: [
      { title: "Acompanhamento por tratamento", body: "Cada tratamento tem suas próximas consultas. Se o paciente não marca a seguinte, recebe uma mensagem e a recepção vê isso na lista.", serviceSlug: "gestion-procesos" },
      { title: "Agenda e lembretes pelo WhatsApp", body: "Lembretes automáticos com opção de confirmar ou remarcar, e lembretes de limpeza periódica sem ninguém fazer a conta.", serviceSlug: "desarrollo-software" },
      { title: "Relatório da clínica para o dono", body: "Consultas, faltas, tratamentos ativos e pagamentos em um relatório claro que chega sozinho toda semana.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Cada sessão", label: "do tratamento marcada e lembrada, sem a recepção fazer a conta à mão" },
    faqs: [
      { q: "É um software que temos que aprender do zero?", a: "Não. Partimos de como sua clínica trabalha hoje e das ferramentas que vocês já usam. O que construímos se adapta a esse fluxo e treinamos a recepção para usá-lo." },
      { q: "Substitui nosso programa de prontuários?", a: "Não precisa. Focamos na operação: agenda, lembretes, acompanhamento, pagamentos e relatórios. Se vocês já têm um programa de prontuários, deixamos como está ou o conectamos quando possível." },
      { q: "O que acontece com os dados dos nossos pacientes?", a: "São tratados com confidencialidade. Usamos só os dados necessários para a operação, com acesso restrito à equipe da clínica." },
      { q: "Quanto custa?", a: "Depende do escopo. No diagnóstico gratuito de 30 minutos vemos o que vale resolver primeiro e passamos um preço fechado e um prazo antes de começar." },
    ],
  },
  {
    slug: "sistema-para-clinicas-esteticas",
    eyebrow: "Clínicas de estética",
    title: "Sistema para clínicas de estética e dermatologia",
    subtitle:
      "Resposta imediata para quem escreve pelo Instagram ou WhatsApp, agenda e lembretes automáticos, e acompanhamento para que seus pacientes voltem.",
    metaDescription:
      "Sistema para clínicas de estética e dermatologia: resposta a mensagens do Instagram e WhatsApp, agenda, lembretes e acompanhamento de pacientes.",
    intro:
      "Em uma clínica de estética, boa parte dos novos pacientes chega pelo Instagram e pelo WhatsApp, a qualquer hora, perguntando preços e disponibilidade. Quem responde primeiro costuma ficar com a consulta. Organizamos essa entrada de mensagens, conectamos com a agenda e acompanhamos cada paciente para que volte para a próxima sessão.",
    challenges: [
      { icon: "message-square", title: "Mensagens a qualquer hora", body: "Perguntas sobre preços, promoções e disponibilidade que se acumulam à noite e nos fins de semana." },
      { icon: "users", title: "Interessados que esfriam", body: "Quem perguntou por um tratamento e não recebeu resposta a tempo acaba marcando em outro lugar." },
      { icon: "refresh-cw", title: "Pacotes e sessões sem acompanhamento", body: "Tratamentos de várias sessões em que o paciente para de vir porque ninguém lembrou a próxima." },
    ],
    solutions: [
      { title: "Resposta imediata no Instagram e no WhatsApp", body: "As perguntas de sempre são respondidas na hora com as informações reais da sua clínica. Quem quer marcar vai para a agenda ou para a recepção.", serviceSlug: "tecnologias-emergentes" },
      { title: "Agenda e lembretes", body: "A consulta fica na agenda, o paciente recebe o lembrete e confirma com uma mensagem.", serviceSlug: "gestion-procesos" },
      { title: "Acompanhamento de pacotes e sessões", body: "Cada pacote faz a conta das suas sessões. Se o paciente não marca a próxima, recebe uma mensagem a tempo.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Cada mensagem", label: "do Instagram ou do WhatsApp recebe resposta, mesmo à noite ou no fim de semana" },
    faqs: [
      { q: "As respostas parecem de robô?", a: "Não. São escritas no tom da sua clínica e com suas informações reais: tratamentos, os preços que você quiser divulgar, horários e localização. O que precisa de critério vai para uma pessoa." },
      { q: "Pode informar preços?", a: "Só os que você decidir. Muitas clínicas preferem dar uma faixa ou convidar para uma avaliação; é configurado como você preferir." },
      { q: "Serve para promoções?", a: "Sim. Podemos avisar seus pacientes de uma promoção ou de um horário disponível, sempre para quem aceitou receber mensagens." },
      { q: "Quanto tempo leva para funcionar?", a: "Entre 3 e 15 dias úteis, conforme o que for resolvido primeiro. O prazo exato é definido no diagnóstico gratuito." },
    ],
  },
  {
    slug: "sistema-para-fisioterapia",
    eyebrow: "Fisioterapia",
    title: "Sistema para centros de fisioterapia",
    subtitle:
      "Agenda de sessões, lembretes, acompanhamento de planos de tratamento e pagamentos por pacote para centros de fisioterapia e reabilitação.",
    metaDescription:
      "Sistema para centros de fisioterapia: agenda de sessões, lembretes pelo WhatsApp, acompanhamento de planos de tratamento e pagamentos por pacote.",
    intro:
      "Um plano de fisioterapia funciona quando o paciente completa suas sessões. Na prática, a agenda muda o tempo todo, os pacotes são pagos em partes e os pacientes abandonam no meio do plano sem que ninguém perceba. Organizamos essa operação para que cada plano seja cumprido e a recepção não precise correr atrás de cada paciente.",
    challenges: [
      { icon: "calendar-check", title: "Uma agenda que muda todo dia", body: "Sessões que mudam, são canceladas ou se repetem, administradas à mão entre vários fisioterapeutas." },
      { icon: "refresh-cw", title: "Planos abandonados", body: "O paciente para de vir na sessão seis de dez e ninguém percebe até muito depois." },
      { icon: "file-text", title: "Pacotes e pagamentos parciais", body: "Fazer a conta das sessões pagas, usadas e pendentes de cada paciente." },
    ],
    solutions: [
      { title: "Agenda por fisioterapeuta e lembretes", body: "Cada sessão fica na agenda do fisioterapeuta certo e o paciente recebe o lembrete com opção de confirmar ou remarcar.", serviceSlug: "gestion-procesos" },
      { title: "Acompanhamento do plano", body: "Se um paciente falta ou não marca a próxima sessão, recebe uma mensagem e a recepção vê isso na lista do dia.", serviceSlug: "desarrollo-software" },
      { title: "Controle de pacotes", body: "Sessões pagas, usadas e pendentes de cada paciente, sempre em dia e em um relatório para o dono.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "Cada plano", label: "com suas sessões marcadas, lembradas e controladas, sem folhas soltas" },
    faqs: [
      { q: "Funciona com vários fisioterapeutas?", a: "Sim. A agenda é organizada por fisioterapeuta, sala ou tipo de sessão, conforme o funcionamento do seu centro." },
      { q: "Pode controlar pacotes de sessões?", a: "Sim. Cada pacote registra quantas sessões foram pagas, quantas foram usadas e quantas faltam." },
      { q: "Temos que trocar as ferramentas que já usamos?", a: "Não necessariamente. Partimos do que vocês têm e conectamos. Só mudamos algo se realmente melhora a operação." },
      { q: "Quanto custa?", a: "Depende do escopo. No diagnóstico gratuito de 30 minutos definimos o que resolver primeiro, com preço fechado e prazo." },
    ],
  },
  {
    slug: "chatbot-whatsapp-para-negocios",
    eyebrow: "WhatsApp para empresas",
    title: "Chatbot de WhatsApp para empresas",
    subtitle:
      "Seu WhatsApp responde as perguntas de sempre na hora, agenda, coleta dados e passa para uma pessoa o que precisa de critério. Com as informações reais do seu negócio.",
    metaDescription:
      "Chatbot de WhatsApp Business para empresas: respostas imediatas, agendamento, coleta de dados e transferência para uma pessoa quando necessário.",
    intro:
      "Para muitos negócios, o WhatsApp é o principal canal com os clientes. Também é onde vai mais tempo: as mesmas perguntas o dia todo, clientes esperando resposta e conversas que se perdem. Configuramos seu WhatsApp para responder o repetitivo na hora e sua equipe cuidar do que realmente precisa de uma pessoa.",
    challenges: [
      { icon: "message-square", title: "As mesmas perguntas o dia todo", body: "Preços, horários, localização, disponibilidade. Perguntas que alguém responde à mão dezenas de vezes." },
      { icon: "users", title: "Clientes esperando", body: "Fora do horário ou nos horários de pico, o cliente escreve e não recebe resposta a tempo." },
      { icon: "git-merge", title: "Informação que não chega a lugar nenhum", body: "Pedidos, consultas e dados de clientes que ficam no chat para alguém copiar." },
    ],
    solutions: [
      { title: "Respostas com suas informações reais", body: "Responde com o que seu negócio oferece, seus preços e suas políticas, no tom da sua marca. Não inventa: o que não sabe, passa para uma pessoa.", serviceSlug: "tecnologias-emergentes" },
      { title: "Agenda, pedidos e dados", body: "Agenda consultas, recebe pedidos ou registra os dados do cliente direto no seu sistema, planilha ou CRM.", serviceSlug: "desarrollo-software" },
      { title: "Transferência para uma pessoa", body: "Quando a conversa precisa de critério, vai para sua equipe com todo o contexto, sem o cliente repetir nada.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "24/7", label: "respostas com as informações reais do seu negócio, e uma pessoa quando necessário" },
    faqs: [
      { q: "Quanto custa um chatbot de WhatsApp?", a: "Depende do que ele precisa fazer: responder perguntas, agendar, receber pedidos ou se conectar aos seus sistemas. Temos uma versão com preço fixo entre nossos sistemas prontos, e para casos maiores passamos um preço fechado no diagnóstico." },
      { q: "Funciona com o WhatsApp Business?", a: "Sim. Conectamos ao número do seu negócio pelo canal oficial do WhatsApp para empresas, para que o número não corra risco de bloqueio." },
      { q: "E se um cliente perguntar algo que ele não sabe responder?", a: "Passa a conversa para alguém da sua equipe com todo o contexto. Preferimos que diga que não sabe a que invente uma resposta." },
      { q: "Serve para qualquer tipo de negócio?", a: "Para quase qualquer negócio que atende clientes pelo WhatsApp: clínicas, serviços profissionais, lojas, restaurantes, imobiliárias. No diagnóstico vemos se vale a pena no seu caso." },
    ],
  },
  {
    slug: "automatizacion-procesos-administrativos",
    eyebrow: "Processos administrativos",
    title: "Automação de processos administrativos",
    subtitle:
      "Notas, relatórios, cobranças, documentos e tarefas repetitivas feitos à mão hoje, resolvidos com soluções práticas para que sua equipe dedique o tempo ao que move o negócio.",
    metaDescription:
      "Automação de processos administrativos e digitalização de empresas: relatórios, cobranças, documentos e tarefas repetitivas resolvidos com soluções práticas.",
    intro:
      "Digitalizar um negócio não começa comprando um programa: começa entendendo quais processos consomem mais tempo e quais podem ser resolvidos. Revisamos como sua empresa opera, escolhemos o que vale resolver primeiro e deixamos funcionando, conectado às ferramentas que você já usa.",
    challenges: [
      { icon: "file-text", title: "Dados copiados à mão", body: "Informações que passam de e-mails, notas ou formulários para planilhas, de novo e de novo." },
      { icon: "gauge", title: "Relatórios que levam dias", body: "Todo fim de mês alguém monta os mesmos relatórios juntando dados de vários lugares." },
      { icon: "git-merge", title: "Ferramentas que não conversam", body: "O sistema contábil, o CRM, o e-mail e as planilhas, cada um por conta própria." },
    ],
    solutions: [
      { title: "Diagnóstico de processos", body: "Mapeamos seus processos, medimos quanto tempo cada um consome e propomos o que resolver primeiro, com prazo e preço claros.", serviceSlug: "gestion-procesos" },
      { title: "Automação de tarefas repetitivas", body: "Coleta de dados, geração de documentos, lembretes de cobrança e relatórios que se montam sozinhos.", serviceSlug: "gestion-procesos" },
      { title: "Ferramentas conectadas", body: "Integramos seus sistemas para que a informação flua sozinha entre eles, sem copiar e colar.", serviceSlug: "arquitectura" },
    ],
    stat: { value: "30 min", label: "de diagnóstico gratuito para encontrar qual processo vale resolver primeiro" },
    faqs: [
      { q: "Por onde começo a digitalizar meu negócio?", a: "Pelo processo que mais consome tempo e que mais se repete. No diagnóstico gratuito identificamos com você e dizemos se vale resolver agora." },
      { q: "Tenho que trocar os programas que já uso?", a: "Quase nunca. Na maioria das vezes conectamos o que você já tem. Só propomos mudar algo se realmente melhora a operação." },
      { q: "Minha empresa é pequena demais para isso?", a: "Não. Trabalhamos sobretudo com pequenas e médias empresas, onde cada hora liberada faz diferença." },
      { q: "Quanto tempo leva um projeto?", a: "Entre 3 e 15 dias úteis, conforme o escopo. O prazo é definido antes de começar." },
    ],
  },
  {
    slug: "facturacion-electronica-dgii",
    eyebrow: "Faturamento eletrônico",
    title: "Integração de faturamento eletrônico e-CF com a DGII",
    subtitle:
      "Conectamos seu sistema ao seu provedor de faturamento eletrônico para que cada venda emita seu e-CF sozinha, e automatizamos os relatórios que a DGII exige.",
    metaDescription:
      "Integração de faturamento eletrônico e-CF na República Dominicana: conectamos seu sistema ao provedor certificado pela DGII e automatizamos a emissão e os relatórios 606 e 607.",
    intro:
      "Com a Lei 32-23, emitir comprovantes fiscais eletrônicos já faz parte da operação da maioria das empresas na República Dominicana. O desafio costuma estar no dia a dia: faturar cada venda sem digitar duas vezes, manter os dados consistentes e tirar os relatórios sem correr atrás de ninguém. Não somos provedor certificado de faturamento eletrônico: trabalhamos com o que você já usa, ou ajudamos a escolher um, e conectamos todo o resto.",
    challenges: [
      { icon: "file-text", title: "Faturar duas vezes", body: "A venda é registrada em um sistema e a nota é emitida à mão em outro, com risco de erros." },
      { icon: "git-merge", title: "Sistemas que não se conectam", body: "O ponto de venda, a agenda ou o sistema contábil não estão conectados ao provedor de faturamento eletrônico." },
      { icon: "gauge", title: "Relatórios montados à mão", body: "Os relatórios de compras e vendas são preparados todo mês juntando dados de vários lugares." },
    ],
    solutions: [
      { title: "Emissão automática do e-CF", body: "Conectamos seu sistema de vendas ao seu provedor de faturamento eletrônico para que cada venda emita seu comprovante sem digitar de novo.", serviceSlug: "arquitectura" },
      { title: "Dados que batem", body: "Validações antes de emitir e conciliação do que foi faturado com o que foi recebido, para detectar diferenças a tempo.", serviceSlug: "gestion-procesos" },
      { title: "Relatórios 606 e 607 preparados", body: "Preparamos os relatórios de compras e vendas a partir do que já está registrado, prontos para seu contador revisar e enviar.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "606 e 607", label: "preparados a partir do que você já fatura, prontos para revisar e enviar" },
    faqs: [
      { q: "Vocês são provedores de faturamento eletrônico?", a: "Não. Os provedores de serviços de faturamento eletrônico são certificados pela DGII. Nós conectamos sua operação ao provedor que você usa, para que a emissão e os relatórios funcionem sem trabalho manual." },
      { q: "Funciona com o sistema que já tenho?", a: "Na maioria dos casos, sim. Revisamos seu sistema de vendas, ponto de venda ou sistema contábil e vemos como conectá-lo ao seu provedor." },
      { q: "Substitui meu contador?", a: "Não. Tira o trabalho de juntar dados e montar relatórios à mão. A revisão e o critério contábil continuam com seu contador." },
      { q: "Quanto tempo leva?", a: "Depende dos sistemas a conectar. No diagnóstico gratuito passamos preço fechado e prazo." },
    ],
  },
];

const BY_LOCALE: Record<Locale, Landing[]> = { es: ES, en: EN, pt: PT };

export function getLandings(lang: Locale): Landing[] {
  return BY_LOCALE[lang];
}

export function getLanding(slug: string, lang: Locale = "es"): Landing | undefined {
  return BY_LOCALE[lang].find((l) => l.slug === slug);
}

export const LANDING_SLUGS = ES.map((l) => l.slug);
