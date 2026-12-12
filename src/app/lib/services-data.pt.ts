// Serviços RDMD em português. Mesma ordem e slugs que services-data.ts.
import type { Service } from "./services-data";

export const SERVICES_PT: Service[] = [
  {
    slug: "gestion-procesos",
    eyebrow: "Processos",
    title: "Gestão inteligente de processos de negócio",
    subtitle:
      "Mapeamos, otimizamos e automatizamos os processos manuais que consomem o tempo da sua equipe, para que ela se dedique ao que realmente move o negócio.",
    metaDescription:
      "Mapeamento, otimização e automação de processos de negócio para empresas nas Américas. Menos trabalho manual, mais capacidade sem contratar.",
    subServices: [
      { icon: "git-branch", title: "Mapeamento de processos", body: "Documentamos como seu negócio opera hoje, passo a passo, para ver onde o tempo se perde." },
      { icon: "trending-up", title: "Otimização", body: "Redesenhamos os fluxos para eliminar etapas redundantes antes de automatizar qualquer coisa." },
      { icon: "zap", title: "Automação", body: "Conectamos suas ferramentas para que a informação flua sem intervenção manual." },
      { icon: "search", title: "Mineração de processos", body: "Analisamos os dados da sua operação para descobrir gargalos que não aparecem à primeira vista." },
      { icon: "shield-check", title: "Regras de negócio", body: "Definimos o que acontece, quando e em quais condições, sem depender da memória de ninguém." },
      { icon: "file-text", title: "Documentação", body: "Deixamos cada processo escrito e versionado, para que o conhecimento não fique com uma só pessoa." },
    ],
    advantages: [
      { tab: "Sob medida", headline: "Feito para a sua operação, não para um manual", body: "Não trazemos modelos genéricos. Estudamos como você trabalha e construímos o fluxo que seu negócio precisa, com as ferramentas que você já usa." },
      { tab: "Sem atrito", headline: "A equipe adota sem brigar com a ferramenta", body: "Automatizamos em torno de como sua equipe já trabalha. Menos resistência, adoção real desde o primeiro dia." },
      { tab: "Escalável", headline: "Aguenta quando a operação se multiplica", body: "Os processos que desenhamos suportam o crescimento. O que funciona com 10 pedidos por dia funciona com 1.000." },
      { tab: "Mensurável", headline: "Você vê o impacto em números, não em impressões", body: "Cada automação gera métricas: horas economizadas, erros evitados, tempo de resposta. Você sabe exatamente o que ganhou." },
    ],
    process: [
      { n: "01", title: "Diagnóstico", body: "Mapeamos seus processos atuais e priorizamos os que mais tempo custam." },
      { n: "02", title: "Desenho", body: "Redesenhamos o fluxo ideal e definimos o que será automatizado e como." },
      { n: "03", title: "Construção", body: "Implementamos a automação com suas ferramentas e testamos a fundo." },
      { n: "04", title: "Suporte", body: "Acompanhamos a implantação e ajustamos até que funcione sozinho." },
    ],
    stat: { value: "36 h/mês", label: "economizadas em uma única agência depois de automatizar seus relatórios" },
    faqs: [
      { q: "Preciso ter meus processos documentados antes de começar?", a: "Não. Documentá-los com você faz parte do nosso trabalho. Se você já os tem, avançamos mais rápido, mas não é requisito." },
      { q: "Tenho que trocar as ferramentas que já uso?", a: "Quase nunca. Trabalhamos sobre o que você já usa (CRM, planilhas, e-commerce, o que for) e conectamos tudo. Só sugerimos mudar algo se realmente estiver limitando você." },
      { q: "Quanto tempo leva para ver resultados?", a: "As primeiras automações costumam estar funcionando entre 2 e 4 semanas, conforme a complexidade do processo." },
      { q: "E se minha equipe resistir à mudança?", a: "Desenhamos em torno de como ela já trabalha, não contra. A adoção faz parte do projeto, não é um problema que deixamos para você." },
      { q: "Como esse serviço é cobrado?", a: "Por projeto, com escopo e preço fechados após o diagnóstico. Sem surpresas. Se o problema não for para nós, dizemos." },
    ],
  },
  {
    slug: "desarrollo-software",
    eyebrow: "Software",
    title: "Desenvolvimento de software sob medida",
    subtitle:
      "Código estável, seguro e escalável. Aplicações, integrações e sistemas internos desenhados para a sua operação específica.",
    metaDescription:
      "Desenvolvimento de software sob medida: aplicações web, integrações, dashboards e sistemas internos para empresas nas Américas.",
    subServices: [
      { icon: "layout", title: "Aplicações web", body: "Plataformas internas ou para clientes, desenhadas para o seu fluxo exato." },
      { icon: "git-merge", title: "Integração de sistemas", body: "Conectamos as ferramentas que hoje não conversam entre si." },
      { icon: "bar-chart-3", title: "Dashboards e BI", body: "Painéis que mostram o que importa, sem relatórios carregados que ninguém lê." },
      { icon: "cloud", title: "Migração para a nuvem", body: "Levamos sua operação para uma infraestrutura que escala e não cai." },
      { icon: "plug", title: "APIs sob medida", body: "Construímos as conexões que seu negócio precisa para crescer." },
      { icon: "workflow", title: "Automação de fluxos", body: "Processos repetitivos transformados em software que roda sozinho." },
    ],
    advantages: [
      { tab: "Sob medida", headline: "Construído para o seu problema, do início ao fim", body: "Não forçamos um produto existente a se encaixar. Desenhamos exatamente o que sua operação precisa, sem funções que você não usa." },
      { tab: "Bem feito", headline: "Código que outra equipe consegue manter", body: "Entregamos com documentação, acessos e padrões claros. Você não fica preso a nós para sempre." },
      { tab: "Entrega ágil", headline: "Você vê avanços toda semana, não só no final", body: "Trabalhamos em ciclos curtos. Você valida o rumo a tempo, não quando já é tarde para corrigir." },
      { tab: "Escalável", headline: "Desenhado para acompanhar seu crescimento", body: "A arquitetura aguenta mais usuários e mais dados sem reescrever tudo. O que construímos dura." },
    ],
    process: [
      { n: "01", title: "Diagnóstico", body: "Entendemos o problema e definimos o escopo exato do software." },
      { n: "02", title: "Desenho", body: "Definimos arquitetura, fluxos e experiência antes de escrever código." },
      { n: "03", title: "Construção", body: "Desenvolvemos em ciclos curtos, com avanços que você valida semana a semana." },
      { n: "04", title: "Suporte", body: "Acompanhamos por 15 dias após a entrega para ajustes e dúvidas." },
    ],
    stat: { value: "2.5x", label: "mais produtividade de uma equipe de 6 pessoas, sem contratar ninguém" },
    faqs: [
      { q: "E se eu não tiver uma especificação clara do que preciso?", a: "É o normal. Parte do nosso trabalho é ajudar você a definir o que realmente precisa antes de construir qualquer coisa." },
      { q: "Quais tecnologias vocês usam?", a: "Escolhemos conforme o problema, não por moda. Tecnologias comprovadas e fáceis de manter, para que você não fique com um software que ninguém mais consegue mexer." },
      { q: "O código é meu ao final?", a: "Sim. Entregamos o código, os acessos e a documentação. É seu." },
      { q: "Quanto custa desenvolver software sob medida?", a: "Depende do escopo, como construir uma casa. Após o diagnóstico damos um preço fechado, sem custos ocultos." },
      { q: "Vocês dão suporte depois da entrega?", a: "Sim. Acompanhamos 15 dias sem custo para ajustes. Depois você pode contratar suporte contínuo, se precisar." },
    ],
  },
  {
    slug: "arquitectura",
    eyebrow: "Arquitetura",
    title: "Serviços de arquitetura tecnológica",
    subtitle:
      "Integre serviços e microsserviços aos seus sistemas de TI, ganhando eficiência e cumprindo os objetivos do negócio.",
    metaDescription:
      "Arquitetura tecnológica para empresas nas Américas: desenho de sistemas, integração, infraestrutura em nuvem e segurança que escala.",
    subServices: [
      { icon: "network", title: "Desenho de arquitetura", body: "Definimos como seus sistemas se conectam para que cresçam sem quebrar." },
      { icon: "git-merge", title: "Integração de sistemas", body: "Unificamos ferramentas dispersas em uma operação coerente." },
      { icon: "cloud", title: "Infraestrutura em nuvem", body: "Montamos a base que aguenta picos de carga e não cai na pior hora." },
      { icon: "shield-check", title: "Segurança", body: "Protegemos dados e acessos com critérios sérios, não com remendos improvisados." },
      { icon: "trending-up", title: "Escalabilidade", body: "Desenhamos pensando no negócio que você vai ser, não só no que é hoje." },
      { icon: "file-text", title: "Documentação técnica", body: "Deixamos o sistema documentado para que qualquer equipe possa continuá-lo." },
    ],
    advantages: [
      { tab: "Sólida", headline: "Uma base que não cai sob pressão", body: "Desenhamos para os momentos difíceis: picos de tráfego, falhas parciais, crescimento repentino. O sistema aguenta." },
      { tab: "Conectada", headline: "Suas ferramentas operando como uma só", body: "Eliminamos as ilhas de informação. O que acontece em um sistema se reflete nos outros, sem trabalho manual." },
      { tab: "Segura", headline: "Dados e acessos protegidos de verdade", body: "Segurança pensada desde o desenho, não adicionada no final. Quem acessa o quê, quando e com qual nível." },
      { tab: "Preparada", headline: "Pronta para o próximo nível da sua operação", body: "O que construímos não fica pequeno em seis meses. Desenhamos com margem para crescer." },
    ],
    process: [
      { n: "01", title: "Diagnóstico", body: "Auditamos sua infraestrutura atual e seus limites." },
      { n: "02", title: "Desenho", body: "Definimos a arquitetura ideal e o plano para chegar até ela." },
      { n: "03", title: "Construção", body: "Implementamos por fases, sem parar a operação em andamento." },
      { n: "04", title: "Suporte", body: "Acompanhamos a transição e documentamos todo o sistema." },
    ],
    stat: { value: "78%", label: "das consultas resolvidas sem intervenção humana depois de integrar os sistemas" },
    faqs: [
      { q: "Preciso disso se minha empresa é pequena?", a: "Se suas ferramentas não conversam entre si e tudo depende de copiar e colar, sim. A arquitetura certa evita que o crescimento vire um caos." },
      { q: "Tenho que parar minha operação durante o projeto?", a: "Não. Trabalhamos por fases para que a operação continue enquanto migramos." },
      { q: "O que acontece com meus dados atuais?", a: "Migramos com cuidado e com backup. Nada se perde na transição." },
      { q: "Isso me prende a um fornecedor?", a: "Não. Desenhamos com tecnologias padrão e documentamos tudo. Você pode trocar de equipe quando quiser." },
      { q: "Como é cobrado?", a: "Por projeto, com escopo fechado após a auditoria inicial." },
    ],
  },
  {
    slug: "tecnologias-emergentes",
    eyebrow: "IA",
    title: "Tecnologias emergentes aplicadas ao seu negócio",
    subtitle:
      "Agentes de IA, automação com modelos de linguagem e ferramentas que há dois anos não existiam, aplicadas a problemas concretos da sua operação.",
    metaDescription:
      "Inteligência artificial aplicada: agentes conversacionais, automação com IA e processamento de documentos para empresas nas Américas.",
    subServices: [
      { icon: "message-square", title: "Agentes conversacionais", body: "Assistentes que atendem, respondem e agendam, treinados com seu catálogo e sua voz." },
      { icon: "sparkles", title: "Automação com IA", body: "Tarefas que antes exigiam critério humano, resolvidas por modelos de linguagem." },
      { icon: "file-text", title: "Processamento de documentos", body: "Notas fiscais, contratos e formulários lidos e capturados sem digitação manual." },
      { icon: "trending-up", title: "Análise preditiva", body: "Dados que antecipam demanda, cancelamento ou risco antes que aconteçam." },
      { icon: "plug", title: "Integrações com LLMs", body: "Conectamos modelos de IA aos seus sistemas para que trabalhem onde você já opera." },
    ],
    advantages: [
      { tab: "Aplicada", headline: "IA resolvendo um problema real, não uma demonstração", body: "Não instalamos IA para dizer que você tem IA. Aplicamos a uma tarefa concreta que hoje custa tempo ou dinheiro." },
      { tab: "Confiável", headline: "Com critérios claros de quando passar para uma pessoa", body: "Definimos os limites do sistema. Quando algo sai do que ele sabe resolver, passa para uma pessoa, sem inventar." },
      { tab: "Integrada", headline: "Trabalha onde seu negócio já opera", body: "WhatsApp, seu CRM, seu e-mail. A IA chega onde sua operação já está, não a mais uma ferramenta que ninguém abre." },
      { tab: "Mensurável", headline: "Você sabe exatamente quanto ela economiza", body: "Cada agente deixa registro: consultas resolvidas, tempo de resposta, casos encaminhados. O impacto é visível." },
    ],
    process: [
      { n: "01", title: "Diagnóstico", body: "Identificamos qual tarefa concreta vale a pena resolver com IA." },
      { n: "02", title: "Desenho", body: "Definimos o comportamento do sistema e seus limites de atuação." },
      { n: "03", title: "Construção", body: "Treinamos, conectamos e testamos com casos reais da sua operação." },
      { n: "04", title: "Suporte", body: "Ajustamos o comportamento com dados reais após a implantação." },
    ],
    stat: { value: "90 s", label: "de tempo médio de resposta, contra as 4 horas que levava antes" },
    faqs: [
      { q: "A IA vai substituir minha equipe?", a: "Não. Ela cuida do repetitivo para que sua equipe se dedique ao que exige critério humano. É uma ferramenta, não um substituto." },
      { q: "E se a IA responder algo errado?", a: "Definimos limites claros. Quando o sistema não tem certeza, passa para uma pessoa em vez de inventar." },
      { q: "Preciso de muitos dados para começar?", a: "Menos do que você imagina. Treinamos com seu catálogo, perguntas frequentes e conversas existentes. Se houver pouco, começamos com um escopo menor e ampliamos." },
      { q: "É caro de manter?", a: "Dimensionamos o custo mensal antes de começar. Usamos modelos eficientes para que o custo faça sentido frente ao que economiza." },
      { q: "Em quais canais pode operar?", a: "WhatsApp, web, Instagram, Telegram, e-mail. Onde seu cliente já escreve para você." },
    ],
  },
  {
    slug: "pruebas-qa",
    eyebrow: "Qualidade",
    title: "Testes de software",
    subtitle:
      "Validamos que seu software funcione, seja seguro e suporte carga antes de chegar à produção.",
    metaDescription:
      "Testes de software (QA): funcionais, carga, segurança e usabilidade para empresas nas Américas. Software validado antes de ir para produção.",
    subServices: [
      { icon: "check-circle", title: "Testes funcionais", body: "Verificamos que cada função faça exatamente o que deve fazer." },
      { icon: "gauge", title: "Carga e desempenho", body: "Testamos se o sistema aguenta muitos usuários ao mesmo tempo sem cair." },
      { icon: "shield-check", title: "Segurança", body: "Procuramos as vulnerabilidades antes que outra pessoa as encontre." },
      { icon: "mouse-pointer-click", title: "Usabilidade", body: "Confirmamos que as pessoas entendem como usar o software sem manual." },
      { icon: "refresh-cw", title: "Regressão", body: "Cada mudança nova é testada contra o que já existia, para que nada que funcionava quebre." },
      { icon: "workflow", title: "Automação de testes", body: "Transformamos os testes em processos que rodam sozinhos a cada atualização." },
    ],
    advantages: [
      { tab: "Preventiva", headline: "Encontramos o erro antes do seu cliente", body: "Uma falha detectada em testes custa uma fração do que custa em produção, com clientes olhando." },
      { tab: "Rigorosa", headline: "Cobrimos os casos que ninguém pensa em testar", body: "Não só o caminho feliz. Testamos os limites, os erros de usuário e as condições extremas." },
      { tab: "Documentada", headline: "Você sabe exatamente o que foi testado e o resultado", body: "Cada teste deixa evidência. Não é 'parece que funciona', é 'isto foi validado e este foi o resultado'." },
      { tab: "Contínua", headline: "A qualidade não é revisada uma vez, é mantida", body: "Automatizamos os testes para que cada atualização futura se valide sozinha, sem começar do zero." },
    ],
    process: [
      { n: "01", title: "Diagnóstico", body: "Revisamos o software e definimos o que testar e com qual prioridade." },
      { n: "02", title: "Desenho", body: "Construímos os casos de teste que cobrem funcionalidade, carga e segurança." },
      { n: "03", title: "Execução", body: "Rodamos os testes, documentamos os achados e priorizamos as correções." },
      { n: "04", title: "Automação", body: "Deixamos os testes automatizados para que cada mudança futura se valide sozinha." },
    ],
    stat: { value: "1 erro", label: "em produção custa mais do que toda uma fase de testes bem feita" },
    faqs: [
      { q: "Isso só vale se vocês fizeram o software?", a: "Não. Testamos software feito por qualquer equipe. Na verdade, um olhar externo costuma encontrar o que a equipe que construiu já não vê." },
      { q: "Não basta o desenvolvedor testar o próprio código?", a: "Quem constrói algo tende a testar se funciona como imaginou. O QA testa se funciona como o usuário real vai usar, o que é diferente." },
      { q: "Quando vale a pena fazer os testes?", a: "Idealmente antes de ir para produção. Mas também vale revisar um software já no ar que apresenta problemas intermitentes." },
      { q: "O que vocês entregam no final?", a: "Um relatório claro do que foi testado, do que falhou, da gravidade de cada achado e do que priorizar. Além dos testes automatizados, se estiverem incluídos." },
      { q: "Como é cobrado?", a: "Por projeto, conforme o escopo do software a testar. Fechamos o valor após a revisão inicial." },
    ],
  },
];
