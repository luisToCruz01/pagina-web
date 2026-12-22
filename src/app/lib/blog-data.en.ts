// Traducciones al inglés de los artículos de blog-data.ts, por slug.
import type { ArticleTranslation } from "./blog-i18n";

export const ARTICLES_EN: Record<string, ArticleTranslation> = {
  "recordatorios-de-citas-por-whatsapp": {
    category: "Clinics",
    title: "WhatsApp appointment reminders: how they work and what to say in the message",
    excerpt:
      "A reminder that reduces no-shows depends on two things: how it is triggered from the schedule and what it tells the patient. Here are both, with sample messages.",
    author: "RDMD Editorial",
    dateLabel: "December 21, 2026",
    readingTime: "6 min read",
    imageAlt: "Typographic cover: WhatsApp appointment reminders: how they work and what to say in the message",
    hook: "Many clinics already send reminders on WhatsApp. Some see a fuller schedule and others keep the same empty slots. The difference lies in what happens before and after the message goes out.",
    blocks: [
      { type: "p", text: "WhatsApp is the channel where patients in the Dominican Republic already read and reply. That is why almost every private clinic uses it to remind patients of appointments, though in very different ways: from the receptionist who copies and pastes the same text from a phone, to the system that sends each message on its own, at the same time, with each patient's details." },
      { type: "p", text: "In our article on reducing no-shows we covered the basic confirmation sequence. Here we go into the practical detail: what happens behind the scenes when a reminder goes out automatically, what the clinic needs to have one, what to write in each message and what to do with the replies." },

      { type: "h2", text: "From the schedule to the message", id: "de-la-agenda-al-mensaje" },
      { type: "p", text: "An automatic reminder is a rule connected to the schedule. Each appointment already has a date, time, patient, phone number and specialist. At a fixed time, the system checks the next day's appointments and sends each patient a message with their own details. Nobody has to remember to do it, and on days with a full waiting room the reminder goes out just like on quiet days." },
      { type: "p", text: "For that to work, the clinic needs four pieces:" },
      { type: "list", items: [
        "A digital schedule where every appointment has the patient's full phone number, including the country code.",
        "A base text for each moment: when booking, the day before and the same day if there was no reply.",
        "A WhatsApp business account the messages are sent from.",
        "A place where replies are recorded, so the schedule shows who confirmed and who did not.",
      ]},
      { type: "p", text: "If the schedule lives in a notebook or on loose sheets today, that is the first step. Without a digital schedule there is nowhere to pull the message details from." },

      { type: "h2", text: "The number the messages come from", id: "numero-de-envio" },
      { type: "p", text: "Sending automatic messages to many patients is done through the official WhatsApp channel for businesses, Meta's platform, not from the phone app. The official channel has three rules worth knowing from the start." },
      { type: "list", items: [
        "Messages the clinic starts use templates approved by Meta. Each template has variable fields, such as the name, date and time, that the system fills in on every send. They are approved once and reused.",
        "The patient must have agreed to receive messages from the clinic. This is handled at booking, with a question from the front desk or a checkbox on the form.",
        "Messages started by the business have a per-message cost set by Meta according to the message type and the country.",
      ]},
      { type: "p", text: "In return, sending is stable, the number is verified in the clinic's name and it does not run the risk of being blocked that a personal phone faces when it sends many identical messages. When the patient replies, a window opens to talk with them without needing a template." },

      { type: "stat", value: "24 hours", label: "the window a patient's reply opens for free conversation on the official WhatsApp channel" },

      { type: "h2", text: "What to say: three sample messages", id: "mensajes-de-ejemplo" },
      { type: "p", text: "These texts are a starting point to adapt to each clinic's tone. Whatever is in brackets is filled in automatically from the schedule." },
      { type: "list", items: [
        "When booking: Hello [name], we confirm your appointment with [specialist] on [day and date] at [time] at [clinic], [address]. Please remember to bring [prior instructions]. If you need to change the appointment, reply to this message.",
        "The day before: Hello [name], this is a reminder of your appointment tomorrow at [time] with [specialist]. Can you confirm you will attend? You can choose Confirm, Reschedule or Cancel.",
        "The same day, only if there was no reply: Hello [name], we look forward to seeing you today at [time] at [clinic]. If you can no longer make it, let us know here and we will find you another time.",
      ]},
      { type: "p", text: "On the official channel, the three options in the second message can be quick reply buttons. The patient taps one and that is it, no typing. The less effort a reply takes, the more patients reply." },
      { type: "p", text: "Notice what the three messages have in common: they are short, they use the patient's and the specialist's names, they include all the details in the same text and they make it clear how to change or cancel. None of them sounds like a bill or a warning." },

      { type: "h2", text: "What happens when the patient replies", id: "cuando-el-paciente-responde" },
      { type: "p", text: "This is the most neglected part. A reminder that asks for confirmation, with a reply nobody reads in time, changes nothing on the schedule. Every possible reply needs a clear destination:" },
      { type: "list", items: [
        "Confirm: the appointment is marked as confirmed on the schedule, without anyone touching it.",
        "Reschedule: the patient receives available times to choose from, or is passed to the front desk with a notice and the context of the appointment.",
        "Cancel: the slot is freed on the schedule and can be offered to the waiting list.",
        "An open question, such as the price, parking or directions: it goes to a person at the front desk, who sees which appointment it is about before answering.",
      ]},
      { type: "p", text: "The rule is that no reply is left without an owner. Automation handles the repetitive part and leaves the front desk what needs judgment and a human touch." },

      { type: "callout", title: "Real case", body: "An aesthetics center with three treatment rooms sent reminders from the front desk phone, one by one, copying the same text every afternoon. Replies arrived mixed with Instagram inquiries and were sometimes seen hours later, when it was too late to offer the slot to another client. The center moved to the official channel with a template for each moment and reply buttons. Now confirmations are marked on the schedule automatically, cancellations free the slot right away and the front desk only receives the conversations that need a person." },

      { type: "h2", text: "Common mistakes when starting out", id: "errores-comunes" },
      { type: "list", items: [
        "Sending the reminder at a time when nobody sees it. It works better mid-morning or early afternoon the day before.",
        "Long messages with every clinic policy. What matters gets lost between paragraphs.",
        "Asking for confirmation without saying how to cancel. A patient who cannot come and does not know how to let you know simply does not show up.",
        "Using a number nobody answers. If the patient replies with a question and gets no answer, trust drops.",
        "Incomplete or mistyped phone numbers on the schedule. The message never arrives and nobody notices.",
      ]},

      { type: "h2", text: "Where to start", id: "por-donde-empezar" },
      { type: "p", text: "Before any tool, check three things: that the schedule has complete phone numbers, that the three messages are written in your clinic's tone and that it is decided who handles the replies that are not automatic. With that in place, connecting the schedule to the official WhatsApp channel is a matter of days." },
      { type: "p", text: "The result is a front desk that no longer spends the afternoon sending messages one by one, a schedule that shows at all times who is coming, and patients who receive care before they even arrive. If you want to see how this is set up at your clinic, our WhatsApp appointment reminders page explains how it works and what it includes." },
    ],
  },
  "como-reducir-ausencias-pacientes-clinica": {
    category: "Clinics",
    title: "How to reduce patient no-shows at your clinic",
    excerpt:
      "A patient who does not show up leaves a slot nobody else can use. With a clear confirmation process, that slot goes back on the schedule.",
    author: "RDMD Editorial",
    dateLabel: "December 14, 2026",
    readingTime: "6 min read",
    imageAlt: "Typographic cover: How to reduce patient no-shows at your clinic",
    hook: "Every appointment that turns into an empty slot mid-morning has a cause. That cause almost always shows up before the appointment, not on the day.",
    blocks: [
      { type: "p", text: "In a private clinic, the schedule is the main asset. A dental chair, an aesthetics room or a physical therapy table only produces when there is a patient in it. That is why a no-show weighs more than it seems: the specialist was already available, the front desk had already reserved the slot and, often, another patient wanted that time and was told there was no opening." },
      { type: "p", text: "Most no-shows can be anticipated and reduced. What works combines three things: understanding why patients miss appointments, confirming in a way that makes replying easy, and having a plan to fill the slot when someone cancels. In this article we go through each one." },

      { type: "h2", text: "Why patients miss appointments", id: "por-que-faltan" },
      { type: "p", text: "Before changing anything, it helps to look at the reasons. When a clinic reviews its no-shows from the last few months, the same causes tend to appear." },
      { type: "list", items: [
        "Forgetting: the appointment was booked two or three weeks ahead and the patient simply did not have it in mind.",
        "A change of plans nobody was told about: the patient knew they could not make it, but cancelling meant calling during office hours and waiting on hold.",
        "Unanswered questions: they were not sure about the price, the preparation or the address, and chose not to go rather than ask.",
        "Appointments booked by someone else: a relative booked for the patient and the notice never reached the right person.",
      ]},
      { type: "p", text: "None of these causes reflects badly on the patient or the clinic. They are friction in the process, and friction can be reduced." },

      { type: "h2", text: "Confirmation as a fixed part of the process", id: "confirmar-la-cita" },
      { type: "p", text: "In many clinics, confirmation depends on the receptionist having time to call the day before. On quiet days it happens. On days with a full waiting room, it gets done halfway. The result is that confirmation exists, but it is not consistent." },
      { type: "p", text: "The change is turning confirmation into a fixed step that always happens at the same time, regardless of how many people are at the front desk. In the Dominican Republic the natural channel is WhatsApp: it is where patients already write, read and reply. A well written message arrives, gets read and is answered with a single word." },
      { type: "p", text: "A simple sequence that works in most clinics:" },
      { type: "list", items: [
        "When booking: a message with the date, time, specialist's name, address and any preparation instructions.",
        "One day before: a reminder asking for confirmation, with clear options to confirm, reschedule or cancel.",
        "On the day, only if there was no reply: a short notice a few hours before, and an alert to the front desk so they know whom to call.",
      ]},

      { type: "stat", value: "3 messages", label: "when booking, one day before, and on the day if there was no reply: the basic confirmation sequence" },

      { type: "h2", text: "What to say in the message", id: "que-decir-en-el-mensaje" },
      { type: "p", text: "Tone matters as much as timing. A reminder that sounds like a bill or a scolding makes the patient put it off. One that sounds like care invites a reply." },
      { type: "list", items: [
        "Use the patient's name and the specialist's name. The message has to feel like it comes from their clinic, not from an anonymous system.",
        "Put all the details in the same message: date, time, address and what to bring. Every missing detail is a reason to postpone the reply.",
        "Make cancelling easy. A patient who lets you know they cannot come gives the slot back to the clinic; one who does not dare to cancel leaves a gap.",
        "End with a simple question that can be answered in one word.",
      ]},
      { type: "p", text: "The third point surprises many owners. It seems that making cancellation easy increases cancellations, but what it does is turn no-shows into cancellations with notice. And a cancellation with a day's notice is a slot that can still be filled." },

      { type: "h2", text: "What to do with the slot that opens up", id: "espacio-que-se-libera" },
      { type: "p", text: "Reducing no-shows is half the work. The other half is making use of the slots that open up when a patient reschedules or cancels." },
      { type: "p", text: "That is what an organized waiting list is for: patients who asked for an earlier appointment and found no opening, or who said they could come on short notice. When a slot opens up, the clinic messages them in order until someone takes it. If that list lives in a notebook or in the front desk's memory, it is rarely used in time. If it lives in the same system as the schedule, the notice can go out in minutes." },
      { type: "p", text: "It also helps to record every no-show with its reason, when it is known. After a few weeks of records you can see whether missed appointments cluster on a certain day, time slot or type of visit, and adjust the schedule accordingly." },

      { type: "callout", title: "Real case", body: "A dental clinic with two specialists confirmed appointments by phone whenever the front desk had time. On Mondays and Fridays, the busiest days, almost nobody got the call, and those were also the days with the most empty chairs. The clinic moved to a fixed WhatsApp sequence: a message when booking, a reminder the day before with the option to reschedule, and an alert to the front desk only for patients who did not reply. Within a few weeks, a good share of the no-shows became reschedules with advance notice, and the front desk stopped spending afternoons on the phone so it could attend to the patients in the waiting room." },

      { type: "h2", text: "Where to start", id: "por-donde-empezar" },
      { type: "p", text: "You do not need to change the clinic's whole system to see results. The first step is to measure: how many appointments are lost per week and on which days. The second is to set the confirmation sequence and the text of each message. The third is to connect that sequence to the schedule so it goes out on its own, without anyone having to remember." },
      { type: "p", text: "With those three steps running, the front desk gains time, the specialist works with a more predictable schedule and the patient is looked after before they even arrive. If you want to see how this is set up in your clinic, our WhatsApp appointment reminders page explains how it works and what it includes." },
    ],
  },
  "cuanto-cuesta-automatizar-un-proceso": {
    category: "Automation",
    title: "How much it costs to automate a process and how to calculate the return",
    excerpt:
      "Price matters less than you think. What decides whether an automation is worth it is how long it takes to pay for itself.",
    author: "RDMD Editorial",
    dateLabel: "June 8, 2026",
    readingTime: "6 min read",
    imageAlt: "Brass mechanical calculator and leather ledger on a walnut desk",
    hook: "The first question is always how much it costs. It is the wrong question. The right one is how long it takes to pay for itself.",
    blocks: [
      { type: "p", text: "When a founder asks to automate a process, the first thing they want to know is the price. That is natural. But price on its own says nothing. A thousand dollars is expensive to solve a problem that costs you a hundred a month, and cheap for one that costs you three thousand. The number that matters is not what it costs, but what not having it is costing you today." },
      { type: "p", text: "In this article we give you a concrete way to calculate it. It is the same math we do with you in the assessment, before proposing anything." },

      { type: "h2", text: "What the cost really includes", id: "costo-real" },
      { type: "p", text: "The price of an automation is not only what you pay to build it. There are three parts, and it helps to see them separately so you are not surprised later." },
      { type: "list", items: [
        "Build: the work of designing, connecting your tools and leaving the system running. It is a one-time payment, and it is the most visible part.",
        "Operation: what it costs to keep it running every month. It is usually low and predictable: servers, APIs, maybe a license. In well built systems, that is tens of dollars, not hundreds.",
        "Tuning: the time spent refining the system in the first weeks, when the cases nobody anticipated show up. This is concentrated at the start and then almost disappears.",
      ]},
      { type: "p", text: "An honest turnkey system gives you all three numbers from the start. If you only get the build price and the rest stays vague, that is where the costs you did not expect show up." },

      { type: "h2", text: "How to calculate what the process costs you today", id: "costo-actual" },
      { type: "p", text: "To know whether an automation is worth it, you first need to put a number on the current state. The math is simpler than it looks." },
      { type: "p", text: "Take the process you want to automate and answer three things: how many hours a month it takes across everyone who touches it, what an hour of those people is worth, and how much it costs you when that process fails. Multiply the hours by the hourly cost, add what you lose to errors, and you have the real monthly cost of the process as it stands today." },
      { type: "p", text: "Most people never do this math, which is why manual work feels free. It is not. It is just spread across salaries you already pay, so you do not see it as a separate line." },

      { type: "h2", text: "The number that decides: the payback period", id: "periodo-recuperacion" },
      { type: "p", text: "With both numbers in hand, calculating the return is straightforward. Divide the build cost by what the process costs you each month. The result is how many months it takes for the automation to pay for itself. From then on, what you used to spend on that process stays in the company." },
      { type: "p", text: "A round example. If building the system costs the same as what the process burns in three months, you start saving from month four. Anything that pays for itself in under six months is usually an easy decision. Between six and twelve, it deserves a closer look. Over a year, it is worth checking whether it was the right process to start with." },

      { type: "callout", title: "Real case", body: "An agency of eight people spent about 40 hours a month building client reports by hand, copying data between platforms. At their hourly cost, that was close to 1,200 dollars a month in time, not counting the errors that forced them to redo reports. The system to automate it cost the equivalent of a little over two months of that spend. From the third month on, those 40 hours and that money stayed in the agency, month after month." },

      { type: "stat", value: "2 months", label: "is how long the reporting automation took to pay for itself at an eight person agency" },

      { type: "h2", text: "The return that does not show up in the math", id: "retorno-invisible" },
      { type: "p", text: "The calculation above only measures hours and errors, because they are easy to put in numbers. But there is a return that does not fit in the spreadsheet and often weighs more than the direct savings." },
      { type: "list", items: [
        "Response time: a lead who gets an answer in seconds instead of hours closes more often. That is revenue, not just savings.",
        "Capacity without hiring: a team that stops doing repetitive work can take on more clients with the same people.",
        "Consistency: an automated process does the same thing every time. Quality stops depending on who had a good day.",
      ]},
      { type: "p", text: "We do not put these numbers in the payback calculation because they are harder to estimate and we do not want to sell you with inflated figures. But they exist, and in practice they are often the ones that change the business the most." },

      { type: "h2", text: "When the numbers do not work", id: "no-da" },
      { type: "p", text: "Sometimes the math comes out against it, and that is useful information too. If the process happens once a month, takes little time and almost never fails, automating it may cost more than it saves. In that case the honest thing is to tell you and not do it. Not every process deserves a system, and forcing one where it does not pay off is the fastest way to give automation a bad name in your company." },
      { type: "p", text: "That is why every project starts with this math, not with a proposal. If you want to know how long it would take for the automation of your heaviest process to pay for itself, we will run the numbers with you. If they do not work, we tell you, and you lose nothing." },
    ],
  },

  "que-procesos-automatizar-primero": {
    category: "Processes",
    title: "How to know which processes in your company to automate first",
    excerpt:
      "Not everything automates the same way. This is how to choose where to start so the first automation pays for the next ones.",
    author: "RDMD Editorial",
    dateLabel: "May 21, 2026",
    readingTime: "6 min read",
    imageAlt: "Leather folders in a row with a pen, order and priority",
    hook: "The question is not whether you should automate. It is what to automate first. And most people start with the wrong thing.",
    blocks: [
      { type: "p", text: "When a business decides to automate, it almost always starts with the most visible or most annoying thing. It sounds logical, but it is rarely the most profitable. The first automation should pay for the next ones, and for that you have to choose it with judgment, not intuition." },
      { type: "p", text: "In this article we share the method we use to decide where to start. It is the same one we apply in the assessment of every project." },

      { type: "h2", text: "First, list processes, not tasks", id: "lista-procesos" },
      { type: "p", text: "A task is copying a piece of data from an email into a spreadsheet. A process is everything that happens from the moment an order arrives until the customer receives their invoice. Automating isolated tasks gives small relief. Automating a full process changes how the business runs." },
      { type: "p", text: "Start by writing down the processes you repeat every week. You do not need an elegant diagram. A list in a spreadsheet is enough: process name, who does it, how often, how long it takes." },

      { type: "h2", text: "Score each process on three axes", id: "tres-ejes" },
      { type: "p", text: "With the list ready, score each process from 1 to 5 on three dimensions. The total gives you an objective priority, not a hunch." },
      { type: "list", items: [
        "Frequency: how often it happens. A daily process weighs more than a monthly one.",
        "Time: how many hours it takes per month across every time it is done.",
        "Error: how costly it is when something goes wrong. An error in invoicing costs more than one in an internal report.",
      ]},
      { type: "p", text: "The process with the highest score is usually the best candidate. Not the most urgent one in your head, but the one that concentrates the most time and risk." },

      { type: "h2", text: "Rule out what changes all the time", id: "descartar" },
      { type: "p", text: "Some processes look ideal for automation but change their rules every month. Automating something unstable is building on sand: you set it up, the criteria change, and you have to redo it. Those processes get stabilized first and automated afterwards." },
      { type: "p", text: "The warning sign is simple. If nobody on the team can explain the exact rules of the process without saying it depends, it is not ready to automate yet." },

      { type: "callout", title: "Real case", body: "A marketing agency had two candidates: monthly reporting for its 12 accounts and internal task assignment. Task assignment changed criteria every week depending on the team's workload. Reporting always followed the same steps. We started with reporting. Result: 36 hours a month freed up, and with that time back, the team was finally able to stabilize the assignment process and automate it later." },

      { type: "h2", text: "Start with something you can measure", id: "medible" },
      { type: "p", text: "The first automation has an extra job: convincing the rest of the team that this works. That is why it should be something whose result shows up in clear numbers. Hours saved, errors avoided, response time reduced. When the impact is visible, the next automations stop being a debate." },

      { type: "stat", value: "36 hrs/mo", label: "is what the first well chosen automation freed up at a single agency" },

      { type: "h2", text: "The right order, in short", id: "resumen" },
      { type: "p", text: "List full processes, not tasks. Score them by frequency, time and cost of error. Rule out the ones whose rules still change. And start with one whose result can be measured, so the first win funds the next ones." },
      { type: "p", text: "If you want us to run this assessment with you, it is exactly how every project starts. Free of charge, and if your case is not a fit for us, we tell you." },
    ],
  },

  "tu-equipo-no-es-lento": {
    category: "Processes",
    title: "Your team is not slow. Your process is.",
    excerpt:
      "When something gets lost or arrives late, the natural reaction is to look for who is responsible. Almost always, it is not a person.",
    author: "RDMD Editorial",
    dateLabel: "May 21, 2026",
    readingTime: "5 min read",
    imageAlt: "Brass mechanical gears, the parts of a system",
    hook: "You hire good people. And still things get lost, arrive late, get done twice. The problem is not who you hired.",
    blocks: [
      { type: "p", text: "There is a conversation that repeats itself in almost every small company that grows. Something falls through, someone asks whose fault it was, and the answer ends up being a person. The next time it happens again, with a different person. You change people and the problem stays." },
      { type: "p", text: "When the same error happens with different people, the error is not in the people. It is in the process around them." },

      { type: "h2", text: "The signal: the problem outlives the people", id: "senal" },
      { type: "p", text: "This is the simplest test. If you let go of whoever made the mistake, hire someone better, and two months later the same mistake comes back, it was not a talent problem. It was a process that trips up anyone who goes through it." },
      { type: "p", text: "Good processes make it hard to get things wrong. Bad ones make it a matter of time." },

      { type: "h2", text: "Where broken processes hide", id: "donde" },
      { type: "p", text: "Processes that fail rarely look like processes. They look like habits. Some signs you have a broken one:" },
      { type: "list", items: [
        "Knowledge lives in one person's head, and when that person is out, nobody knows how it is done.",
        "Information gets copied by hand from one place to another several times a day.",
        "To know the status of something, you have to ask in a chat instead of checking a system.",
        "The same data exists in three different places, and you are never sure which one is right.",
      ]},

      { type: "h2", text: "Why blaming the person is comfortable and expensive", id: "culpar" },
      { type: "p", text: "Blaming someone is quick and does not force you to change anything. Fixing the process is slower and forces you to look at how the business really works. That is why most people choose the first option, again and again, paying for the same error in installments." },
      { type: "p", text: "The company that decides to fix the process pays once. The one that keeps blaming the person pays every month." },

      { type: "callout", title: "Real case", body: "A content production studio kept losing reviews. Approvals got lost between email, Slack and WhatsApp. Every time, they blamed whoever let it slip. We replaced the scattered workflow with a system with automatic notifications, versioning and traceability. Zero lost reviews afterwards. And a team of six doubled how much content it approved per week, without hiring anyone." },

      { type: "stat", value: "2.5x", label: "more work approved per week, with the same team, after fixing the process instead of the person" },

      { type: "h2", text: "Change the question", id: "cambio" },
      { type: "p", text: "The next time something falls through, change the question. Instead of who did it, ask which part of the process allowed this to happen. That question leads to solutions that last. The other one only leads to looking for the next person to blame." },
      { type: "p", text: "Mapping and redesigning processes so that mistakes are hard to make is the core of what we do. If you want to see where yours is breaking down, let's start with an assessment." },
    ],
  },

  "como-preparar-tus-datos-para-automatizar": {
    category: "Data",
    title: "How to prepare your data to adopt automation successfully",
    excerpt:
      "Why clean, organized and accessible data is the foundation of reliable automation and better business results.",
    author: "RDMD Editorial",
    dateLabel: "July 18, 2026",
    readingTime: "5 min read",
    imageAlt: "Hands writing with a fountain pen on a sheet of paper on a wooden desk",
    hook: "An automation does exactly what the data tells it to. If the data is messy, you just automate the mess faster.",
    blocks: [
      { type: "p", text: "When an automation fails, the cause is almost never the tool. It is that the same customer shows up three times under different names, that dates come in two formats or that the information lives in one person's inbox. Before building, it pays to look at the data." },
      { type: "p", text: "The good news: you do not need a six month data project. You need to organize just enough for the process you are going to automate." },

      { type: "h2", text: "What it means to have data ready", id: "datos-listos" },
      { type: "p", text: "For a small or mid sized company, ready data means three concrete things." },
      { type: "list", items: [
        "Clean: no duplicates, no empty fields where it matters and a single format for dates, phone numbers and amounts.",
        "Organized: every piece of data has a fixed place. An order's status is always in the same column, not sometimes in a note.",
        "Accessible: the system can read it without anyone copying it by hand. It lives in a connected tool, not in a file on someone's desktop.",
      ]},

      { type: "h2", text: "Where to start", id: "empezar" },
      { type: "p", text: "You do not need to organize the whole company. Take the process you want to automate and follow this order." },
      { type: "list", items: [
        "List the data the process actually uses. It is usually less than people think.",
        "Find where each piece lives today: CRM, spreadsheets, email, WhatsApp, someone's memory.",
        "Choose a single source for each piece of data. If the customer's phone number is in three places, decide which one wins.",
        "Clean what already exists once, and set a rule so new data comes in right from the start.",
      ]},

      { type: "callout", title: "Real case", body: "A fashion e-commerce business in Bogotá wanted an agent to answer order status questions on WhatsApp. Before connecting it, the information on orders, exchanges and returns was unified in the store as the single source. With that in order, the agent resolves 78 percent of inquiries without human intervention." },

      { type: "stat", value: "78%", label: "of inquiries resolved without human intervention when the agent reads a single, organized data source" },

      { type: "h2", text: "Signs it is not ready yet", id: "senales" },
      { type: "list", items: [
        "Answering a simple question means checking two or three systems.",
        "There are spreadsheets with versions like final, final two or the good one.",
        "Only one person knows where certain information is.",
        "Reports for the same period show different numbers depending on who builds them.",
      ]},
      { type: "p", text: "If you recognize any of these, it is not a serious problem. It is the first step of the project. In the assessment we review the process data with you and tell you what to organize before automating, so the system works from day one." },
    ],
  },

  "que-es-un-agente-de-ia": {
    category: "Applied AI",
    title: "What an AI agent is and what it can do for a small business",
    excerpt:
      "No jargon. What an AI agent is, what it can do for a small business today, and where it is still not a good idea to use one.",
    author: "RDMD Editorial",
    dateLabel: "May 21, 2026",
    readingTime: "7 min read",
    imageAlt: "Orb of warm light in a dark office, intelligence at work",
    hook: "Everyone talks about AI agents. Few explain what they are without trying to sell you something. Here is the honest version for a small business.",
    blocks: [
      { type: "p", text: "The term AI agent gets used for everything, so it no longer means anything. Let's bring it down to something concrete and useful for a company that does not have a technology department." },

      { type: "h2", text: "What an agent is, in simple terms", id: "que-es" },
      { type: "p", text: "An AI agent is a program that understands what people write in plain language, decides what to do, and carries out an action. The difference from an old chatbot is that the chatbot only followed a fixed script. The agent understands the intent even when the question comes in a thousand different forms, and it can do things, not just answer." },
      { type: "p", text: "A concrete example. A customer writes to your WhatsApp: where is my order, what happened to my purchase, or has my package arrived. An old chatbot would need an exact match. An agent understands that the three questions are the same, looks up the order in your system, and replies with the real status." },

      { type: "h2", text: "What it can do for a small business today", id: "que-hace" },
      { type: "p", text: "Without overstating what exists today, these are the tasks where an agent already delivers:" },
      { type: "list", items: [
        "Handle repetitive inquiries 24 hours a day: hours, prices, stock, order status, returns.",
        "Capture and score leads as soon as they come in, and send the first message before they go cold.",
        "Read documents such as invoices or forms and extract the data without anyone typing it in.",
        "Book appointments and meetings by talking with the customer, without you moving your calendar by hand.",
      ]},

      { type: "h2", text: "Where it is still not a good fit", id: "donde-no" },
      { type: "p", text: "Being honest about the limits is part of doing it well. An agent is not yet the right tool for:" },
      { type: "list", items: [
        "Decisions that require fine human judgment, such as negotiating an important contract or handling a delicate complaint.",
        "Tasks where a mistake has serious consequences and there is no way to review before acting.",
        "Processes whose rules change constantly and nobody can define clearly.",
      ]},
      { type: "p", text: "The key is in the limits. A well built agent knows when it does not know, and at that moment it passes the conversation to a person instead of making up an answer." },

      { type: "callout", title: "Real case", body: "A fashion e-commerce business got the same questions all day: order status, size exchanges, returns. We connected an agent to its store. Today it resolves 78 percent of inquiries without human intervention, and only hands off to a person when it detects something out of the ordinary. Average response time dropped from four hours to ninety seconds." },

      { type: "stat", value: "78%", label: "of inquiries resolved without human intervention by a well scoped agent" },

      { type: "h2", text: "How to know if your business is ready", id: "listo" },
      { type: "p", text: "You do not need thousands of data points or a technical team. You need two things: a repetitive task that takes up your time today, and the information for the agent to do it well, such as your catalog, your frequently asked questions or your past conversations. With that you start small and expand." },
      { type: "p", text: "What matters is not installing AI just to say you have AI. It is applied to a concrete problem that costs you time or money today, and the result gets measured. If you want to see which task in your business makes sense to solve this way, let's talk." },
    ],
  },

  "del-prototipo-a-produccion": {
    category: "Strategy",
    title: "From prototype to production: how to scale an automation",
    excerpt:
      "The steps to take an automation from a test to daily operations, measure how it performs and grow it with confidence.",
    author: "RDMD Editorial",
    dateLabel: "August 11, 2026",
    readingTime: "6 min read",
    imageAlt: "Three monitors on and a desk lamp in a dimly lit office",
    hook: "Getting an automation to work in a test is the easy part. What separates an experiment from a system is that it is still working in month twelve.",
    blocks: [
      { type: "p", text: "Almost every automation starts the same way: someone builds a test, runs it with three cases and it works. The team gets excited. Two months later the test is still a test, or it broke the first week a different case came in and nobody trusted it again." },
      { type: "p", text: "Going to production is not pressing a button. It is work with clear steps, and when they are followed, the automation becomes part of how the company runs." },

      { type: "h2", text: "What changes between a test and production", id: "prueba-vs-produccion" },
      { type: "p", text: "A test answers a single question: can it be done. Production answers four more, and they all matter more." },
      { type: "list", items: [
        "Volume: the test processes ten cases. Production processes hundreds a month, at hours nobody is watching.",
        "Variety: in the test the data comes in clean. In real operations it arrives incomplete, duplicated or in another format.",
        "Failures: the test runs with someone watching. In production, when something fails, the system has to raise the alarm on its own.",
        "Owner: the test belongs to whoever built it. In production there has to be one person responsible for keeping it running.",
      ]},

      { type: "h2", text: "The steps to put it into operation", id: "pasos" },
      { type: "p", text: "This is the order we follow in every project. Skipping one almost always costs you later." },
      { type: "list", items: [
        "Define success with a number before building: hours saved, response time, errors per month. Without that number there is no way to know whether it works.",
        "Run in parallel: for two or three weeks the manual and automated processes coexist, and the results are compared case by case.",
        "Design the failure path: what happens when the automation cannot resolve something. It has to pass it to a person with full context, never go silent.",
        "Turn it on in stages: first one client, one type of request or one team. When that runs steadily, expand.",
        "Document and hand over: who reviews it, which alerts exist and what to do when they go off.",
      ]},

      { type: "callout", title: "Real case", body: "A performance agency in Mexico City automated the monthly reports for its 12 accounts. Before switching off the manual process, both systems ran together for a full cycle and were compared account by account. Today the team reviews each report in about four minutes and got back 36 hours a month that used to go into building reports." },

      { type: "h2", text: "How to measure that it is performing", id: "medir" },
      { type: "p", text: "An automation in production needs three signals in plain sight, reviewed weekly at the start and monthly once it is stable." },
      { type: "list", items: [
        "How many cases it processed and how many it finished without help.",
        "How many it passed to a person and why. If a reason repeats, that is the next improvement.",
        "The success number defined at the start, compared against the starting point.",
      ]},

      { type: "stat", value: "36 hrs", label: "recovered every month on reporting by a 12 account agency" },

      { type: "h2", text: "Scale with confidence", id: "escalar" },
      { type: "p", text: "When an automation has been stable for a couple of months, with failures handled well and numbers measured, it earns the right to grow: more volume, more clients, a second process connected to the first. Scaling something that is not yet reliable only multiplies the problem." },
      { type: "p", text: "If you have a test that worked and you do not know how to turn it into something the team uses every day, that is exactly the work we do. Let's talk." },
    ],
  },

  "como-los-agentes-de-ia-cambian-el-trabajo": {
    category: "Applied AI",
    title: "How AI agents are changing everyday work",
    excerpt:
      "How AI agents take over repetitive tasks, bring order to operations and raise team productivity.",
    author: "RDMD Editorial",
    dateLabel: "June 2, 2026",
    readingTime: "6 min read",
    imageAlt: "Office with leather armchairs and large windows in sunset light",
    hook: "The change is not that an agent does a person's job. It is that the person stops doing the part of the job that was never theirs to begin with.",
    blocks: [
      { type: "p", text: "Most teams have tasks nobody chose to do: copying data between systems, answering the same question twenty times a day, chasing approvals across three different channels. They are necessary, but they eat the hours the team could spend on clients, sales or quality." },
      { type: "p", text: "That is where AI agents are changing the day to day. They take those tasks, do them the same way every time and hand back to a person only what needs judgment." },

      { type: "h2", text: "What an agent does inside a process", id: "que-hace" },
      { type: "p", text: "An agent understands a request written in plain language, decides the next step and carries it out in your tools. In a real process it looks like this:" },
      { type: "list", items: [
        "It receives a request by WhatsApp, email or form and understands what is being asked even if it is written a thousand different ways.",
        "It looks up the information in your systems: orders, calendar, catalog, customer history.",
        "It takes the action: replies, books, updates the CRM or notifies the right person.",
        "It keeps a record of what it did, so anyone can review it later.",
      ]},

      { type: "h2", text: "Where you notice it first", id: "donde-se-nota" },
      { type: "list", items: [
        "Customer service: repetitive questions are answered in seconds, at any hour.",
        "Sales: every lead gets an immediate reply and is scored before anyone touches it.",
        "Internal operations: approvals, reminders and follow-ups stop depending on someone remembering.",
      ]},

      { type: "callout", title: "Real case", body: "A content production studio in Buenos Aires coordinated content approvals across email, Slack and WhatsApp. It was replaced with a system with automatic notifications and versioning. The team of six now approves 2.5 times more content per week, without hiring anyone." },

      { type: "stat", value: "2.5x", label: "more content approved per week with the same team of six" },

      { type: "h2", text: "What does not change", id: "lo-que-no-cambia" },
      { type: "p", text: "A well designed agent has clear limits. Delicate decisions, negotiations and complex complaints stay in people's hands. The difference is that those people arrive with full context and with time to handle them well." },
      { type: "p", text: "That is why the change is felt by the team before it shows in the numbers: fewer interruptions, fewer pending tasks at the end of the day and more time for the work that really moves the company." },

      { type: "h2", text: "How to start", id: "empezar" },
      { type: "p", text: "Choose a repetitive task, with clear rules and enough volume to notice the difference. You start small, measure and expand. If you want to know which task in your company makes the most sense to hand to an agent, let's talk." },
    ],
  },
};
