/**
 * Artículos del blog RDMD.
 * Cada artículo se compone de bloques estructurados que alimentan la plantilla
 * ArticleTemplate. La tabla de contenidos se genera de los bloques tipo "h2".
 *
 * Reglas de copy (no negociable): español neutro, sin guiones tipográficos,
 * sin emojis, sin exclamaciones, sin buzzwords, sin AI-tells. Tono directo,
 * específico, educativo y honesto. Cada artículo enseña algo real y cierra
 * conectando con un servicio.
 */

export type Block =
  | { type: "h2"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; body: string }
  | { type: "stat"; value: string; label: string };

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  dateISO: string;
  dateLabel: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  hook: string;
  blocks: Block[];
  relatedSlugs: string[];
  /** true: el artículo solo aparece en /blog, no en la sección del home */
  hideFromHome?: boolean;
};

export const ARTICLES: Article[] = [
  {
    slug: "recordatorios-de-citas-por-whatsapp",
    category: "Clínicas",
    title: "Recordatorios de citas por WhatsApp: cómo funcionan y qué decir en el mensaje",
    excerpt:
      "Un recordatorio que reduce ausencias depende de dos cosas: cómo se dispara desde la agenda y qué le dice al paciente. Aquí están las dos, con mensajes de ejemplo.",
    author: "Editorial RDMD",
    dateISO: "2026-12-21",
    dateLabel: "21 de diciembre, 2026",
    readingTime: "6 min de lectura",
    image: "/blog/recordatorios-de-citas-por-whatsapp.webp",
    imageAlt: "Portada tipográfica: Recordatorios de citas por WhatsApp: cómo funcionan y qué decir en el mensaje",
    hook: "Muchas clínicas ya mandan recordatorios por WhatsApp. Algunas ven la agenda más llena y otras siguen con los mismos huecos. La diferencia está en lo que pasa antes y después de que el mensaje sale.",
    blocks: [
      { type: "p", text: "WhatsApp es el canal donde los pacientes en República Dominicana ya leen y responden. Por eso casi todas las clínicas privadas lo usan para recordar citas, aunque de formas muy distintas: desde la recepcionista que copia y pega el mismo texto desde su celular, hasta el sistema que envía cada mensaje solo, a la misma hora, con los datos de cada paciente." },
      { type: "p", text: "En nuestro artículo sobre cómo reducir las ausencias vimos la secuencia básica de confirmación. Aquí vamos al detalle práctico: qué pasa por dentro cuando un recordatorio sale de forma automática, qué necesita la clínica para tenerlo, qué conviene escribir en cada mensaje y qué hacer con las respuestas." },

      { type: "h2", text: "De la agenda al mensaje", id: "de-la-agenda-al-mensaje" },
      { type: "p", text: "Un recordatorio automático es una regla conectada a la agenda. Cada cita ya tiene fecha, hora, paciente, teléfono y especialista. A una hora fija, el sistema revisa las citas del día siguiente y le envía a cada paciente su mensaje con sus propios datos. Nadie tiene que acordarse de hacerlo, y los días con la sala llena el recordatorio sale igual que los días tranquilos." },
      { type: "p", text: "Para que eso funcione, la clínica necesita cuatro piezas:" },
      { type: "list", items: [
        "Una agenda digital donde cada cita tenga el teléfono del paciente completo, con el código de país.",
        "Un texto base para cada momento: al agendar, el día anterior y el mismo día si no hubo respuesta.",
        "Una cuenta de WhatsApp para empresas desde la que salen los mensajes.",
        "Un lugar donde quedan registradas las respuestas, para que la agenda muestre quién confirmó y quién no.",
      ]},
      { type: "p", text: "Si hoy la agenda vive en una libreta o en hojas sueltas, ese es el primer paso. Sin una agenda digital no hay de dónde sacar los datos para el mensaje." },

      { type: "h2", text: "El número desde el que salen los mensajes", id: "numero-de-envio" },
      { type: "p", text: "Enviar mensajes automáticos a muchos pacientes se hace por la vía oficial de WhatsApp para empresas, la plataforma de Meta, y no desde la aplicación del celular. La vía oficial tiene tres reglas que conviene conocer desde el principio." },
      { type: "list", items: [
        "Los mensajes que inicia la clínica usan plantillas aprobadas por Meta. Cada plantilla tiene espacios variables, como el nombre, la fecha y la hora, que el sistema llena en cada envío. Se aprueban una vez y se reutilizan.",
        "El paciente tiene que haber aceptado recibir mensajes de la clínica. Se resuelve al agendar, con una pregunta de recepción o una casilla en el formulario.",
        "Los mensajes iniciados por la empresa tienen un costo por envío que fija Meta según el tipo de mensaje y el país.",
      ]},
      { type: "p", text: "A cambio, el envío es estable, el número queda verificado a nombre de la clínica y no corre el riesgo de bloqueo que tiene un celular personal cuando manda muchos mensajes iguales. Cuando el paciente responde, se abre una ventana para conversar con él sin necesidad de plantilla." },

      { type: "stat", value: "24 horas", label: "la ventana que abre la respuesta del paciente para conversar libremente por la vía oficial de WhatsApp" },

      { type: "h2", text: "Qué decir: tres mensajes de ejemplo", id: "mensajes-de-ejemplo" },
      { type: "p", text: "Estos textos sirven de base para adaptar al tono de cada clínica. Lo que está entre corchetes se llena solo desde la agenda." },
      { type: "list", items: [
        "Al agendar: Hola [nombre], le confirmamos su cita con [especialista] el [día y fecha] a las [hora] en [clínica], [dirección]. Recuerde traer [indicación previa]. Si necesita cambiar la cita, responda a este mensaje.",
        "Un día antes: Hola [nombre], le recordamos su cita de mañana a las [hora] con [especialista]. ¿Nos confirma su asistencia? Puede elegir Confirmar, Reprogramar o Cancelar.",
        "El mismo día, solo si no hubo respuesta: Hola [nombre], le esperamos hoy a las [hora] en [clínica]. Si ya no puede venir, avísenos por aquí y le buscamos otro horario.",
      ]},
      { type: "p", text: "En la vía oficial, las tres opciones del segundo mensaje pueden ir como botones de respuesta rápida. El paciente toca uno y listo, sin escribir. Cuanto menos esfuerzo pide la respuesta, más pacientes responden." },
      { type: "p", text: "Fíjate en lo que los tres mensajes tienen en común: son cortos, usan el nombre del paciente y del especialista, traen todos los datos en el mismo texto y dejan claro cómo cambiar o cancelar. Ninguno suena a cobro ni a advertencia." },

      { type: "h2", text: "Qué pasa cuando el paciente responde", id: "cuando-el-paciente-responde" },
      { type: "p", text: "Esta es la parte que más se descuida. Un recordatorio que pide confirmar y cuya respuesta nadie lee a tiempo no cambia nada en la agenda. Cada respuesta posible necesita un destino claro:" },
      { type: "list", items: [
        "Confirmar: la cita se marca como confirmada en la agenda, sin que nadie tenga que tocarla.",
        "Reprogramar: el paciente recibe horarios disponibles para elegir, o pasa a recepción con un aviso y el contexto de su cita.",
        "Cancelar: el espacio se libera en la agenda y se puede ofrecer a la lista de espera.",
        "Una pregunta abierta, como el precio, el parqueo o cómo llegar: pasa a una persona de recepción, que ve de qué cita se trata antes de contestar.",
      ]},
      { type: "p", text: "La regla es que ninguna respuesta se quede sin dueño. Lo automático resuelve lo repetitivo y deja a la recepción lo que necesita criterio y trato humano." },

      { type: "callout", title: "Caso real", body: "Un centro de estética con tres cabinas enviaba los recordatorios desde el celular de la recepción, uno por uno, copiando el mismo texto cada tarde. Las respuestas llegaban mezcladas con consultas de Instagram y a veces se veían horas después, cuando ya no daba tiempo de ofrecer el espacio a otra clienta. El centro pasó a la vía oficial con una plantilla para cada momento y botones de respuesta. Ahora las confirmaciones se marcan solas en la agenda, las cancelaciones liberan el espacio en el momento y la recepción solo recibe las conversaciones que necesitan a una persona." },

      { type: "h2", text: "Errores comunes al empezar", id: "errores-comunes" },
      { type: "list", items: [
        "Enviar el recordatorio a una hora en que nadie lo ve. Funciona mejor a media mañana o a primera hora de la tarde del día anterior.",
        "Mensajes largos con todas las políticas de la clínica. Lo importante se pierde entre párrafos.",
        "Pedir confirmación sin decir cómo cancelar. El paciente que no puede ir y no sabe cómo avisar simplemente no va.",
        "Usar un número que nadie atiende. Si el paciente responde con una duda y no recibe respuesta, la confianza baja.",
        "Teléfonos incompletos o mal escritos en la agenda. El mensaje nunca llega y nadie se entera.",
      ]},

      { type: "h2", text: "Por dónde empezar", id: "por-donde-empezar" },
      { type: "p", text: "Antes de cualquier herramienta, revisa tres cosas: que la agenda tenga los teléfonos completos, que los tres mensajes estén escritos con el tono de tu clínica y que esté decidido quién atiende las respuestas que no son automáticas. Con eso resuelto, conectar la agenda a la vía oficial de WhatsApp es un trabajo de días." },
      { type: "p", text: "El resultado es una recepción que deja de pasar la tarde enviando mensajes uno por uno, una agenda que muestra en todo momento quién viene, y pacientes que reciben atención desde antes de llegar. Si quieres ver cómo se arma esto en tu clínica, en nuestra página de Recordatorios de citas por WhatsApp explicamos cómo funciona y qué incluye." },
    ],
    relatedSlugs: ["como-reducir-ausencias-pacientes-clinica", "que-procesos-automatizar-primero"],
  },

  {
    slug: "como-reducir-ausencias-pacientes-clinica",
    category: "Clínicas",
    title: "Cómo reducir las ausencias de pacientes en tu clínica",
    excerpt:
      "Un paciente que no llega deja un espacio que nadie más puede usar. Con un proceso claro de confirmación, ese espacio vuelve a la agenda.",
    author: "Editorial RDMD",
    dateISO: "2026-12-14",
    dateLabel: "14 de diciembre, 2026",
    readingTime: "6 min de lectura",
    image: "/blog/como-reducir-ausencias-pacientes-clinica.webp",
    imageAlt: "Portada tipográfica: Cómo reducir las ausencias de pacientes en tu clínica",
    hook: "Cada cita que se convierte en un hueco a media mañana tiene una causa. Casi siempre esa causa aparece antes de la cita, no el mismo día.",
    blocks: [
      { type: "p", text: "En una clínica privada, la agenda es el activo principal. Un sillón dental, una cabina de estética o una camilla de fisioterapia solo producen cuando hay un paciente en ellos. Por eso una ausencia pesa más de lo que parece: el especialista ya estaba disponible, la recepción ya reservó el espacio y, muchas veces, otro paciente quería ese horario y se le dijo que no había cupo." },
      { type: "p", text: "La mayoría de las ausencias se pueden prever y reducir. Lo que funciona combina tres cosas: entender por qué falta el paciente, confirmar la cita de una forma que facilite responder y tener un plan para llenar el espacio cuando alguien cancela. En este artículo repasamos cada una." },

      { type: "h2", text: "Por qué faltan los pacientes", id: "por-que-faltan" },
      { type: "p", text: "Antes de cambiar nada, conviene mirar las razones. Cuando una clínica revisa sus ausencias de los últimos meses, suelen aparecer las mismas causas." },
      { type: "list", items: [
        "Olvido: la cita se agendó con dos o tres semanas de anticipación y el paciente simplemente no la tenía presente.",
        "Un cambio de planes que no se avisó: el paciente sabía que no podía ir, pero cancelar implicaba llamar en horario de oficina y esperar en línea.",
        "Dudas sin resolver: no estaba seguro del precio, de la preparación previa o de la dirección, y prefirió no ir antes que preguntar.",
        "Citas reservadas por otra persona: un familiar agendó por el paciente y el aviso nunca llegó a quien tenía que llegar.",
      ]},
      { type: "p", text: "Ninguna de estas causas habla mal del paciente ni de la clínica. Son fricciones del proceso, y las fricciones se pueden reducir." },

      { type: "h2", text: "La confirmación como parte fija del proceso", id: "confirmar-la-cita" },
      { type: "p", text: "En muchas clínicas la confirmación depende de que la recepcionista tenga tiempo de llamar el día anterior. Los días tranquilos se hace. Los días con la sala llena, se queda a medias. El resultado es que la confirmación existe, pero no es constante." },
      { type: "p", text: "El cambio está en convertir la confirmación en un paso fijo, que ocurra siempre y a la misma hora, sin depender de cuánta gente haya en recepción. En República Dominicana el canal natural es WhatsApp: es donde los pacientes ya escriben, leen y responden. Un mensaje bien hecho llega, se lee y se contesta con una sola palabra." },
      { type: "p", text: "Una secuencia sencilla que funciona en la mayoría de las clínicas:" },
      { type: "list", items: [
        "Al agendar: un mensaje con la fecha, la hora, el nombre del especialista, la dirección y cualquier indicación previa.",
        "Un día antes: un recordatorio que pide confirmar, con opciones claras para confirmar, reprogramar o cancelar.",
        "El mismo día, solo si no hubo respuesta: un aviso breve unas horas antes, y una alerta a recepción para saber a quién llamar.",
      ]},

      { type: "stat", value: "3 mensajes", label: "al agendar, un día antes y el mismo día si no hubo respuesta: la secuencia básica de confirmación" },

      { type: "h2", text: "Qué decir en el mensaje", id: "que-decir-en-el-mensaje" },
      { type: "p", text: "El tono importa tanto como el momento. Un recordatorio que suena a cobro o a regaño hace que el paciente lo deje para después. Uno que suena a atención lo invita a responder." },
      { type: "list", items: [
        "Usar el nombre del paciente y el del especialista. El mensaje tiene que sentirse de su clínica, no de un sistema anónimo.",
        "Poner los datos completos en el mismo mensaje: fecha, hora, dirección y qué traer. Cada dato que falta es una razón para posponer la respuesta.",
        "Hacer que cancelar sea fácil. Un paciente que avisa que no puede ir le devuelve el espacio a la clínica; uno que no se atreve a cancelar deja el hueco.",
        "Cerrar con una pregunta simple que se responda con una palabra.",
      ]},
      { type: "p", text: "El tercer punto sorprende a muchos dueños. Parece que facilitar la cancelación aumenta las cancelaciones, pero lo que hace es convertir ausencias en cancelaciones avisadas. Y una cancelación avisada con un día de anticipación es un espacio que todavía se puede llenar." },

      { type: "h2", text: "Qué hacer con el espacio que se libera", id: "espacio-que-se-libera" },
      { type: "p", text: "Reducir las ausencias es la mitad del trabajo. La otra mitad es aprovechar los espacios que quedan libres cuando un paciente reprograma o cancela." },
      { type: "p", text: "Para eso sirve una lista de espera ordenada: pacientes que pidieron una cita antes y no encontraron horario, o que dijeron que podían ir con poco aviso. Cuando se libera un espacio, la clínica les escribe en orden hasta que alguien lo toma. Si esa lista vive en una libreta o en la memoria de recepción, casi nunca se usa a tiempo. Si vive en el mismo sistema que la agenda, el aviso puede salir en minutos." },
      { type: "p", text: "También ayuda registrar cada ausencia con su motivo, cuando se conoce. Con unas semanas de registros se ve si las faltas se concentran en un día, en un horario o en un tipo de consulta, y la agenda se ajusta en consecuencia." },

      { type: "callout", title: "Caso real", body: "Una clínica odontológica con dos especialistas confirmaba las citas por teléfono cuando la recepción tenía tiempo. Los lunes y los viernes, los días más llenos, casi nadie recibía la llamada, y eran también los días con más sillones vacíos. La clínica pasó a una secuencia fija por WhatsApp: mensaje al agendar, recordatorio el día anterior con opción de reprogramar y alerta a recepción solo de los pacientes que no respondían. En pocas semanas, buena parte de las ausencias se convirtieron en reprogramaciones avisadas con tiempo, y la recepción dejó de pasar las tardes llamando para atender a los pacientes que estaban en la sala." },

      { type: "h2", text: "Por dónde empezar", id: "por-donde-empezar" },
      { type: "p", text: "No hace falta cambiar todo el sistema de la clínica para ver resultados. El primer paso es medir: cuántas citas se pierden por semana y en qué días. El segundo es fijar la secuencia de confirmación y el texto de cada mensaje. El tercero es conectar esa secuencia con la agenda para que salga sola, sin que nadie tenga que acordarse." },
      { type: "p", text: "Con esos tres pasos en marcha, la recepción gana tiempo, el especialista trabaja con una agenda más predecible y el paciente recibe atención desde antes de llegar. Si quieres ver cómo se arma esto en tu clínica, en nuestra página de Recordatorios de citas por WhatsApp explicamos cómo funciona y qué incluye." },
    ],
    relatedSlugs: ["que-procesos-automatizar-primero", "tu-equipo-no-es-lento"],
  },

  {
    slug: "cuanto-cuesta-automatizar-un-proceso",
    category: "Automatización",
    title: "Cuánto cuesta automatizar un proceso y cómo calcular el retorno",
    excerpt:
      "El precio importa menos de lo que crees. Lo que decide si una automatización vale la pena es en cuánto tiempo se paga sola.",
    author: "Editorial RDMD",
    dateISO: "2026-06-08",
    dateLabel: "8 de junio, 2026",
    readingTime: "6 min de lectura",
    image: "/blog/cuanto-cuesta-automatizar-un-proceso.webp",
    imageAlt: "Calculadora mecánica de bronce y libro mayor de cuero sobre escritorio de nogal",
    hook: "La primera pregunta siempre es cuánto cuesta. Es la pregunta equivocada. La buena es en cuánto tiempo se paga sola.",
    blocks: [
      { type: "p", text: "Cuando un fundador pide automatizar un proceso, lo primero que quiere saber es el precio. Es natural. Pero el precio aislado no dice nada. Mil dólares es caro para resolver un problema que te cuesta cien al mes, y barato para uno que te cuesta tres mil. El número que importa no es cuánto cuesta, sino cuánto te está costando hoy no tenerlo." },
      { type: "p", text: "En este artículo te damos la forma concreta de calcularlo. Es la misma cuenta que hacemos contigo en el diagnóstico, antes de proponerte nada." },

      { type: "h2", text: "Qué incluye de verdad el costo", id: "costo-real" },
      { type: "p", text: "El precio de una automatización no es solo lo que pagas por construirla. Hay tres partes, y conviene verlas separadas para no llevarte sorpresas." },
      { type: "list", items: [
        "Construcción: el trabajo de diseñar, conectar tus herramientas y dejar el sistema funcionando. Es un pago único, y es la parte más visible.",
        "Operación: lo que cuesta mantenerlo corriendo cada mes. Suele ser bajo y predecible: servidores, APIs, alguna licencia. En sistemas bien hechos, son decenas de dólares, no cientos.",
        "Ajuste: el tiempo de afinar el sistema en las primeras semanas, cuando aparecen los casos que nadie había anticipado. Esto se concentra al principio y después casi desaparece.",
      ]},
      { type: "p", text: "Un sistema llave en mano honesto te dice las tres cifras desde el inicio. Si solo te dan el precio de construcción y el resto queda en la niebla, ahí es donde aparecen los costos que no esperabas." },

      { type: "h2", text: "Cómo calcular lo que el proceso te cuesta hoy", id: "costo-actual" },
      { type: "p", text: "Para saber si una automatización vale la pena, primero hay que ponerle número al estado actual. La cuenta es más simple de lo que parece." },
      { type: "p", text: "Toma el proceso que quieres automatizar y responde tres cosas: cuántas horas al mes consume entre todas las personas que lo tocan, cuánto vale una hora de esas personas, y cuánto te cuesta cuando ese proceso falla. Multiplica las horas por el costo por hora, suma lo que pierdes en errores, y tienes el costo mensual real del proceso tal como está hoy." },
      { type: "p", text: "La mayoría nunca hace esta cuenta y por eso el costo del trabajo manual se siente gratis. No lo es. Solo está repartido en sueldos que ya pagas, así que no lo ves como una línea aparte." },

      { type: "h2", text: "El número que decide: el periodo de recuperación", id: "periodo-recuperacion" },
      { type: "p", text: "Con las dos cifras en la mano, el cálculo del retorno es directo. Divide el costo de construcción entre lo que el proceso te cuesta cada mes. El resultado es en cuántos meses la automatización se paga sola. De ahí en adelante, lo que antes gastabas en ese proceso se queda en la empresa." },
      { type: "p", text: "Un ejemplo redondo. Si construir el sistema cuesta lo mismo que el proceso te quema en tres meses, a partir del mes cuatro estás ahorrando. Cualquier cosa que se pague sola en menos de seis meses suele ser una decisión fácil. Entre seis y doce, hay que mirar más de cerca. Más de un año, conviene revisar si era el proceso correcto para empezar." },

      { type: "callout", title: "Caso real", body: "Una agencia con ocho personas dedicaba unas 40 horas al mes a armar reportes de clientes a mano, copiando datos entre plataformas. A su costo por hora, eso eran cerca de 1.200 dólares mensuales en tiempo, sin contar los errores que obligaban a rehacer reportes. El sistema para automatizarlo costó lo equivalente a poco más de dos meses de ese gasto. Desde el tercer mes, esas 40 horas y ese dinero se quedaron en la agencia, mes tras mes." },

      { type: "stat", value: "2 meses", label: "fue lo que tardó en pagarse sola la automatización de reportería en una agencia de ocho personas" },

      { type: "h2", text: "El retorno que no aparece en la cuenta", id: "retorno-invisible" },
      { type: "p", text: "El cálculo anterior solo mide horas y errores, porque son fáciles de poner en números. Pero hay un retorno que no entra en la hoja y que muchas veces pesa más que el ahorro directo." },
      { type: "list", items: [
        "Tiempo de respuesta: un lead que recibe respuesta en segundos en vez de horas se cierra más seguido. Eso es ingreso, no solo ahorro.",
        "Capacidad sin contratar: el equipo que deja de hacer trabajo repetitivo puede tomar más clientes con la misma gente.",
        "Consistencia: un proceso automatizado hace lo mismo siempre. La calidad deja de depender de quién tuvo un buen día.",
      ]},
      { type: "p", text: "No metemos estos números en el cálculo de recuperación porque son más difíciles de estimar y no queremos venderte con cifras infladas. Pero existen, y en la práctica suelen ser los que más cambian el negocio." },

      { type: "h2", text: "Cuándo el número no da", id: "no-da" },
      { type: "p", text: "A veces la cuenta sale en contra, y eso también es información útil. Si el proceso ocurre una vez al mes, toma poco tiempo y casi nunca falla, automatizarlo puede costar más de lo que ahorra. En ese caso lo honesto es decírtelo y no hacerlo. No todo proceso merece un sistema, y forzar uno donde no rinde es la forma más rápida de que la automatización tenga mala fama en tu empresa." },
      { type: "p", text: "Por eso cada proyecto arranca con esta cuenta, no con una propuesta. Si quieres saber en cuánto tiempo se pagaría sola la automatización del proceso que más te pesa, hacemos el cálculo contigo. Si no da, te lo decimos, y no perdiste nada." },
    ],
    relatedSlugs: ["que-procesos-automatizar-primero", "tu-equipo-no-es-lento"],
  },

  {
    slug: "que-procesos-automatizar-primero",
    category: "Procesos",
    title: "Cómo saber qué procesos de tu empresa deberías automatizar primero",
    excerpt:
      "No todo se automatiza igual. Esta es la forma de elegir por dónde empezar para que la primera automatización pague las siguientes.",
    author: "Editorial RDMD",
    dateISO: "2026-05-21",
    dateLabel: "21 de mayo, 2026",
    readingTime: "6 min de lectura",
    image: "/blog/automatizar-primero.webp",
    imageAlt: "Carpetas de cuero en hilera con una pluma, orden y prioridad",
    hook: "La pregunta no es si deberías automatizar. Es qué automatizar primero. Y la mayoría empieza por lo equivocado.",
    blocks: [
      { type: "p", text: "Cuando un negocio decide automatizar, casi siempre empieza por lo más visible o lo más molesto. Suena lógico, pero rara vez es lo más rentable. La primera automatización debería pagar las siguientes, y para eso hay que elegirla con criterio, no por intuición." },
      { type: "p", text: "En este artículo te damos el método que usamos para decidir por dónde empezar. Es el mismo que aplicamos en el diagnóstico de cada proyecto." },

      { type: "h2", text: "Primero, lista los procesos, no las tareas", id: "lista-procesos" },
      { type: "p", text: "Una tarea es copiar un dato de un correo a una hoja. Un proceso es todo lo que pasa desde que llega el pedido hasta que el cliente recibe su factura. Automatizar tareas sueltas da alivios pequeños. Automatizar un proceso completo cambia cómo opera el negocio." },
      { type: "p", text: "Empieza escribiendo los procesos que repites cada semana. No hace falta un diagrama elegante. Una lista en una hoja basta: nombre del proceso, quién lo hace, cada cuánto, cuánto tiempo toma." },

      { type: "h2", text: "Califica cada proceso en tres ejes", id: "tres-ejes" },
      { type: "p", text: "Con la lista lista, califica cada proceso del 1 al 5 en tres dimensiones. La suma te da una prioridad objetiva, no una corazonada." },
      { type: "list", items: [
        "Frecuencia: qué tan seguido ocurre. Un proceso diario pesa más que uno mensual.",
        "Tiempo: cuántas horas consume al mes entre todas las veces que se hace.",
        "Error: qué tan caro sale cuando algo se hace mal. Un error en facturación cuesta más que uno en un reporte interno.",
      ]},
      { type: "p", text: "El proceso con el puntaje más alto suele ser el mejor candidato. No el más urgente en tu cabeza, sino el que más tiempo y riesgo concentra." },

      { type: "h2", text: "Descarta lo que cambia todo el tiempo", id: "descartar" },
      { type: "p", text: "Hay procesos que parecen ideales para automatizar pero cambian de reglas cada mes. Automatizar algo inestable es construir sobre arena: lo armas, cambia el criterio, y hay que rehacerlo. Esos procesos primero se estabilizan, después se automatizan." },
      { type: "p", text: "La señal de alerta es simple. Si nadie en el equipo puede explicarte las reglas exactas del proceso sin decir depende, todavía no está listo para automatizar." },

      { type: "callout", title: "Caso real", body: "Una agencia de marketing tenía dos candidatos: la reportería mensual de sus 12 cuentas y la asignación de tareas internas. La asignación cambiaba de criterio cada semana según la carga del equipo. La reportería seguía siempre los mismos pasos. Empezamos por la reportería. Resultado: 36 horas al mes liberadas, y con ese tiempo recuperado, el equipo por fin pudo estabilizar el proceso de asignación para automatizarlo después." },

      { type: "h2", text: "Empieza por algo que se pueda medir", id: "medible" },
      { type: "p", text: "La primera automatización tiene una función extra: convencer al resto del equipo de que esto funciona. Por eso conviene que sea algo cuyo resultado se vea en números claros. Horas ahorradas, errores evitados, tiempo de respuesta reducido. Cuando el impacto es visible, las siguientes automatizaciones dejan de ser una discusión." },

      { type: "stat", value: "36 hrs/mes", label: "fue lo que liberó la primera automatización bien elegida en una sola agencia" },

      { type: "h2", text: "El orden correcto, en resumen", id: "resumen" },
      { type: "p", text: "Lista procesos completos, no tareas. Califícalos por frecuencia, tiempo y costo del error. Descarta los que todavía cambian de reglas. Y empieza por uno cuyo resultado se pueda medir, para que la primera victoria financie las siguientes." },
      { type: "p", text: "Si quieres que hagamos este diagnóstico contigo, es exactamente con lo que arranca cada proyecto. Sin costo, y si tu caso no es para nosotros, te lo decimos." },
    ],
    relatedSlugs: ["tu-equipo-no-es-lento", "que-es-un-agente-de-ia"],
  },

  {
    slug: "tu-equipo-no-es-lento",
    category: "Procesos",
    title: "Tu equipo no es lento. Es tu proceso.",
    excerpt:
      "Cuando algo se pierde o llega tarde, la reacción natural es buscar al responsable. Casi siempre el responsable no es una persona.",
    author: "Editorial RDMD",
    dateISO: "2026-05-21",
    dateLabel: "21 de mayo, 2026",
    readingTime: "5 min de lectura",
    image: "/blog/proceso.webp",
    imageAlt: "Engranajes mecánicos de bronce, las partes de un sistema",
    hook: "Contratas buena gente. Y aun así las cosas se pierden, llegan tarde, se hacen dos veces. El problema no es a quién contrataste.",
    hideFromHome: true,
    blocks: [
      { type: "p", text: "Hay una conversación que se repite en casi todas las empresas pequeñas que crecen. Algo se cae, alguien pregunta de quién fue la culpa, y la respuesta termina siendo una persona. La próxima vez vuelve a pasar, con otra persona. Cambias gente y el problema sigue." },
      { type: "p", text: "Cuando el mismo error ocurre con personas distintas, el error no está en las personas. Está en el proceso que las rodea." },

      { type: "h2", text: "La señal: el problema sobrevive a la gente", id: "senal" },
      { type: "p", text: "Esta es la prueba más simple. Si despides a quien cometió el error, contratas a alguien mejor, y a los dos meses el mismo error reaparece, no era un problema de talento. Era un proceso que hace tropezar a cualquiera que pase por él." },
      { type: "p", text: "Los buenos procesos hacen que sea difícil equivocarse. Los malos hacen que sea cuestión de tiempo." },

      { type: "h2", text: "Dónde se esconden los procesos rotos", id: "donde" },
      { type: "p", text: "Los procesos que fallan rara vez se ven como procesos. Se ven como costumbres. Algunas señales de que tienes uno roto:" },
      { type: "list", items: [
        "El conocimiento vive en la cabeza de una persona, y cuando esa persona no está, nadie sabe cómo se hace.",
        "La información se copia a mano de un lugar a otro varias veces al día.",
        "Para saber el estado de algo, hay que preguntar en un chat en lugar de mirarlo en un sistema.",
        "El mismo dato existe en tres lugares distintos, y nunca estás seguro de cuál es el correcto.",
      ]},

      { type: "h2", text: "Por qué culpar a la persona es cómodo y caro", id: "culpar" },
      { type: "p", text: "Echarle la culpa a alguien es rápido y no obliga a cambiar nada. Arreglar el proceso es más lento y obliga a mirar cómo trabaja el negocio de verdad. Por eso la mayoría elige lo primero, una y otra vez, pagando el mismo error en cuotas." },
      { type: "p", text: "La empresa que decide arreglar el proceso paga una vez. La que sigue culpando a la persona paga cada mes." },

      { type: "callout", title: "Caso real", body: "Una productora de contenido perdía revisiones constantemente. Aprobaciones que se traspapelaban entre correo, Slack y WhatsApp. Cada vez culpaban a quien la había dejado pasar. Reemplazamos el flujo disperso por un sistema con notificaciones automáticas, versionado y trazabilidad. Cero revisiones perdidas después. Y un equipo de seis personas duplicó cuánto contenido aprobaba por semana, sin contratar a nadie." },

      { type: "stat", value: "2.5x", label: "más trabajo aprobado por semana, con el mismo equipo, tras arreglar el proceso en vez de la persona" },

      { type: "h2", text: "El cambio de pregunta", id: "cambio" },
      { type: "p", text: "La próxima vez que algo se caiga, cambia la pregunta. En lugar de quién fue, pregunta qué parte del proceso permitió que esto pasara. Esa pregunta lleva a soluciones que duran. La otra solo lleva a buscar al siguiente culpable." },
      { type: "p", text: "Mapear y rediseñar procesos para que sea difícil equivocarse es la base de lo que hacemos. Si quieres ver dónde se está cayendo el tuyo, empecemos por un diagnóstico." },
    ],
    relatedSlugs: ["que-procesos-automatizar-primero", "que-es-un-agente-de-ia"],
  },

  {
    slug: "como-preparar-tus-datos-para-automatizar",
    category: "Datos",
    title: "Cómo preparar tus datos para adoptar la automatización con éxito",
    excerpt:
      "Por qué tener datos limpios, ordenados y accesibles es la base de una automatización confiable y de mejores resultados en el negocio.",
    author: "Editorial RDMD",
    dateISO: "2026-07-18",
    dateLabel: "18 de julio, 2026",
    readingTime: "5 min de lectura",
    image: "/blog/preparar-datos.webp",
    imageAlt: "Manos escribiendo con pluma fuente sobre una hoja en un escritorio de madera",
    hook: "Una automatización hace exactamente lo que le dicen los datos. Si los datos están desordenados, automatizas el desorden más rápido.",
    blocks: [
      { type: "p", text: "Cuando una automatización falla, la causa casi nunca es la herramienta. Es que el cliente aparece tres veces con nombres distintos, que la fecha viene en dos formatos o que la información vive en el correo de una sola persona. Antes de construir, conviene mirar los datos." },
      { type: "p", text: "La buena noticia: no necesitas un proyecto de datos de seis meses. Necesitas ordenar lo justo para el proceso que vas a automatizar." },

      { type: "h2", text: "Qué significa tener datos listos", id: "datos-listos" },
      { type: "p", text: "Para una empresa pequeña o mediana, datos listos significa tres cosas concretas." },
      { type: "list", items: [
        "Limpios: sin duplicados, sin campos vacíos en lo importante y con un solo formato para fechas, teléfonos y montos.",
        "Ordenados: cada dato tiene un lugar fijo. El estado de un pedido siempre está en la misma columna, no a veces en una nota.",
        "Accesibles: el sistema puede leerlos sin que alguien los copie a mano. Están en una herramienta con conexión, no en un archivo en el escritorio de alguien.",
      ]},

      { type: "h2", text: "Por dónde empezar", id: "empezar" },
      { type: "p", text: "No hace falta ordenar toda la empresa. Toma el proceso que quieres automatizar y sigue este orden." },
      { type: "list", items: [
        "Lista los datos que el proceso usa de verdad. Suelen ser menos de los que se cree.",
        "Encuentra dónde vive cada uno hoy: CRM, hojas de cálculo, correo, WhatsApp, la memoria de alguien.",
        "Elige una sola fuente para cada dato. Si el teléfono del cliente está en tres lugares, decide cuál manda.",
        "Limpia una vez lo que ya existe y define una regla para que lo nuevo entre bien desde el inicio.",
      ]},

      { type: "callout", title: "Caso real", body: "Un e-commerce de moda en Bogotá quería que un agente respondiera por WhatsApp el estado de los pedidos. Antes de conectarlo, se unificó la información de pedidos, cambios y devoluciones en la tienda como única fuente. Con eso en orden, el agente resuelve el 78 por ciento de las consultas sin intervención humana." },

      { type: "stat", value: "78%", label: "de las consultas resueltas sin intervención humana cuando el agente lee una sola fuente de datos ordenada" },

      { type: "h2", text: "Las señales de que todavía no está listo", id: "senales" },
      { type: "list", items: [
        "Para responder una pregunta simple hay que revisar dos o tres sistemas.",
        "Hay hojas de cálculo con versiones como final, final dos o la buena.",
        "Solo una persona sabe dónde está cierta información.",
        "Los reportes de un mismo periodo dan números distintos según quién los arme.",
      ]},
      { type: "p", text: "Si reconoces alguna, no es un problema grave. Es el primer paso del proyecto. En el diagnóstico revisamos los datos del proceso contigo y te decimos qué ordenar antes de automatizar, para que el sistema funcione desde el primer día." },
    ],
    relatedSlugs: ["del-prototipo-a-produccion", "como-los-agentes-de-ia-cambian-el-trabajo"],
  },

  {
    slug: "que-es-un-agente-de-ia",
    category: "IA aplicada",
    title: "Qué es un agente de IA y para qué sirve en una empresa pequeña",
    excerpt:
      "Sin tecnicismos. Qué es un agente de IA, qué puede hacer hoy por un negocio pequeño, y dónde todavía no conviene usarlo.",
    author: "Editorial RDMD",
    dateISO: "2026-05-21",
    dateLabel: "21 de mayo, 2026",
    readingTime: "7 min de lectura",
    image: "/blog/agente-ia.webp",
    imageAlt: "Orbe de luz cálida en una oficina oscura, inteligencia presente",
    hook: "Todos hablan de agentes de IA. Pocos explican qué son sin venderte algo. Aquí va la versión honesta para un negocio pequeño.",
    blocks: [
      { type: "p", text: "El término agente de IA se usa para todo y por eso ya no significa nada. Vamos a aterrizarlo en algo concreto y útil para una empresa que no tiene un departamento de tecnología." },

      { type: "h2", text: "Qué es un agente, en simple", id: "que-es" },
      { type: "p", text: "Un agente de IA es un programa que entiende lo que le escriben en lenguaje normal, decide qué hacer, y ejecuta una acción. La diferencia con un chatbot viejo es que el chatbot solo seguía un guion fijo. El agente entiende la intención aunque la pregunta venga de mil formas distintas, y puede hacer cosas, no solo responder." },
      { type: "p", text: "Un ejemplo concreto. Un cliente escribe a tu WhatsApp donde esta mi pedido, donde anda lo que compre, o ya llego mi paquete. Un chatbot viejo necesitaría una coincidencia exacta. Un agente entiende que las tres preguntas son la misma, busca el pedido en tu sistema, y responde con el estado real." },

      { type: "h2", text: "Qué puede hacer hoy por un negocio pequeño", id: "que-hace" },
      { type: "p", text: "Sin exagerar lo que existe hoy, estas son las tareas donde un agente ya rinde de verdad:" },
      { type: "list", items: [
        "Atender consultas repetitivas las 24 horas: horarios, precios, stock, estado de pedidos, devoluciones.",
        "Capturar y clasificar leads en cuanto entran, y dar el primer mensaje antes de que se enfríen.",
        "Leer documentos como facturas o formularios y sacar los datos sin que nadie los transcriba.",
        "Agendar citas y reuniones conversando con el cliente, sin que tú muevas tu agenda a mano.",
      ]},

      { type: "h2", text: "Dónde todavía no conviene", id: "donde-no" },
      { type: "p", text: "Ser honesto sobre los límites es parte de hacerlo bien. Un agente todavía no es la herramienta correcta para:" },
      { type: "list", items: [
        "Decisiones que requieren criterio humano fino, como negociar un contrato importante o manejar una queja delicada.",
        "Tareas donde un error tiene consecuencias graves y no hay forma de revisar antes de actuar.",
        "Procesos que cambian de reglas constantemente y nadie puede definir con claridad.",
      ]},
      { type: "p", text: "La clave está en los límites. Un agente bien hecho sabe cuándo no sabe, y en ese momento pasa la conversación a una persona en lugar de inventar una respuesta." },

      { type: "callout", title: "Caso real", body: "Un e-commerce de moda recibía las mismas preguntas todo el día: estado de pedido, cambios de talla, devoluciones. Conectamos un agente a su tienda. Hoy resuelve el 78 por ciento de las consultas sin intervención humana, y solo escala a una persona cuando detecta algo fuera de lo común. El tiempo de respuesta promedio bajó de cuatro horas a noventa segundos." },

      { type: "stat", value: "78%", label: "de las consultas resueltas sin intervención humana por un agente bien acotado" },

      { type: "h2", text: "Cómo saber si tu negocio está listo", id: "listo" },
      { type: "p", text: "No necesitas miles de datos ni un equipo técnico. Necesitas dos cosas: una tarea repetitiva que hoy te consume tiempo, y la información para que el agente la haga bien, como tu catálogo, tus preguntas frecuentes o tus conversaciones anteriores. Con eso se empieza acotado y se amplía." },
      { type: "p", text: "Lo importante es no instalar IA para decir que tienes IA. Se aplica a un problema concreto que hoy te cuesta tiempo o dinero, y se mide el resultado. Si quieres ver qué tarea de tu negocio tiene sentido resolver así, conversemos." },
    ],
    relatedSlugs: ["que-procesos-automatizar-primero", "tu-equipo-no-es-lento"],
  },
  // Artículos basados en los temas del blog de Xirex. Solo aparecen en /blog (hideFromHome).
  {
    slug: "del-prototipo-a-produccion",
    category: "Estrategia",
    title: "Del prototipo a producción: cómo escalar una automatización",
    excerpt:
      "Los pasos para llevar una automatización de la prueba a la operación diaria, medir cómo rinde y hacerla crecer con confianza.",
    author: "Editorial RDMD",
    dateISO: "2026-08-11",
    dateLabel: "11 de agosto, 2026",
    readingTime: "6 min de lectura",
    image: "/blog/del-prototipo-a-produccion.webp",
    imageAlt: "Tres monitores encendidos y una lámpara de escritorio en una oficina en penumbra",
    hook: "Que una automatización funcione en una prueba es la parte fácil. Lo que separa un experimento de un sistema es que siga funcionando el mes doce.",
    hideFromHome: true,
    blocks: [
      { type: "p", text: "Casi todas las automatizaciones empiezan igual: alguien arma una prueba, la corre con tres casos y funciona. El equipo se entusiasma. Dos meses después la prueba sigue siendo prueba, o se rompió la primera semana que entró un caso distinto y nadie volvió a confiar en ella." },
      { type: "p", text: "Pasar a producción no es apretar un botón. Es un trabajo con pasos claros, y cuando se respetan, la automatización se vuelve parte de cómo opera la empresa." },

      { type: "h2", text: "Qué cambia entre una prueba y producción", id: "prueba-vs-produccion" },
      { type: "p", text: "Una prueba responde una sola pregunta: se puede hacer. Producción responde otras cuatro, y todas importan más." },
      { type: "list", items: [
        "Volumen: la prueba procesa diez casos. Producción procesa cientos al mes, en horarios que nadie vigila.",
        "Variedad: en la prueba los datos vienen limpios. En la operación real llegan incompletos, duplicados o en otro formato.",
        "Fallas: la prueba se corre con alguien mirando. En producción, cuando algo falla, el sistema tiene que avisar solo.",
        "Dueño: la prueba es de quien la armó. En producción tiene que haber una persona responsable de que siga funcionando.",
      ]},

      { type: "h2", text: "Los pasos para llevarla a operación", id: "pasos" },
      { type: "p", text: "Este es el orden que seguimos en cada proyecto. Saltarse uno casi siempre se paga después." },
      { type: "list", items: [
        "Definir el éxito con un número antes de construir: horas ahorradas, tiempo de respuesta, errores por mes. Sin ese número no hay forma de saber si funciona.",
        "Correr en paralelo: durante dos o tres semanas el proceso manual y el automático conviven, y se comparan los resultados caso por caso.",
        "Diseñar el camino de error: qué pasa cuando la automatización no puede resolver algo. Tiene que pasarlo a una persona con todo el contexto, nunca quedarse callada.",
        "Encender por partes: primero un cliente, un tipo de solicitud o un equipo. Cuando eso corre estable, se amplía.",
        "Documentar y entregar: quién la revisa, qué alertas existen y qué hacer cuando suenan.",
      ]},

      { type: "callout", title: "Caso real", body: "Una agencia de performance en CDMX automatizó los reportes mensuales de sus 12 cuentas. Antes de apagar el proceso manual, los dos sistemas corrieron juntos un ciclo completo y se compararon cuenta por cuenta. Hoy el equipo valida cada reporte en unos cuatro minutos y recuperó 36 horas al mes que antes se iban en armar reportes." },

      { type: "h2", text: "Cómo medir que está rindiendo", id: "medir" },
      { type: "p", text: "Una automatización en producción necesita tres señales a la vista, revisadas cada semana al inicio y cada mes cuando ya está estable." },
      { type: "list", items: [
        "Cuántos casos procesó y cuántos terminó sin ayuda.",
        "Cuántos pasó a una persona y por qué. Si un motivo se repite, es la siguiente mejora.",
        "El número de éxito que se definió al principio, comparado contra el punto de partida.",
      ]},

      { type: "stat", value: "36 hrs", label: "recuperadas cada mes en reportería por una agencia de 12 cuentas" },

      { type: "h2", text: "Escalar con confianza", id: "escalar" },
      { type: "p", text: "Cuando una automatización lleva un par de meses estable, con fallas bien manejadas y números medidos, se gana el derecho a crecer: más volumen, más clientes, un segundo proceso conectado al primero. Escalar algo que todavía no es confiable solo multiplica el problema." },
      { type: "p", text: "Si tienes una prueba que funcionó y no sabes cómo convertirla en algo que el equipo use todos los días, ese es exactamente el trabajo que hacemos. Conversemos." },
    ],
    relatedSlugs: ["como-preparar-tus-datos-para-automatizar", "cuanto-cuesta-automatizar-un-proceso"],
  },

  {
    slug: "como-los-agentes-de-ia-cambian-el-trabajo",
    category: "IA aplicada",
    title: "Cómo los agentes de IA están cambiando el trabajo diario",
    excerpt:
      "Cómo los agentes de IA se encargan de tareas repetitivas, ordenan la operación y suben la productividad de los equipos.",
    author: "Editorial RDMD",
    dateISO: "2026-06-02",
    dateLabel: "2 de junio, 2026",
    readingTime: "6 min de lectura",
    image: "/blog/agentes-trabajo.webp",
    imageAlt: "Oficina con sillones de cuero y grandes ventanales con luz de atardecer",
    hook: "El cambio no es que un agente haga el trabajo de una persona. Es que la persona deja de hacer la parte del trabajo que nunca debió ser suya.",
    hideFromHome: true,
    blocks: [
      { type: "p", text: "En la mayoría de los equipos hay tareas que nadie eligió hacer: copiar datos entre sistemas, responder la misma pregunta veinte veces al día, perseguir aprobaciones por tres canales distintos. Son necesarias, pero se comen las horas que el equipo podría dedicar a clientes, ventas o calidad." },
      { type: "p", text: "Ahí es donde los agentes de IA están cambiando el día a día. Toman esas tareas, las hacen siempre igual y devuelven a una persona solo lo que necesita criterio." },

      { type: "h2", text: "Qué hace un agente dentro de un proceso", id: "que-hace" },
      { type: "p", text: "Un agente entiende una solicitud escrita en lenguaje normal, decide el siguiente paso y lo ejecuta en tus herramientas. En un proceso real eso se ve así:" },
      { type: "list", items: [
        "Recibe una solicitud por WhatsApp, correo o formulario y entiende qué se pide aunque venga escrita de mil formas.",
        "Busca la información en tus sistemas: pedidos, agenda, catálogo, historial del cliente.",
        "Hace la acción: responde, agenda, actualiza el CRM o avisa a la persona correcta.",
        "Deja registro de lo que hizo, para que cualquiera pueda revisarlo después.",
      ]},

      { type: "h2", text: "Dónde se nota primero", id: "donde-se-nota" },
      { type: "list", items: [
        "Atención al cliente: las preguntas repetitivas se responden en segundos, a cualquier hora.",
        "Ventas: cada lead recibe respuesta inmediata y queda clasificado antes de que alguien lo toque.",
        "Operación interna: aprobaciones, recordatorios y seguimientos dejan de depender de que alguien se acuerde.",
      ]},

      { type: "callout", title: "Caso real", body: "Una productora de contenido en Buenos Aires coordinaba las aprobaciones de piezas entre correo, Slack y WhatsApp. Se reemplazó por un sistema con notificaciones automáticas y versionado. El equipo de seis personas hoy aprueba 2.5 veces más contenido por semana, sin contratar a nadie." },

      { type: "stat", value: "2.5x", label: "más contenido aprobado por semana con el mismo equipo de seis personas" },

      { type: "h2", text: "Lo que no cambia", id: "lo-que-no-cambia" },
      { type: "p", text: "Un agente bien diseñado tiene límites claros. Las decisiones delicadas, las negociaciones y las quejas complejas siguen en manos de personas. La diferencia es que esas personas llegan con el contexto completo y con tiempo para atenderlas bien." },
      { type: "p", text: "Por eso el cambio se siente en el equipo antes que en los números: menos interrupciones, menos tareas pendientes al final del día y más tiempo para el trabajo que de verdad mueve la empresa." },

      { type: "h2", text: "Cómo empezar", id: "empezar" },
      { type: "p", text: "Elige una tarea repetitiva, con reglas claras y volumen suficiente para notar la diferencia. Se empieza acotado, se mide y se amplía. Si quieres saber qué tarea de tu empresa tiene más sentido darle a un agente, conversemos." },
    ],
    relatedSlugs: ["que-es-un-agente-de-ia", "del-prototipo-a-produccion"],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export const ARTICLE_SLUGS = ARTICLES.map((a) => a.slug);
