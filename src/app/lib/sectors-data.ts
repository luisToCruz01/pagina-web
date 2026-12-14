/**
 * Datos de los sectores donde RDMD trabaja. Especialidad: clínicas privadas (desde 2026-12-14,
 * reemplaza a agencias de marketing; /sectores/agencias-marketing redirige a clinicas-privadas).
 * Cada sector traduce los servicios generales al lenguaje de esa industria.
 * Alimenta la plantilla SectorTemplate vía /sectores/[slug].
 *
 * Reglas de copy: español neutro, sin guiones tipográficos, sin emojis, sin
 * exclamaciones, sin buzzwords. Tono Casio->Suizo: aspiracional, nunca de dolor.
 */

import type { Locale } from "./i18n";

export type SectorChallenge = {
  icon: string; // id Lucide (ver ICON_MAP en SectorTemplate)
  title: string;
  body: string;
};

export type SectorSolution = {
  title: string;
  body: string;
  serviceSlug?: string; // link a la página de servicio relacionada
};

export type Sector = {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  metaDescription: string;
  intro: string;
  challenges: SectorChallenge[];
  solutions: SectorSolution[];
  stat: { value: string; label: string };
  /** Palabra del subtítulo que enlaza a otro sector (ej. "clínicas" -> clinicas-privadas) */
  subtitleLink?: { text: string; slug: string };
  /** Preguntas frecuentes (las usan las páginas de /soluciones) */
  faqs?: { q: string; a: string }[];
};

