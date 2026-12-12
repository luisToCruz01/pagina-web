/**
 * Datos de los sectores donde RDMD se especializa.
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
};

export const SECTORS: Sector[] = [
  {
    slug: "agencias-marketing",
    eyebrow: "Especialización",
    title: "Automatización para agencias de marketing",
    subtitle:
      "El sector donde más casos acumulamos. Conocemos la operación de una agencia por dentro: las cuentas, los reportes, los entregables, la presión de escalar sin contratar a medio mundo.",
    metaDescription:
      "Automatización y software para agencias de marketing en Latinoamérica: reportería, gestión de cuentas, seguimiento de leads y procesos internos.",
    intro:
      "Una agencia crece atendiendo más cuentas, pero cada cuenta nueva multiplica los reportes, las aprobaciones y las tareas operativas. Llega un punto en que el equipo pasa más tiempo administrando que creando. Ahí entramos nosotros.",
    challenges: [
      { icon: "file-text", title: "Reportería que devora horas", body: "Cada cuenta pide su reporte mensual. Multiplicado por todas las cuentas, son días enteros de copiar y pegar números entre plataformas." },
      { icon: "users", title: "Crecer obliga a contratar", body: "Más clientes deberían significar más margen, pero terminan significando más gente operativa para sostener la carga manual." },
      { icon: "git-merge", title: "Herramientas que no se hablan", body: "Meta Ads, Google Ads, el CRM, las hojas de cálculo, el WhatsApp de los clientes. Información dispersa que alguien tiene que unir a mano." },
    ],
    solutions: [
      { title: "Reportes automáticos por cuenta", body: "Conectamos las plataformas de cada cliente a un sistema que genera el reporte con métricas, comparativas y narrativa. De tres días al mes a una validación de minutos.", serviceSlug: "gestion-procesos" },
      { title: "Seguimiento de leads sin fugas", body: "Cada lead que entra por los anuncios se captura, clasifica y recibe respuesta en menos de dos minutos. El equipo solo atiende los que ya están calientes.", serviceSlug: "tecnologias-emergentes" },
      { title: "Flujos internos centralizados", body: "Aprobaciones, entregables y versiones en un solo lugar, con trazabilidad. Cero revisiones perdidas en cadenas de WhatsApp.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "36 hrs/mes", label: "ahorradas en reportería para una agencia de performance con 12 cuentas" },
  },
  {
    slug: "servicios-profesionales",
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
    slug: "agencias-marketing",
    eyebrow: "Specialization",
    title: "Automation for marketing agencies",
    subtitle:
      "The industry where we have the most cases. We know how an agency runs from the inside: the accounts, the reports, the deliverables, the pressure to scale without hiring half the world.",
    metaDescription:
      "Automation and software for marketing agencies across the Americas: reporting, account management, lead follow-up and internal processes.",
    intro:
      "An agency grows by serving more accounts, but every new account multiplies the reports, approvals and operational tasks. At some point the team spends more time managing than creating. That is where we come in.",
    challenges: [
      { icon: "file-text", title: "Reporting that eats up hours", body: "Every account needs its monthly report. Multiplied across all accounts, that is entire days of copying numbers between platforms." },
      { icon: "users", title: "Growth forces you to hire", body: "More clients should mean more margin, but they end up meaning more operations staff to carry the manual load." },
      { icon: "git-merge", title: "Tools that do not talk", body: "Meta Ads, Google Ads, the CRM, spreadsheets, clients' WhatsApp. Scattered information someone has to stitch together by hand." },
    ],
    solutions: [
      { title: "Automated reports per account", body: "We connect each client's platforms to a system that builds the report with metrics, comparisons and narrative. From three days a month to a review of a few minutes.", serviceSlug: "gestion-procesos" },
      { title: "Lead follow-up with no leaks", body: "Every lead that comes in from ads is captured, scored and answered in under two minutes. The team only handles the ones that are already warm.", serviceSlug: "tecnologias-emergentes" },
      { title: "Centralized internal workflows", body: "Approvals, deliverables and versions in one place, with traceability. No more reviews lost in WhatsApp threads.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "36 hrs/mo", label: "saved on reporting for a performance agency with 12 accounts" },
  },
  {
    slug: "servicios-profesionales",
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
    slug: "agencias-marketing",
    eyebrow: "Especialização",
    title: "Automação para agências de marketing",
    subtitle:
      "O setor onde mais acumulamos casos. Conhecemos a operação de uma agência por dentro: as contas, os relatórios, as entregas, a pressão de escalar sem contratar meio mundo.",
    metaDescription:
      "Automação e software para agências de marketing nas Américas: relatórios, gestão de contas, acompanhamento de leads e processos internos.",
    intro:
      "Uma agência cresce atendendo mais contas, mas cada conta nova multiplica os relatórios, as aprovações e as tarefas operacionais. Chega um ponto em que a equipe passa mais tempo administrando do que criando. É aí que entramos.",
    challenges: [
      { icon: "file-text", title: "Relatórios que consomem horas", body: "Cada conta pede seu relatório mensal. Multiplicado por todas as contas, são dias inteiros copiando e colando números entre plataformas." },
      { icon: "users", title: "Crescer obriga a contratar", body: "Mais clientes deveriam significar mais margem, mas acabam significando mais pessoal operacional para sustentar a carga manual." },
      { icon: "git-merge", title: "Ferramentas que não conversam", body: "Meta Ads, Google Ads, o CRM, as planilhas, o WhatsApp dos clientes. Informação dispersa que alguém precisa juntar à mão." },
    ],
    solutions: [
      { title: "Relatórios automáticos por conta", body: "Conectamos as plataformas de cada cliente a um sistema que gera o relatório com métricas, comparativos e narrativa. De três dias por mês para uma validação de minutos.", serviceSlug: "gestion-procesos" },
      { title: "Acompanhamento de leads sem perdas", body: "Cada lead que chega pelos anúncios é capturado, classificado e recebe resposta em menos de dois minutos. A equipe só atende os que já estão quentes.", serviceSlug: "tecnologias-emergentes" },
      { title: "Fluxos internos centralizados", body: "Aprovações, entregas e versões em um só lugar, com rastreabilidade. Nenhuma revisão perdida em conversas de WhatsApp.", serviceSlug: "desarrollo-software" },
    ],
    stat: { value: "36 h/mês", label: "economizadas em relatórios para uma agência de performance com 12 contas" },
  },
  {
    slug: "servicios-profesionales",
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
