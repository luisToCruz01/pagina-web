// Servicios RDMD en inglés. Mismo orden y slugs que services-data.ts.
import type { Service } from "./services-data";

export const SERVICES_EN: Service[] = [
  {
    slug: "gestion-procesos",
    eyebrow: "Processes",
    title: "Smart business process management",
    subtitle:
      "We map, optimize and automate the manual processes that take up your team's time, so they can focus on what actually moves the business.",
    metaDescription:
      "Business process mapping, optimization and automation for companies across the Americas. Less manual work, more capacity without hiring.",
    subServices: [
      { icon: "git-branch", title: "Process mapping", body: "We document how your business runs today, step by step, to see where time gets lost." },
      { icon: "trending-up", title: "Optimization", body: "We redesign workflows to remove redundant steps before automating anything." },
      { icon: "zap", title: "Automation", body: "We connect your tools so information flows without manual work." },
      { icon: "search", title: "Process mining", body: "We analyze your operational data to find bottlenecks that are not obvious at first glance." },
      { icon: "shield-check", title: "Business rules", body: "We define what happens, when and under which conditions, without relying on anyone's memory." },
      { icon: "file-text", title: "Documentation", body: "We leave every process written down and versioned, so knowledge does not live in just one person." },
    ],
    advantages: [
      { tab: "Tailored", headline: "Designed for your operation, not for a manual", body: "We do not bring generic templates. We study how you work and build the workflow your business needs, with the tools you already use." },
      { tab: "Frictionless", headline: "Your team adopts it without fighting the tool", body: "We automate around the way your people already work. Less resistance, real adoption from day one." },
      { tab: "Scalable", headline: "It holds up when operations multiply", body: "The processes we design support growth. What works with 10 orders a day works with 1,000." },
      { tab: "Measurable", headline: "You see the impact in numbers, not hunches", body: "Every automation leaves metrics: hours saved, errors avoided, response time. You know exactly what you gained." },
    ],
    process: [
      { n: "01", title: "Assessment", body: "We map your current processes and prioritize the ones that cost you the most time." },
      { n: "02", title: "Design", body: "We redesign the optimal workflow and define what gets automated and how." },
      { n: "03", title: "Build", body: "We implement the automation with your tools and test it thoroughly." },
      { n: "04", title: "Support", body: "We stay with you through launch and fine tune until it runs on its own." },
    ],
    stat: { value: "36 hrs/mo", label: "saved at a single agency after automating its reporting" },
    faqs: [
      { q: "Do I need my processes documented before we start?", a: "No. Documenting them with you is part of our work. If you already have them, we move faster, but it is not a requirement." },
      { q: "Do I have to change the tools I already use?", a: "Almost never. We work on top of your current stack (CRM, spreadsheets, e-commerce, whatever it is) and connect it. We only suggest a change if something is truly holding you back." },
      { q: "How long until I see results?", a: "The first automations are usually running within 2 to 4 weeks, depending on how complex the process is." },
      { q: "What if my team resists the change?", a: "We design around how they already work, not against it. Adoption is part of the project, not a problem we leave with you." },
      { q: "How is this service priced?", a: "Per project, with a fixed scope and price after the assessment. No surprises. If the problem is not a fit for us, we tell you." },
    ],
  },
  {
    slug: "desarrollo-software",
    eyebrow: "Software",
    title: "Custom software development",
    subtitle:
      "Stable, secure and scalable code. Applications, integrations and internal systems designed for your specific operation.",
    metaDescription:
      "Custom software development: web applications, integrations, dashboards and internal systems for companies across the Americas.",
    subServices: [
      { icon: "layout", title: "Web applications", body: "Internal or customer facing platforms, designed around your exact workflow." },
      { icon: "git-merge", title: "Systems integration", body: "We connect the tools that do not talk to each other today." },
      { icon: "bar-chart-3", title: "Dashboards and BI", body: "Dashboards that show what matters, without bloated reports nobody reads." },
      { icon: "cloud", title: "Cloud migration", body: "We move your operation to infrastructure that scales and stays up." },
      { icon: "plug", title: "Custom APIs", body: "We build the connections your business needs to grow." },
      { icon: "workflow", title: "Workflow automation", body: "Repetitive processes turned into software that runs on its own." },
    ],
    advantages: [
      { tab: "Tailored", headline: "Built for your problem, end to end", body: "We do not force an existing product to fit. We design exactly what your operation needs, without features you will never use." },
      { tab: "Well built", headline: "Code another team can maintain", body: "We deliver with documentation, access and clear standards. You are not tied to us forever." },
      { tab: "Agile delivery", headline: "You see progress every week, not at the end", body: "We work in short cycles. You validate the direction in time, not when it is too late to correct it." },
      { tab: "Scalable", headline: "Designed to support your growth", body: "The architecture handles more users and more data without rewriting everything. What we build lasts." },
    ],
    process: [
      { n: "01", title: "Assessment", body: "We understand the problem and define the exact scope of the software." },
      { n: "02", title: "Design", body: "We define the architecture, flows and experience before writing code." },
      { n: "03", title: "Build", body: "We develop in short cycles with progress you validate week by week." },
      { n: "04", title: "Support", body: "We stay with you for 15 days after delivery for adjustments and questions." },
    ],
    stat: { value: "2.5x", label: "more throughput from a team of 6, without hiring anyone new" },
    faqs: [
      { q: "What if I do not have a clear spec of what I need?", a: "That is normal. Part of our work is helping you define what you really need before building anything." },
      { q: "Which technologies do you use?", a: "We choose based on the problem, not on trends. Proven, maintainable stacks, so you are not left with software nobody else can touch." },
      { q: "Do I own the code when it is done?", a: "Yes. We hand over the code, the access and the documentation. It is yours." },
      { q: "How much does custom software cost?", a: "It depends on the scope, just like building a house. After the assessment we give you a fixed price, with no hidden costs." },
      { q: "Do you offer support after delivery?", a: "Yes. We include 15 days of free support for adjustments. After that you can hire ongoing support if you need it." },
    ],
  },
  {
    slug: "arquitectura",
    eyebrow: "Architecture",
    title: "Technology architecture services",
    subtitle:
      "Integrate services and microservices across your IT systems to gain efficiency and meet your business goals.",
    metaDescription:
      "Technology architecture for companies across the Americas: systems design, integration, cloud infrastructure and security that scales.",
    subServices: [
      { icon: "network", title: "Architecture design", body: "We define how your systems connect so they grow without breaking." },
      { icon: "git-merge", title: "Systems integration", body: "We bring scattered tools together into one coherent operation." },
      { icon: "cloud", title: "Cloud infrastructure", body: "We set up a foundation that handles traffic spikes and does not fail at the worst moment." },
      { icon: "shield-check", title: "Security", body: "We protect data and access with serious standards, not improvised patches." },
      { icon: "trending-up", title: "Scalability", body: "We design for the business you are going to be, not only the one you are today." },
      { icon: "file-text", title: "Technical documentation", body: "We leave the system documented so any team can continue it." },
    ],
    advantages: [
      { tab: "Solid", headline: "A foundation that holds under pressure", body: "We design for the hard moments: traffic spikes, partial failures, sudden growth. The system holds up." },
      { tab: "Connected", headline: "Your tools working as one", body: "We remove information silos. What happens in one system is reflected in the others, without manual work." },
      { tab: "Secure", headline: "Data and access truly protected", body: "Security built in from the design, not added at the end. Who can access what, when and at which level." },
      { tab: "Ready", headline: "Prepared for the next stage of your operation", body: "What we build does not fall short in six months. We design with room to grow." },
    ],
    process: [
      { n: "01", title: "Assessment", body: "We audit your current infrastructure and its limits." },
      { n: "02", title: "Design", body: "We define the target architecture and the plan to get there." },
      { n: "03", title: "Build", body: "We implement in phases, without stopping your running operation." },
      { n: "04", title: "Support", body: "We guide the transition and document the whole system." },
    ],
    stat: { value: "78%", label: "of inquiries resolved without human intervention after integrating the systems" },
    faqs: [
      { q: "Do I need this if my company is small?", a: "If your tools do not talk to each other and everything depends on copy and paste, yes. The right architecture keeps growth from turning into chaos." },
      { q: "Do I have to stop my operation during the project?", a: "No. We work in phases so your operation keeps running while we migrate." },
      { q: "What happens to my current data?", a: "We migrate it carefully and with backups. Nothing is lost in the transition." },
      { q: "Does this lock me into a vendor?", a: "No. We design with standard technologies and document everything. You can switch teams whenever you want." },
      { q: "How is it priced?", a: "Per project, with a fixed scope after the initial audit." },
    ],
  },
  {
    slug: "tecnologias-emergentes",
    eyebrow: "AI",
    title: "Emerging technologies applied to your business",
    subtitle:
      "AI agents, language model automation and tools that did not exist two years ago, applied to concrete problems in your operation.",
    metaDescription:
      "Applied artificial intelligence: conversational agents, AI automation and document processing for companies across the Americas.",
    subServices: [
      { icon: "message-square", title: "Conversational agents", body: "Assistants that serve customers, answer and book appointments, trained on your catalog and your voice." },
      { icon: "sparkles", title: "AI automation", body: "Tasks that used to need human judgment, handled by language models." },
      { icon: "file-text", title: "Document processing", body: "Invoices, contracts and forms read and captured without manual data entry." },
      { icon: "trending-up", title: "Predictive analytics", body: "Data that anticipates demand, churn or risk before it happens." },
      { icon: "plug", title: "LLM integrations", body: "We connect AI models to your systems so they work where you already operate." },
    ],
    advantages: [
      { tab: "Applied", headline: "AI solving a real problem, not a demo", body: "We do not install AI so you can say you have AI. We apply it to a concrete task that costs you time or money today." },
      { tab: "Reliable", headline: "With clear rules for when to hand off to a person", body: "We define the limits of the system. When something falls outside what it can handle, it passes it to a person instead of making things up." },
      { tab: "Integrated", headline: "It works where your business already runs", body: "WhatsApp, your CRM, your email. The AI reaches the place your operation already lives, not another tool nobody opens." },
      { tab: "Measurable", headline: "You know exactly what it is saving you", body: "Every agent keeps a record: inquiries resolved, response time, cases handed off. The impact is visible." },
    ],
    process: [
      { n: "01", title: "Assessment", body: "We identify which concrete task is worth solving with AI." },
      { n: "02", title: "Design", body: "We define how the system behaves and where its limits are." },
      { n: "03", title: "Build", body: "We train, connect and test with real cases from your operation." },
      { n: "04", title: "Support", body: "We fine tune its behavior with real data after launch." },
    ],
    stat: { value: "90 sec", label: "average response time, down from the 4 hours it used to take" },
    faqs: [
      { q: "Will AI replace my team?", a: "No. It handles the repetitive work so your team can focus on what needs human judgment. It is a tool, not a replacement." },
      { q: "What if the AI gives a wrong answer?", a: "We set clear limits. When the system is not certain, it hands off to a person instead of making something up." },
      { q: "Do I need a lot of data to get started?", a: "Less than you think. We train on your catalog, FAQ and existing conversations. If you have little, we start narrow and expand." },
      { q: "Is it expensive to maintain?", a: "We size the monthly cost before we start. We use efficient models so the cost makes sense against what it saves." },
      { q: "Which channels can it run on?", a: "WhatsApp, web, Instagram, Telegram, email. Wherever your customers already write to you." },
    ],
  },
  {
    slug: "pruebas-qa",
    eyebrow: "Quality",
    title: "Software testing",
    subtitle:
      "We validate that your software works, is secure and handles load before it reaches production.",
    metaDescription:
      "Software testing (QA): functional, load, security and usability testing for companies across the Americas. Software validated before it goes live.",
    subServices: [
      { icon: "check-circle", title: "Functional testing", body: "We verify that every feature does exactly what it should." },
      { icon: "gauge", title: "Load and performance", body: "We test that the system handles many users at once without going down." },
      { icon: "shield-check", title: "Security", body: "We look for vulnerabilities before someone else finds them." },
      { icon: "mouse-pointer-click", title: "Usability", body: "We confirm people understand how to use the software without a manual." },
      { icon: "refresh-cw", title: "Regression", body: "Every new change is tested against what came before, so nothing that worked breaks." },
      { icon: "workflow", title: "Test automation", body: "We turn tests into processes that run on their own with every update." },
    ],
    advantages: [
      { tab: "Preventive", headline: "We find the bug before your customer does", body: "A failure caught in testing costs a fraction of one caught in production, with customers watching." },
      { tab: "Rigorous", headline: "We cover the cases nobody thinks to test", body: "Not only the happy path. We test the edges, user mistakes and extreme conditions." },
      { tab: "Documented", headline: "You know exactly what was tested and the result", body: "Every test leaves evidence. Not 'it seems to work', but 'this was validated and this was the result'." },
      { tab: "Continuous", headline: "Quality is not checked once, it is maintained", body: "We automate tests so every future update validates itself, without starting from scratch." },
    ],
    process: [
      { n: "01", title: "Assessment", body: "We review the software and define what to test and in which order." },
      { n: "02", title: "Design", body: "We build the test cases covering functionality, load and security." },
      { n: "03", title: "Execution", body: "We run the tests, document findings and prioritize fixes." },
      { n: "04", title: "Automation", body: "We leave the tests automated so every future change validates itself." },
    ],
    stat: { value: "1 bug", label: "in production costs more than a whole well run testing phase" },
    faqs: [
      { q: "Does this only apply if you built the software?", a: "No. We test software built by any team. In fact, an outside view often finds what the team that built it no longer sees." },
      { q: "Isn't it enough for developers to test their own code?", a: "Whoever builds something tends to test that it works the way they imagined. QA tests that it works the way a real user will use it, which is different." },
      { q: "When is the best time to test?", a: "Ideally before going to production. It is also worth reviewing live software that has intermittent problems." },
      { q: "What do you deliver at the end?", a: "A clear report of what was tested, what failed, how serious each finding is and what to prioritize. Plus the automated tests if they are included." },
      { q: "How is it priced?", a: "Per project, based on the scope of the software to test. We fix the price after the initial review." },
    ],
  },
];