export const SECTORS: Sector[] = [
  {
    slug: "clinicas-privadas",
    eyebrow: "Especialización",
    title: "Automatización para clínicas privadas",
    subtitle:
      "Nuestra especialidad. Clínicas odontológicas, de estética y dermatología, médicas y de especialistas, de fisioterapia. Clínicas que ya atienden bien a sus pacientes y quieren que la operación de todos los días corra con el mismo orden.",
    metaDescription:
      "Automatización para clínicas privadas en República Dominicana: agenda y confirmación de citas, recordatorios, atención a pacientes por WhatsApp, seguimiento y reportes.",
    intro:
      "En una clínica, la atención médica es lo que el paciente recuerda. Detrás hay una operación entera: confirmar citas, responder WhatsApp, cuadrar la caja, gestionar las ARS, recordarle al paciente su próxima sesión. Ordenamos esa operación para que la clínica funcione con precisión aunque el director esté en consulta, siempre con la confidencialidad que exigen los datos de tus pacientes.",
    challenges: [
      { icon: "calendar-check", title: "Citas que se confirman una por una", body: "La recepción pasa parte de la mañana llamando o escribiendo para confirmar las citas del día siguiente, y aun así algunos pacientes no llegan." },
      { icon: "message-square", title: "Un WhatsApp que no da tregua", body: "Precios, horarios, ubicación, seguros aceptados. Las mismas preguntas todo el día, mientras hay pacientes esperando en la sala." },
      { icon: "refresh-cw", title: "Pacientes que no vuelven a su siguiente sesión", body: "Tratamientos de varias sesiones y controles que se quedan a medias porque nadie le escribió al paciente a tiempo." },
    ],
    solutions: [
      { title: "Agenda y recordatorios automáticos", body: "El paciente agenda y confirma por WhatsApp, recibe un recordatorio antes de su cita y la recepción recibe un aviso cuando alguien no confirma, a tiempo para llenar ese espacio.", serviceSlug: "gestion-procesos" },
      { title: "Atención a pacientes por WhatsApp", body: "Respuestas inmediatas a las preguntas de siempre, a cualquier hora. Lo que necesita criterio pasa a la recepción con el contexto completo.", serviceSlug: "tecnologias-emergentes" },
      { title: "Seguimiento y reportes de la clínica", body: "Mensajes para que el paciente vuelva a su siguiente sesión, y un reporte de citas, ausencias, cobros y pacientes nuevos que le llega al dueño sin pedirlo.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "3 a 15 días", label: "laborales para tener el sistema funcionando en tu clínica" },
  },
  {
    slug: "servicios-profesionales",
    subtitleLink: { text: "clínicas", slug: "clinicas-privadas" },
    eyebrow: "Sector",
    title: "Automatización para servicios profesionales",
    subtitle:
      "Consultoras, despachos, estudios y clínicas. Negocios donde el activo es el tiempo experto de la gente, y cada hora gastada en administración es una hora que no se factura.",
    metaDescription:
      "Automatización para servicios profesionales en Latinoamérica: consultoras, despachos, estudios y clínicas. Menos administración, más tiempo facturable.",
    intro:
      "En un negocio de servicios profesionales, el producto es el criterio de tu equipo. Pero buena parte de su día se va en agendar, dar seguimiento, generar documentos y perseguir pagos. Liberamos ese tiempo para lo que de verdad cobras.",
    challenges: [
      { icon: "message-square", title: "Seguimiento manual a cada cliente", body: "Recordar quién necesita qué, cuándo, y dar el seguimiento a tiempo depende de la memoria de alguien. Y la memoria falla." },
      { icon: "file-text", title: "Documentos que se generan a mano", body: "Propuestas, contratos, informes. Cada uno armado desde cero o copiado de uno anterior, con el riesgo de errores que eso implica." },
      { icon: "gauge", title: "Horas expertas en tareas que no lo requieren", body: "Profesionales caros haciendo trabajo administrativo barato. El margen se diluye en lo operativo." },
    ],
    solutions: [
      { title: "Atención y agenda automatizada", body: "Un agente responde consultas, agenda y da el primer seguimiento. Tu equipo solo entra cuando hace falta criterio profesional.", serviceSlug: "tecnologias-emergentes" },
      { title: "Generación de documentos", body: "Propuestas, contratos e informes que se arman solos a partir de los datos del cliente. Consistentes, sin errores, en segundos.", serviceSlug: "desarrollo-software" },
      { title: "Procesos internos optimizados", body: "Mapeamos cómo opera tu despacho y eliminamos los pasos manuales que consumen las horas que deberías estar facturando.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "90 seg", label: "de tiempo de respuesta promedio en la primera consulta, frente a las horas que tomaba antes" },
  },
  {
    slug: "ecommerce",
    eyebrow: "Sector",
    title: "Automatización para e-commerce",
    subtitle:
      "Tiendas en crecimiento donde el volumen de pedidos, consultas y operaciones empieza a superar lo que un equipo pequeño puede manejar a mano.",
    metaDescription:
      "Automatización y software para e-commerce en Latinoamérica: atención al cliente, procesamiento de pedidos, seguimiento y reactivación de clientes.",
    intro:
      "Un e-commerce que crece recibe más pedidos, más preguntas y más devoluciones. Si todo eso se atiende manualmente, el crecimiento se convierte en saturación. Automatizamos la operación para que vender más no signifique trabajar más.",
    challenges: [
      { icon: "message-square", title: "Consultas que no paran", body: "Estado del pedido, tallas, cambios, devoluciones. Las mismas preguntas, todo el día, robando tiempo de lo que mueve ventas." },
      { icon: "refresh-cw", title: "Clientes que compran una vez y desaparecen", body: "Una base de clientes pasados que nadie reactiva. Dinero dormido que la competencia sí está despertando." },
      { icon: "file-text", title: "Operación que no escala", body: "Procesar pedidos, actualizar inventario, coordinar envíos. Tareas que crecen con cada venta y que alguien tiene que sostener." },
    ],
    solutions: [
      { title: "Atención al cliente 24/7", body: "Un agente conectado a tu tienda responde estados de pedido, tallas y devoluciones en tiempo real. Solo escala a humano lo complejo.", serviceSlug: "tecnologias-emergentes" },
      { title: "Reactivación de clientes", body: "Tomamos tu base de compradores pasados y la reactivamos con mensajes personalizados. Te entregamos solo los que vuelven a comprar.", serviceSlug: "gestion-procesos" },
      { title: "Operación conectada", body: "Pedidos, inventario y envíos integrados para que la información fluya sola entre tus plataformas, sin trabajo manual.", serviceSlug: "arquitectura" },
    ],
    stat: { value: "78%", label: "de las consultas resueltas sin intervención humana en un e-commerce de moda" },
  },
];

const SECTORS_EN: Sector[] = [
  {
    slug: "clinicas-privadas",
    eyebrow: "Specialization",
    title: "Automation for private clinics",
    subtitle:
      "Our specialty. Dental, aesthetics and dermatology, medical and specialist, and physical therapy clinics. Clinics that already take good care of their patients and want their daily operations to run with the same order.",
    metaDescription:
      "Automation for private clinics: appointment booking and confirmation, reminders, patient service over WhatsApp, follow-up and reporting. Based in the Dominican Republic.",
    intro:
      "In a clinic, the medical care is what patients remember. Behind it sits a whole operation: confirming appointments, answering WhatsApp, closing out the register, handling insurance authorizations, reminding patients about their next session. We organize that operation so the clinic runs with precision even while the director is seeing patients, always with the confidentiality your patients' data requires.",
    challenges: [
      { icon: "calendar-check", title: "Appointments confirmed one by one", body: "The front desk spends part of the morning calling or messaging to confirm the next day's appointments, and some patients still do not show up." },
      { icon: "message-square", title: "A WhatsApp that never lets up", body: "Prices, hours, location, accepted insurance. The same questions all day, while patients wait in the lobby." },
      { icon: "refresh-cw", title: "Patients who miss their next session", body: "Multi-session treatments and checkups left unfinished because nobody messaged the patient in time." },
    ],
    solutions: [
      { title: "Automated booking and reminders", body: "Patients book and confirm over WhatsApp, get a reminder before their appointment, and the front desk is alerted when someone does not confirm, in time to fill that slot.", serviceSlug: "gestion-procesos" },
      { title: "Patient service over WhatsApp", body: "Instant answers to the usual questions, at any hour. Anything that needs judgment goes to the front desk with the full context.", serviceSlug: "tecnologias-emergentes" },
      { title: "Clinic follow-up and reporting", body: "Messages that bring patients back for their next session, and a report on appointments, no-shows, payments and new patients that reaches the owner without asking.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "3 to 15 days", label: "business days to have the system running in your clinic" },
  },
  {
    slug: "servicios-profesionales",
    subtitleLink: { text: "clinics", slug: "clinicas-privadas" },
    eyebrow: "Industry",
    title: "Automation for professional services",
    subtitle:
      "Consultancies, firms, studios and clinics. Businesses where the asset is your people's expert time, and every hour spent on admin is an hour that is not billed.",
    metaDescription:
      "Automation for professional services across the Americas: consultancies, firms, studios and clinics. Less admin, more billable time.",
    intro:
      "In a professional services business, the product is your team's judgment. Yet much of their day goes into scheduling, following up, producing documents and chasing payments. We free up that time for the work you actually charge for.",
    challenges: [
      { icon: "message-square", title: "Manual follow-up with every client", body: "Remembering who needs what and when, and following up on time, depends on someone's memory. And memory fails." },
      { icon: "file-text", title: "Documents produced by hand", body: "Proposals, contracts, reports. Each one built from scratch or copied from an old one, with all the risk of errors that brings." },
      { icon: "gauge", title: "Expert hours on tasks that do not need them", body: "Expensive professionals doing cheap admin work. Margin gets diluted in operations." },
    ],
    solutions: [
      { title: "Automated intake and scheduling", body: "An agent answers inquiries, books appointments and handles the first follow-up. Your team only steps in when professional judgment is needed.", serviceSlug: "tecnologias-emergentes" },
      { title: "Document generation", body: "Proposals, contracts and reports that assemble themselves from client data. Consistent, error free, in seconds.", serviceSlug: "desarrollo-software" },
      { title: "Optimized internal processes", body: "We map how your firm runs and remove the manual steps that eat the hours you should be billing.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "90 sec", label: "average response time on the first inquiry, down from the hours it used to take" },
  },
  {
    slug: "ecommerce",
    eyebrow: "Industry",
    title: "Automation for e-commerce",
    subtitle:
      "Growing stores where the volume of orders, inquiries and operations starts to exceed what a small team can handle by hand.",
    metaDescription:
      "Automation and software for e-commerce across the Americas: customer service, order processing, follow-up and customer reactivation.",
    intro:
      "A growing e-commerce business gets more orders, more questions and more returns. If all of it is handled manually, growth turns into overload. We automate operations so that selling more does not mean working more.",
    challenges: [
      { icon: "message-square", title: "Inquiries that never stop", body: "Order status, sizes, exchanges, returns. The same questions all day long, taking time away from what drives sales." },
      { icon: "refresh-cw", title: "Customers who buy once and disappear", body: "A base of past customers nobody reactivates. Idle money your competitors are already waking up." },
      { icon: "file-text", title: "Operations that do not scale", body: "Processing orders, updating inventory, coordinating shipping. Tasks that grow with every sale and that someone has to carry." },
    ],
    solutions: [
      { title: "24/7 customer service", body: "An agent connected to your store answers order status, sizes and returns in real time. Only complex cases go to a person.", serviceSlug: "tecnologias-emergentes" },
      { title: "Customer reactivation", body: "We take your base of past buyers and reactivate it with personalized messages. We only hand you the ones who buy again.", serviceSlug: "gestion-procesos" },
      { title: "Connected operations", body: "Orders, inventory and shipping integrated so information flows on its own across your platforms, with no manual work.", serviceSlug: "arquitectura" },
    ],
    stat: { value: "78%", label: "of inquiries resolved without human intervention at a fashion e-commerce store" },
  },
];

const SECTORS_PT: Sector[] = [
  {
    slug: "clinicas-privadas",
    eyebrow: "Especialização",
    title: "Automação para clínicas privadas",
    subtitle:
      "Nossa especialidade. Clínicas odontológicas, de estética e dermatologia, médicas e de especialistas, de fisioterapia. Clínicas que já atendem bem seus pacientes e querem que a operação do dia a dia funcione com a mesma ordem.",
    metaDescription:
      "Automação para clínicas privadas: agendamento e confirmação de consultas, lembretes, atendimento a pacientes pelo WhatsApp, acompanhamento e relatórios.",
    intro:
      "Em uma clínica, o atendimento médico é o que o paciente lembra. Por trás existe uma operação inteira: confirmar consultas, responder o WhatsApp, fechar o caixa, cuidar das autorizações dos convênios, lembrar o paciente da próxima sessão. Organizamos essa operação para que a clínica funcione com precisão mesmo com o diretor em consulta, sempre com a confidencialidade que os dados dos seus pacientes exigem.",
    challenges: [
      { icon: "calendar-check", title: "Consultas confirmadas uma a uma", body: "A recepção passa parte da manhã ligando ou escrevendo para confirmar as consultas do dia seguinte, e mesmo assim alguns pacientes não aparecem." },
      { icon: "message-square", title: "Um WhatsApp que não dá trégua", body: "Preços, horários, localização, convênios aceitos. As mesmas perguntas o dia todo, enquanto há pacientes esperando na recepção." },
      { icon: "refresh-cw", title: "Pacientes que não voltam para a próxima sessão", body: "Tratamentos de várias sessões e retornos que ficam pela metade porque ninguém escreveu ao paciente a tempo." },
    ],
    solutions: [
      { title: "Agenda e lembretes automáticos", body: "O paciente agenda e confirma pelo WhatsApp, recebe um lembrete antes da consulta e a recepção recebe um aviso quando alguém não confirma, a tempo de preencher esse horário.", serviceSlug: "gestion-procesos" },
      { title: "Atendimento a pacientes pelo WhatsApp", body: "Respostas imediatas às perguntas de sempre, a qualquer hora. O que precisa de critério vai para a recepção com o contexto completo.", serviceSlug: "tecnologias-emergentes" },
      { title: "Acompanhamento e relatórios da clínica", body: "Mensagens para que o paciente volte para a próxima sessão, e um relatório de consultas, faltas, pagamentos e novos pacientes que chega ao dono sem precisar pedir.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "3 a 15 dias", label: "úteis para ter o sistema funcionando na sua clínica" },
  },
  {
    slug: "servicios-profesionales",
    subtitleLink: { text: "clínicas", slug: "clinicas-privadas" },
    eyebrow: "Setor",
    title: "Automação para serviços profissionais",
    subtitle:
      "Consultorias, escritórios, estúdios e clínicas. Negócios em que o ativo é o tempo especializado das pessoas, e cada hora gasta em administração é uma hora que não é faturada.",
    metaDescription:
      "Automação para serviços profissionais nas Américas: consultorias, escritórios, estúdios e clínicas. Menos administração, mais tempo faturável.",
    intro:
      "Em um negócio de serviços profissionais, o produto é o critério da sua equipe. Mas boa parte do dia vai em agendar, acompanhar, gerar documentos e cobrar pagamentos. Liberamos esse tempo para o que você realmente cobra.",
    challenges: [
      { icon: "message-square", title: "Acompanhamento manual de cada cliente", body: "Lembrar quem precisa de quê, quando, e acompanhar no tempo certo depende da memória de alguém. E a memória falha." },
      { icon: "file-text", title: "Documentos gerados à mão", body: "Propostas, contratos, relatórios. Cada um montado do zero ou copiado de um anterior, com o risco de erros que isso traz." },
      { icon: "gauge", title: "Horas especializadas em tarefas que não exigem isso", body: "Profissionais caros fazendo trabalho administrativo barato. A margem se dilui no operacional." },
    ],
    solutions: [
      { title: "Atendimento e agenda automatizados", body: "Um agente responde consultas, agenda e faz o primeiro acompanhamento. Sua equipe só entra quando é preciso critério profissional.", serviceSlug: "tecnologias-emergentes" },
      { title: "Geração de documentos", body: "Propostas, contratos e relatórios que se montam sozinhos a partir dos dados do cliente. Consistentes, sem erros, em segundos.", serviceSlug: "desarrollo-software" },
      { title: "Processos internos otimizados", body: "Mapeamos como seu escritório opera e eliminamos as etapas manuais que consomem as horas que você deveria estar faturando.", serviceSlug: "gestion-procesos" },
    ],
    stat: { value: "90 s", label: "de tempo médio de resposta na primeira consulta, contra as horas que levava antes" },
  },
  {
    slug: "ecommerce",
    eyebrow: "Setor",
    title: "Automação para e-commerce",
    subtitle:
      "Lojas em crescimento onde o volume de pedidos, consultas e operações começa a superar o que uma equipe pequena consegue fazer à mão.",
    metaDescription:
      "Automação e software para e-commerce nas Américas: atendimento ao cliente, processamento de pedidos, acompanhamento e reativação de clientes.",
    intro:
      "Um e-commerce que cresce recebe mais pedidos, mais perguntas e mais devoluções. Se tudo isso é atendido manualmente, o crescimento vira sobrecarga. Automatizamos a operação para que vender mais não signifique trabalhar mais.",
    challenges: [
      { icon: "message-square", title: "Consultas que não param", body: "Status do pedido, tamanhos, trocas, devoluções. As mesmas perguntas o dia todo, tirando tempo do que move as vendas." },
      { icon: "refresh-cw", title: "Clientes que compram uma vez e somem", body: "Uma base de clientes antigos que ninguém reativa. Dinheiro parado que a concorrência já está despertando." },
      { icon: "file-text", title: "Operação que não escala", body: "Processar pedidos, atualizar estoque, coordenar envios. Tarefas que crescem a cada venda e que alguém precisa sustentar." },
    ],
    solutions: [
      { title: "Atendimento ao cliente 24/7", body: "Um agente conectado à sua loja responde status de pedido, tamanhos e devoluções em tempo real. Só passa para uma pessoa o que é complexo.", serviceSlug: "tecnologias-emergentes" },
      { title: "Reativação de clientes", body: "Pegamos sua base de compradores antigos e a reativamos com mensagens personalizadas. Entregamos só os que voltam a comprar.", serviceSlug: "gestion-procesos" },
      { title: "Operação conectada", body: "Pedidos, estoque e envios integrados para que a informação flua sozinha entre suas plataformas, sem trabalho manual.", serviceSlug: "arquitectura" },
    ],
    stat: { value: "78%", label: "das consultas resolvidas sem intervenção humana em um e-commerce de moda" },
  },
];

const BY_LOCALE: Record<Locale, Sector[]> = { es: SECTORS, en: SECTORS_EN, pt: SECTORS_PT };

export function getSectors(lang: Locale): Sector[] {
  return BY_LOCALE[lang];
}

export function getSector(slug: string, lang: Locale = "es"): Sector | undefined {
  return BY_LOCALE[lang].find((s) => s.slug === slug);
}

export const SECTOR_SLUGS = SECTORS.map((s) => s.slug);
