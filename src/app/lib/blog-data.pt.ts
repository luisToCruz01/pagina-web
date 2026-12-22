// Traduções para o português dos artigos de blog-data.ts, por slug.
import type { ArticleTranslation } from "./blog-i18n";

export const ARTICLES_PT: Record<string, ArticleTranslation> = {
  "recordatorios-de-citas-por-whatsapp": {
    category: "Clínicas",
    title: "Lembretes de consulta pelo WhatsApp: como funcionam e o que dizer na mensagem",
    excerpt:
      "Um lembrete que reduz faltas depende de duas coisas: como ele é disparado a partir da agenda e o que ele diz ao paciente. Aqui estão as duas, com mensagens de exemplo.",
    author: "Editorial RDMD",
    dateLabel: "21 de dezembro de 2026",
    readingTime: "6 min de leitura",
    imageAlt: "Capa tipográfica: Lembretes de consulta pelo WhatsApp: como funcionam e o que dizer na mensagem",
    hook: "Muitas clínicas já enviam lembretes pelo WhatsApp. Algumas veem a agenda mais cheia e outras continuam com os mesmos horários vazios. A diferença está no que acontece antes e depois de a mensagem sair.",
    blocks: [
      { type: "p", text: "O WhatsApp é o canal onde os pacientes na República Dominicana já leem e respondem. Por isso quase todas as clínicas particulares o usam para lembrar consultas, embora de formas muito diferentes: desde a recepcionista que copia e cola o mesmo texto pelo celular até o sistema que envia cada mensagem sozinho, no mesmo horário, com os dados de cada paciente." },
      { type: "p", text: "No nosso artigo sobre como reduzir as faltas vimos a sequência básica de confirmação. Aqui vamos ao detalhe prático: o que acontece por dentro quando um lembrete sai de forma automática, o que a clínica precisa para tê-lo, o que convém escrever em cada mensagem e o que fazer com as respostas." },

      { type: "h2", text: "Da agenda à mensagem", id: "de-la-agenda-al-mensaje" },
      { type: "p", text: "Um lembrete automático é uma regra conectada à agenda. Cada consulta já tem data, horário, paciente, telefone e especialista. Em um horário fixo, o sistema revisa as consultas do dia seguinte e envia a cada paciente sua mensagem com seus próprios dados. Ninguém precisa se lembrar de fazer isso, e nos dias de sala cheia o lembrete sai igual aos dias tranquilos." },
      { type: "p", text: "Para que isso funcione, a clínica precisa de quatro peças:" },
      { type: "list", items: [
        "Uma agenda digital em que cada consulta tenha o telefone completo do paciente, com o código do país.",
        "Um texto base para cada momento: ao agendar, no dia anterior e no mesmo dia se não houve resposta.",
        "Uma conta de WhatsApp para empresas de onde saem as mensagens.",
        "Um lugar onde as respostas ficam registradas, para que a agenda mostre quem confirmou e quem não confirmou.",
      ]},
      { type: "p", text: "Se hoje a agenda vive em um caderno ou em folhas soltas, esse é o primeiro passo. Sem uma agenda digital não há de onde tirar os dados para a mensagem." },

      { type: "h2", text: "O número de onde saem as mensagens", id: "numero-de-envio" },
      { type: "p", text: "Enviar mensagens automáticas para muitos pacientes é feito pela via oficial do WhatsApp para empresas, a plataforma da Meta, e não pelo aplicativo do celular. A via oficial tem três regras que vale conhecer desde o começo." },
      { type: "list", items: [
        "As mensagens que a clínica inicia usam modelos aprovados pela Meta. Cada modelo tem campos variáveis, como o nome, a data e o horário, que o sistema preenche em cada envio. São aprovados uma vez e reutilizados.",
        "O paciente precisa ter aceitado receber mensagens da clínica. Isso se resolve ao agendar, com uma pergunta da recepção ou uma caixa no formulário.",
        "As mensagens iniciadas pela empresa têm um custo por envio definido pela Meta conforme o tipo de mensagem e o país.",
      ]},
      { type: "p", text: "Em troca, o envio é estável, o número fica verificado em nome da clínica e não corre o risco de bloqueio que um celular pessoal tem quando envia muitas mensagens iguais. Quando o paciente responde, abre-se uma janela para conversar com ele sem precisar de modelo." },

      { type: "stat", value: "24 horas", label: "a janela que a resposta do paciente abre para conversar livremente pela via oficial do WhatsApp" },

      { type: "h2", text: "O que dizer: três mensagens de exemplo", id: "mensajes-de-ejemplo" },
      { type: "p", text: "Estes textos servem de base para adaptar ao tom de cada clínica. O que está entre colchetes é preenchido sozinho a partir da agenda." },
      { type: "list", items: [
        "Ao agendar: Olá [nome], confirmamos sua consulta com [especialista] em [dia e data] às [horário] na [clínica], [endereço]. Lembre-se de trazer [orientação prévia]. Se precisar mudar a consulta, responda a esta mensagem.",
        "Um dia antes: Olá [nome], lembramos sua consulta de amanhã às [horário] com [especialista]. Pode nos confirmar sua presença? Você pode escolher Confirmar, Remarcar ou Cancelar.",
        "No mesmo dia, só se não houve resposta: Olá [nome], esperamos você hoje às [horário] na [clínica]. Se não puder mais vir, avise por aqui e buscamos outro horário.",
      ]},
      { type: "p", text: "Na via oficial, as três opções da segunda mensagem podem ir como botões de resposta rápida. O paciente toca em um e pronto, sem digitar. Quanto menos esforço a resposta exige, mais pacientes respondem." },
      { type: "p", text: "Repare no que as três mensagens têm em comum: são curtas, usam o nome do paciente e do especialista, trazem todos os dados no mesmo texto e deixam claro como mudar ou cancelar. Nenhuma soa como cobrança ou advertência." },

      { type: "h2", text: "O que acontece quando o paciente responde", id: "cuando-el-paciente-responde" },
      { type: "p", text: "Esta é a parte mais descuidada. Um lembrete que pede confirmação, cuja resposta ninguém lê a tempo, não muda nada na agenda. Cada resposta possível precisa de um destino claro:" },
      { type: "list", items: [
        "Confirmar: a consulta é marcada como confirmada na agenda, sem que ninguém precise mexer nela.",
        "Remarcar: o paciente recebe horários disponíveis para escolher, ou passa para a recepção com um aviso e o contexto da consulta.",
        "Cancelar: o horário é liberado na agenda e pode ser oferecido à lista de espera.",
        "Uma pergunta aberta, como o preço, o estacionamento ou como chegar: vai para uma pessoa da recepção, que vê de qual consulta se trata antes de responder.",
      ]},
      { type: "p", text: "A regra é que nenhuma resposta fique sem dono. O automático resolve o repetitivo e deixa para a recepção o que precisa de critério e atendimento humano." },

      { type: "callout", title: "Caso real", body: "Um centro de estética com três salas enviava os lembretes pelo celular da recepção, um por um, copiando o mesmo texto toda tarde. As respostas chegavam misturadas com mensagens do Instagram e às vezes eram vistas horas depois, quando já não dava tempo de oferecer o horário a outra cliente. O centro passou para a via oficial com um modelo para cada momento e botões de resposta. Agora as confirmações são marcadas sozinhas na agenda, os cancelamentos liberam o horário na hora e a recepção só recebe as conversas que precisam de uma pessoa." },

      { type: "h2", text: "Erros comuns ao começar", id: "errores-comunes" },
      { type: "list", items: [
        "Enviar o lembrete em um horário em que ninguém vê. Funciona melhor no meio da manhã ou no começo da tarde do dia anterior.",
        "Mensagens longas com todas as políticas da clínica. O importante se perde entre parágrafos.",
        "Pedir confirmação sem dizer como cancelar. O paciente que não pode ir e não sabe como avisar simplesmente não vai.",
        "Usar um número que ninguém atende. Se o paciente responde com uma dúvida e não recebe resposta, a confiança cai.",
        "Telefones incompletos ou digitados errado na agenda. A mensagem nunca chega e ninguém percebe.",
      ]},

      { type: "h2", text: "Por onde começar", id: "por-donde-empezar" },
      { type: "p", text: "Antes de qualquer ferramenta, revise três coisas: que a agenda tenha os telefones completos, que as três mensagens estejam escritas no tom da sua clínica e que esteja decidido quem atende as respostas que não são automáticas. Com isso resolvido, conectar a agenda à via oficial do WhatsApp é um trabalho de dias." },
      { type: "p", text: "O resultado é uma recepção que deixa de passar a tarde enviando mensagens uma por uma, uma agenda que mostra a todo momento quem vem, e pacientes que recebem atenção antes mesmo de chegar. Se quiser ver como isso é montado na sua clínica, na nossa página de Lembretes de consulta pelo WhatsApp explicamos como funciona e o que inclui." },
    ],
  },
  "como-reducir-ausencias-pacientes-clinica": {
    category: "Clínicas",
    title: "Como reduzir as faltas de pacientes na sua clínica",
    excerpt:
      "Um paciente que não aparece deixa um horário que ninguém mais pode usar. Com um processo claro de confirmação, esse horário volta para a agenda.",
    author: "Editorial RDMD",
    dateLabel: "14 de dezembro de 2026",
    readingTime: "6 min de leitura",
    imageAlt: "Capa tipográfica: Como reduzir as faltas de pacientes na sua clínica",
    hook: "Cada consulta que vira um horário vazio no meio da manhã tem uma causa. Quase sempre essa causa aparece antes da consulta, não no mesmo dia.",
    blocks: [
      { type: "p", text: "Em uma clínica particular, a agenda é o ativo principal. Uma cadeira odontológica, uma sala de estética ou uma maca de fisioterapia só produzem quando há um paciente nelas. Por isso uma falta pesa mais do que parece: o especialista já estava disponível, a recepção já tinha reservado o horário e, muitas vezes, outro paciente queria aquele horário e ouviu que não havia vaga." },
      { type: "p", text: "A maioria das faltas pode ser prevista e reduzida. O que funciona combina três coisas: entender por que o paciente falta, confirmar a consulta de um jeito que facilite responder e ter um plano para preencher o horário quando alguém cancela. Neste artigo passamos por cada uma." },

      { type: "h2", text: "Por que os pacientes faltam", id: "por-que-faltan" },
      { type: "p", text: "Antes de mudar qualquer coisa, vale olhar os motivos. Quando uma clínica revisa as faltas dos últimos meses, costumam aparecer as mesmas causas." },
      { type: "list", items: [
        "Esquecimento: a consulta foi marcada com duas ou três semanas de antecedência e o paciente simplesmente não se lembrava dela.",
        "Uma mudança de planos que não foi avisada: o paciente sabia que não poderia ir, mas cancelar significava ligar em horário comercial e esperar na linha.",
        "Dúvidas sem resposta: não tinha certeza do preço, do preparo ou do endereço, e preferiu não ir em vez de perguntar.",
        "Consultas marcadas por outra pessoa: um familiar agendou pelo paciente e o aviso nunca chegou a quem devia.",
      ]},
      { type: "p", text: "Nenhuma dessas causas fala mal do paciente nem da clínica. São atritos do processo, e atritos podem ser reduzidos." },

      { type: "h2", text: "A confirmação como parte fixa do processo", id: "confirmar-la-cita" },
      { type: "p", text: "Em muitas clínicas a confirmação depende de a recepcionista ter tempo de ligar no dia anterior. Nos dias tranquilos, isso acontece. Nos dias com a sala cheia, fica pela metade. O resultado é que a confirmação existe, mas não é constante." },
      { type: "p", text: "A mudança está em transformar a confirmação em um passo fixo, que acontece sempre e no mesmo horário, sem depender de quantas pessoas há na recepção. Na República Dominicana o canal natural é o WhatsApp: é onde os pacientes já escrevem, leem e respondem. Uma mensagem bem feita chega, é lida e é respondida com uma única palavra." },
      { type: "p", text: "Uma sequência simples que funciona na maioria das clínicas:" },
      { type: "list", items: [
        "Ao agendar: uma mensagem com a data, o horário, o nome do especialista, o endereço e qualquer orientação prévia.",
        "Um dia antes: um lembrete pedindo confirmação, com opções claras para confirmar, remarcar ou cancelar.",
        "No mesmo dia, só se não houve resposta: um aviso breve algumas horas antes, e um alerta para a recepção saber para quem ligar.",
      ]},

      { type: "stat", value: "3 mensagens", label: "ao agendar, um dia antes e no mesmo dia se não houve resposta: a sequência básica de confirmação" },

      { type: "h2", text: "O que dizer na mensagem", id: "que-decir-en-el-mensaje" },
      { type: "p", text: "O tom importa tanto quanto o momento. Um lembrete que soa como cobrança ou bronca faz o paciente deixar para depois. Um que soa como cuidado convida a responder." },
      { type: "list", items: [
        "Usar o nome do paciente e o do especialista. A mensagem precisa parecer da clínica dele, não de um sistema anônimo.",
        "Colocar todos os dados na mesma mensagem: data, horário, endereço e o que levar. Cada dado que falta é um motivo para adiar a resposta.",
        "Facilitar o cancelamento. Um paciente que avisa que não pode ir devolve o horário para a clínica; um que não tem coragem de cancelar deixa o buraco.",
        "Terminar com uma pergunta simples que se responde com uma palavra.",
      ]},
      { type: "p", text: "O terceiro ponto surpreende muitos donos. Parece que facilitar o cancelamento aumenta os cancelamentos, mas o que ele faz é transformar faltas em cancelamentos avisados. E um cancelamento avisado com um dia de antecedência é um horário que ainda pode ser preenchido." },

      { type: "h2", text: "O que fazer com o horário que fica livre", id: "espacio-que-se-libera" },
      { type: "p", text: "Reduzir as faltas é metade do trabalho. A outra metade é aproveitar os horários que ficam livres quando um paciente remarca ou cancela." },
      { type: "p", text: "Para isso serve uma lista de espera organizada: pacientes que pediram uma consulta antes e não encontraram horário, ou que disseram que poderiam ir com pouco aviso. Quando um horário fica livre, a clínica escreve para eles em ordem até alguém aceitar. Se essa lista vive em um caderno ou na memória da recepção, quase nunca é usada a tempo. Se vive no mesmo sistema da agenda, o aviso pode sair em minutos." },
      { type: "p", text: "Também ajuda registrar cada falta com o motivo, quando ele é conhecido. Com algumas semanas de registros dá para ver se as faltas se concentram em um dia, em um horário ou em um tipo de consulta, e a agenda é ajustada de acordo." },

      { type: "callout", title: "Caso real", body: "Uma clínica odontológica com dois especialistas confirmava as consultas por telefone quando a recepção tinha tempo. Nas segundas e sextas, os dias mais cheios, quase ninguém recebia a ligação, e eram também os dias com mais cadeiras vazias. A clínica passou para uma sequência fixa pelo WhatsApp: mensagem ao agendar, lembrete no dia anterior com opção de remarcar e alerta para a recepção só dos pacientes que não respondiam. Em poucas semanas, boa parte das faltas virou remarcações avisadas com antecedência, e a recepção deixou de passar as tardes ao telefone para atender os pacientes que estavam na sala." },

      { type: "h2", text: "Por onde começar", id: "por-donde-empezar" },
      { type: "p", text: "Não é preciso mudar todo o sistema da clínica para ver resultados. O primeiro passo é medir: quantas consultas se perdem por semana e em quais dias. O segundo é definir a sequência de confirmação e o texto de cada mensagem. O terceiro é conectar essa sequência à agenda para que ela saia sozinha, sem que ninguém precise lembrar." },
      { type: "p", text: "Com esses três passos funcionando, a recepção ganha tempo, o especialista trabalha com uma agenda mais previsível e o paciente é bem atendido antes mesmo de chegar. Se você quer ver como isso é montado na sua clínica, na nossa página de Lembretes de consultas pelo WhatsApp explicamos como funciona e o que inclui." },
    ],
  },
  "cuanto-cuesta-automatizar-un-proceso": {
    category: "Automação",
    title: "Quanto custa automatizar um processo e como calcular o retorno",
    excerpt:
      "O preço importa menos do que você imagina. O que decide se uma automação vale a pena é em quanto tempo ela se paga sozinha.",
    author: "Editorial RDMD",
    dateLabel: "8 de junho de 2026",
    readingTime: "6 min de leitura",
    imageAlt: "Calculadora mecânica de bronze e livro-razão de couro sobre uma mesa de nogueira",
    hook: "A primeira pergunta é sempre quanto custa. É a pergunta errada. A certa é em quanto tempo ela se paga sozinha.",
    blocks: [
      { type: "p", text: "Quando um fundador pede para automatizar um processo, a primeira coisa que quer saber é o preço. É natural. Mas o preço sozinho não diz nada. Mil dólares é caro para resolver um problema que custa cem por mês, e barato para um que custa três mil. O número que importa não é quanto custa, e sim quanto está custando hoje não ter isso." },
      { type: "p", text: "Neste artigo mostramos a forma concreta de calcular. É a mesma conta que fazemos com você no diagnóstico, antes de propor qualquer coisa." },

      { type: "h2", text: "O que o custo realmente inclui", id: "costo-real" },
      { type: "p", text: "O preço de uma automação não é só o que você paga para construí-la. São três partes, e vale vê-las separadas para não ter surpresas." },
      { type: "list", items: [
        "Construção: o trabalho de desenhar, conectar suas ferramentas e deixar o sistema funcionando. É um pagamento único e a parte mais visível.",
        "Operação: o que custa mantê-lo rodando a cada mês. Costuma ser baixo e previsível: servidores, APIs, alguma licença. Em sistemas bem feitos, são dezenas de dólares, não centenas.",
        "Ajuste: o tempo de refinar o sistema nas primeiras semanas, quando aparecem os casos que ninguém tinha previsto. Isso se concentra no início e depois quase desaparece.",
      ]},
      { type: "p", text: "Um sistema pronto e honesto informa os três valores desde o início. Se só passam o preço de construção e o resto fica nebuloso, é aí que aparecem os custos que você não esperava." },

      { type: "h2", text: "Como calcular quanto o processo custa hoje", id: "costo-actual" },
      { type: "p", text: "Para saber se uma automação vale a pena, primeiro é preciso colocar número no estado atual. A conta é mais simples do que parece." },
      { type: "p", text: "Pegue o processo que você quer automatizar e responda três coisas: quantas horas por mês ele consome entre todas as pessoas que mexem nele, quanto vale uma hora dessas pessoas e quanto custa quando esse processo falha. Multiplique as horas pelo custo por hora, some o que você perde com erros, e você tem o custo mensal real do processo como ele está hoje." },
      { type: "p", text: "A maioria nunca faz essa conta, e por isso o trabalho manual parece de graça. Não é. Ele só está distribuído em salários que você já paga, então você não o vê como uma linha separada." },

      { type: "h2", text: "O número que decide: o prazo de retorno", id: "periodo-recuperacion" },
      { type: "p", text: "Com os dois números na mão, o cálculo do retorno é direto. Divida o custo de construção pelo que o processo custa por mês. O resultado é em quantos meses a automação se paga sozinha. Daí em diante, o que você gastava nesse processo fica na empresa." },
      { type: "p", text: "Um exemplo redondo. Se construir o sistema custa o mesmo que o processo consome em três meses, a partir do quarto mês você está economizando. Qualquer coisa que se pague em menos de seis meses costuma ser uma decisão fácil. Entre seis e doze, vale olhar com mais atenção. Mais de um ano, convém revisar se era o processo certo para começar." },

      { type: "callout", title: "Caso real", body: "Uma agência com oito pessoas dedicava cerca de 40 horas por mês a montar relatórios de clientes à mão, copiando dados entre plataformas. Pelo custo por hora, eram perto de 1.200 dólares mensais em tempo, sem contar os erros que obrigavam a refazer relatórios. O sistema para automatizar isso custou o equivalente a pouco mais de dois meses desse gasto. A partir do terceiro mês, essas 40 horas e esse dinheiro ficaram na agência, mês após mês." },

      { type: "stat", value: "2 meses", label: "foi o tempo que a automação de relatórios levou para se pagar em uma agência de oito pessoas" },

      { type: "h2", text: "O retorno que não aparece na conta", id: "retorno-invisible" },
      { type: "p", text: "O cálculo anterior só mede horas e erros, porque são fáceis de colocar em números. Mas existe um retorno que não entra na planilha e que muitas vezes pesa mais do que a economia direta." },
      { type: "list", items: [
        "Tempo de resposta: um lead que recebe resposta em segundos em vez de horas fecha com mais frequência. Isso é receita, não só economia.",
        "Capacidade sem contratar: a equipe que deixa de fazer trabalho repetitivo consegue atender mais clientes com as mesmas pessoas.",
        "Consistência: um processo automatizado faz sempre a mesma coisa. A qualidade deixa de depender de quem teve um bom dia.",
      ]},
      { type: "p", text: "Não colocamos esses números no cálculo de retorno porque são mais difíceis de estimar e não queremos vender com números inflados. Mas eles existem, e na prática costumam ser os que mais mudam o negócio." },

      { type: "h2", text: "Quando a conta não fecha", id: "no-da" },
      { type: "p", text: "Às vezes a conta dá contra, e isso também é uma informação útil. Se o processo acontece uma vez por mês, leva pouco tempo e quase nunca falha, automatizá-lo pode custar mais do que economiza. Nesse caso, o honesto é dizer isso e não fazer. Nem todo processo merece um sistema, e forçar um onde não rende é o jeito mais rápido de a automação ganhar má fama na sua empresa." },
      { type: "p", text: "Por isso cada projeto começa com essa conta, não com uma proposta. Se você quer saber em quanto tempo a automação do processo que mais pesa se pagaria sozinha, fazemos o cálculo com você. Se não fechar, dizemos, e você não perdeu nada." },
    ],
  },

  "que-procesos-automatizar-primero": {
    category: "Processos",
    title: "Como saber quais processos da sua empresa automatizar primeiro",
    excerpt:
      "Nem tudo se automatiza do mesmo jeito. Esta é a forma de escolher por onde começar para que a primeira automação pague as seguintes.",
    author: "Editorial RDMD",
    dateLabel: "21 de maio de 2026",
    readingTime: "6 min de leitura",
    imageAlt: "Pastas de couro em fila com uma caneta, ordem e prioridade",
    hook: "A pergunta não é se você deveria automatizar. É o que automatizar primeiro. E a maioria começa pelo lugar errado.",
    blocks: [
      { type: "p", text: "Quando um negócio decide automatizar, quase sempre começa pelo mais visível ou pelo mais incômodo. Parece lógico, mas raramente é o mais rentável. A primeira automação deveria pagar as seguintes, e para isso é preciso escolhê-la com critério, não por intuição." },
      { type: "p", text: "Neste artigo mostramos o método que usamos para decidir por onde começar. É o mesmo que aplicamos no diagnóstico de cada projeto." },

      { type: "h2", text: "Primeiro, liste processos, não tarefas", id: "lista-procesos" },
      { type: "p", text: "Uma tarefa é copiar um dado de um e-mail para uma planilha. Um processo é tudo o que acontece desde que o pedido chega até o cliente receber a nota fiscal. Automatizar tarefas soltas dá alívios pequenos. Automatizar um processo completo muda como o negócio opera." },
      { type: "p", text: "Comece escrevendo os processos que você repete toda semana. Não precisa de um diagrama elegante. Uma lista em uma planilha basta: nome do processo, quem faz, com que frequência, quanto tempo leva." },

      { type: "h2", text: "Dê nota a cada processo em três eixos", id: "tres-ejes" },
      { type: "p", text: "Com a lista pronta, dê uma nota de 1 a 5 a cada processo em três dimensões. A soma dá uma prioridade objetiva, não um palpite." },
      { type: "list", items: [
        "Frequência: com que frequência acontece. Um processo diário pesa mais que um mensal.",
        "Tempo: quantas horas consome por mês somando todas as vezes que é feito.",
        "Erro: quanto custa quando algo sai errado. Um erro no faturamento custa mais que um em um relatório interno.",
      ]},
      { type: "p", text: "O processo com a maior nota costuma ser o melhor candidato. Não o mais urgente na sua cabeça, e sim o que concentra mais tempo e risco." },

      { type: "h2", text: "Descarte o que muda o tempo todo", id: "descartar" },
      { type: "p", text: "Há processos que parecem ideais para automatizar, mas mudam de regras todo mês. Automatizar algo instável é construir na areia: você monta, o critério muda e é preciso refazer. Esses processos primeiro se estabilizam e depois se automatizam." },
      { type: "p", text: "O sinal de alerta é simples. Se ninguém da equipe consegue explicar as regras exatas do processo sem dizer depende, ele ainda não está pronto para automatizar." },

      { type: "callout", title: "Caso real", body: "Uma agência de marketing tinha dois candidatos: os relatórios mensais das suas 12 contas e a distribuição de tarefas internas. A distribuição mudava de critério toda semana conforme a carga da equipe. Os relatórios seguiam sempre os mesmos passos. Começamos pelos relatórios. Resultado: 36 horas por mês liberadas, e com esse tempo recuperado a equipe finalmente conseguiu estabilizar o processo de distribuição para automatizá-lo depois." },

      { type: "h2", text: "Comece por algo que possa ser medido", id: "medible" },
      { type: "p", text: "A primeira automação tem uma função extra: convencer o resto da equipe de que isso funciona. Por isso convém que seja algo cujo resultado apareça em números claros. Horas economizadas, erros evitados, tempo de resposta reduzido. Quando o impacto é visível, as próximas automações deixam de ser uma discussão." },

      { type: "stat", value: "36 h/mês", label: "foi o que a primeira automação bem escolhida liberou em uma única agência" },

      { type: "h2", text: "A ordem certa, em resumo", id: "resumen" },
      { type: "p", text: "Liste processos completos, não tarefas. Dê notas por frequência, tempo e custo do erro. Descarte os que ainda mudam de regras. E comece por um cujo resultado possa ser medido, para que a primeira vitória financie as seguintes." },
      { type: "p", text: "Se você quer que façamos esse diagnóstico com você, é exatamente assim que cada projeto começa. Sem custo, e se o seu caso não for para nós, dizemos." },
    ],
  },

  "tu-equipo-no-es-lento": {
    category: "Processos",
    title: "Sua equipe não é lenta. É o seu processo.",
    excerpt:
      "Quando algo se perde ou chega atrasado, a reação natural é procurar o responsável. Quase sempre o responsável não é uma pessoa.",
    author: "Editorial RDMD",
    dateLabel: "21 de maio de 2026",
    readingTime: "5 min de leitura",
    imageAlt: "Engrenagens mecânicas de bronze, as partes de um sistema",
    hook: "Você contrata gente boa. E mesmo assim as coisas se perdem, chegam atrasadas, são feitas duas vezes. O problema não é quem você contratou.",
    blocks: [
      { type: "p", text: "Há uma conversa que se repete em quase todas as pequenas empresas que crescem. Algo dá errado, alguém pergunta de quem foi a culpa, e a resposta acaba sendo uma pessoa. Da próxima vez, acontece de novo, com outra pessoa. Você troca as pessoas e o problema continua." },
      { type: "p", text: "Quando o mesmo erro acontece com pessoas diferentes, o erro não está nas pessoas. Está no processo em volta delas." },

      { type: "h2", text: "O sinal: o problema sobrevive às pessoas", id: "senal" },
      { type: "p", text: "Este é o teste mais simples. Se você demite quem cometeu o erro, contrata alguém melhor, e dois meses depois o mesmo erro reaparece, não era um problema de talento. Era um processo que faz tropeçar qualquer um que passe por ele." },
      { type: "p", text: "Bons processos tornam difícil errar. Processos ruins tornam o erro uma questão de tempo." },

      { type: "h2", text: "Onde os processos quebrados se escondem", id: "donde" },
      { type: "p", text: "Processos que falham raramente parecem processos. Parecem costumes. Alguns sinais de que você tem um quebrado:" },
      { type: "list", items: [
        "O conhecimento vive na cabeça de uma pessoa, e quando ela não está, ninguém sabe como se faz.",
        "A informação é copiada à mão de um lugar para outro várias vezes por dia.",
        "Para saber o status de algo, é preciso perguntar em um chat em vez de olhar em um sistema.",
        "O mesmo dado existe em três lugares diferentes, e você nunca tem certeza de qual é o correto.",
      ]},

      { type: "h2", text: "Por que culpar a pessoa é cômodo e caro", id: "culpar" },
      { type: "p", text: "Culpar alguém é rápido e não obriga a mudar nada. Consertar o processo é mais lento e obriga a olhar como o negócio funciona de verdade. Por isso a maioria escolhe a primeira opção, de novo e de novo, pagando o mesmo erro em parcelas." },
      { type: "p", text: "A empresa que decide consertar o processo paga uma vez. A que continua culpando a pessoa paga todo mês." },

      { type: "callout", title: "Caso real", body: "Uma produtora de conteúdo perdia revisões o tempo todo. Aprovações se perdiam entre e-mail, Slack e WhatsApp. Toda vez culpavam quem tinha deixado passar. Substituímos o fluxo disperso por um sistema com notificações automáticas, controle de versões e rastreabilidade. Nenhuma revisão perdida depois disso. E uma equipe de seis pessoas dobrou quanto conteúdo aprovava por semana, sem contratar ninguém." },

      { type: "stat", value: "2.5x", label: "mais trabalho aprovado por semana, com a mesma equipe, depois de consertar o processo em vez da pessoa" },

      { type: "h2", text: "A mudança de pergunta", id: "cambio" },
      { type: "p", text: "Da próxima vez que algo der errado, mude a pergunta. Em vez de quem foi, pergunte que parte do processo permitiu que isso acontecesse. Essa pergunta leva a soluções que duram. A outra só leva a procurar o próximo culpado." },
      { type: "p", text: "Mapear e redesenhar processos para que seja difícil errar é a base do que fazemos. Se você quer ver onde o seu está falhando, vamos começar por um diagnóstico." },
    ],
  },

  "como-preparar-tus-datos-para-automatizar": {
    category: "Dados",
    title: "Como preparar seus dados para adotar a automação com sucesso",
    excerpt:
      "Por que ter dados limpos, organizados e acessíveis é a base de uma automação confiável e de melhores resultados no negócio.",
    author: "Editorial RDMD",
    dateLabel: "18 de julho de 2026",
    readingTime: "5 min de leitura",
    imageAlt: "Mãos escrevendo com caneta-tinteiro em uma folha sobre uma mesa de madeira",
    hook: "Uma automação faz exatamente o que os dados mandam. Se os dados estão bagunçados, você só automatiza a bagunça mais rápido.",
    blocks: [
      { type: "p", text: "Quando uma automação falha, a causa quase nunca é a ferramenta. É que o mesmo cliente aparece três vezes com nomes diferentes, que a data vem em dois formatos ou que a informação vive no e-mail de uma só pessoa. Antes de construir, vale olhar os dados." },
      { type: "p", text: "A boa notícia: você não precisa de um projeto de dados de seis meses. Precisa organizar só o necessário para o processo que vai automatizar." },

      { type: "h2", text: "O que significa ter dados prontos", id: "datos-listos" },
      { type: "p", text: "Para uma pequena ou média empresa, dados prontos significam três coisas concretas." },
      { type: "list", items: [
        "Limpos: sem duplicados, sem campos vazios no que importa e com um só formato para datas, telefones e valores.",
        "Organizados: cada dado tem um lugar fixo. O status de um pedido está sempre na mesma coluna, não às vezes em uma anotação.",
        "Acessíveis: o sistema consegue lê-los sem que alguém os copie à mão. Estão em uma ferramenta conectada, não em um arquivo na área de trabalho de alguém.",
      ]},

      { type: "h2", text: "Por onde começar", id: "empezar" },
      { type: "p", text: "Não é preciso organizar a empresa inteira. Pegue o processo que você quer automatizar e siga esta ordem." },
      { type: "list", items: [
        "Liste os dados que o processo realmente usa. Costumam ser menos do que se imagina.",
        "Descubra onde cada um vive hoje: CRM, planilhas, e-mail, WhatsApp, a memória de alguém.",
        "Escolha uma única fonte para cada dado. Se o telefone do cliente está em três lugares, decida qual vale.",
        "Limpe uma vez o que já existe e defina uma regra para que o que é novo entre certo desde o início.",
      ]},

      { type: "callout", title: "Caso real", body: "Um e-commerce de moda em Bogotá queria que um agente respondesse pelo WhatsApp o status dos pedidos. Antes de conectá-lo, as informações de pedidos, trocas e devoluções foram unificadas na loja como fonte única. Com isso em ordem, o agente resolve 78 por cento das consultas sem intervenção humana." },

      { type: "stat", value: "78%", label: "das consultas resolvidas sem intervenção humana quando o agente lê uma única fonte de dados organizada" },

      { type: "h2", text: "Os sinais de que ainda não está pronto", id: "senales" },
      { type: "list", items: [
        "Para responder uma pergunta simples é preciso olhar dois ou três sistemas.",
        "Existem planilhas com versões como final, final dois ou a boa.",
        "Só uma pessoa sabe onde está determinada informação.",
        "Os relatórios de um mesmo período dão números diferentes conforme quem os monta.",
      ]},
      { type: "p", text: "Se você reconhece algum, não é um problema grave. É o primeiro passo do projeto. No diagnóstico revisamos os dados do processo com você e dizemos o que organizar antes de automatizar, para que o sistema funcione desde o primeiro dia." },
    ],
  },

  "que-es-un-agente-de-ia": {
    category: "IA aplicada",
    title: "O que é um agente de IA e para que serve em uma pequena empresa",
    excerpt:
      "Sem tecnicismos. O que é um agente de IA, o que ele pode fazer hoje por um pequeno negócio e onde ainda não convém usá-lo.",
    author: "Editorial RDMD",
    dateLabel: "21 de maio de 2026",
    readingTime: "7 min de leitura",
    imageAlt: "Orbe de luz quente em um escritório escuro, inteligência presente",
    hook: "Todo mundo fala de agentes de IA. Poucos explicam o que são sem tentar vender algo. Aqui vai a versão honesta para um pequeno negócio.",
    blocks: [
      { type: "p", text: "O termo agente de IA é usado para tudo e por isso já não significa nada. Vamos trazê-lo para algo concreto e útil para uma empresa que não tem um departamento de tecnologia." },

      { type: "h2", text: "O que é um agente, de forma simples", id: "que-es" },
      { type: "p", text: "Um agente de IA é um programa que entende o que escrevem para ele em linguagem normal, decide o que fazer e executa uma ação. A diferença para um chatbot antigo é que o chatbot só seguia um roteiro fixo. O agente entende a intenção mesmo quando a pergunta vem de mil formas diferentes, e pode fazer coisas, não só responder." },
      { type: "p", text: "Um exemplo concreto. Um cliente escreve no seu WhatsApp: cadê meu pedido, onde está o que comprei ou meu pacote já chegou. Um chatbot antigo precisaria de uma correspondência exata. Um agente entende que as três perguntas são a mesma, busca o pedido no seu sistema e responde com o status real." },

      { type: "h2", text: "O que ele pode fazer hoje por um pequeno negócio", id: "que-hace" },
      { type: "p", text: "Sem exagerar o que existe hoje, estas são as tarefas em que um agente já rende de verdade:" },
      { type: "list", items: [
        "Atender consultas repetitivas 24 horas por dia: horários, preços, estoque, status de pedidos, devoluções.",
        "Capturar e classificar leads assim que chegam, e enviar a primeira mensagem antes que esfriem.",
        "Ler documentos como notas fiscais ou formulários e extrair os dados sem que ninguém os digite.",
        "Agendar horários e reuniões conversando com o cliente, sem você mexer na agenda à mão.",
      ]},

      { type: "h2", text: "Onde ainda não convém", id: "donde-no" },
      { type: "p", text: "Ser honesto sobre os limites faz parte de fazer bem. Um agente ainda não é a ferramenta certa para:" },
      { type: "list", items: [
        "Decisões que exigem critério humano apurado, como negociar um contrato importante ou lidar com uma reclamação delicada.",
        "Tarefas em que um erro tem consequências graves e não há como revisar antes de agir.",
        "Processos que mudam de regras o tempo todo e que ninguém consegue definir com clareza.",
      ]},
      { type: "p", text: "A chave está nos limites. Um agente bem feito sabe quando não sabe, e nesse momento passa a conversa para uma pessoa em vez de inventar uma resposta." },

      { type: "callout", title: "Caso real", body: "Um e-commerce de moda recebia as mesmas perguntas o dia inteiro: status do pedido, trocas de tamanho, devoluções. Conectamos um agente à loja. Hoje ele resolve 78 por cento das consultas sem intervenção humana e só passa para uma pessoa quando detecta algo fora do comum. O tempo médio de resposta caiu de quatro horas para noventa segundos." },

      { type: "stat", value: "78%", label: "das consultas resolvidas sem intervenção humana por um agente com escopo bem definido" },

      { type: "h2", text: "Como saber se seu negócio está pronto", id: "listo" },
      { type: "p", text: "Você não precisa de milhares de dados nem de uma equipe técnica. Precisa de duas coisas: uma tarefa repetitiva que hoje consome seu tempo e as informações para que o agente a faça bem, como seu catálogo, suas perguntas frequentes ou suas conversas anteriores. Com isso, começa-se com um escopo pequeno e se amplia." },
      { type: "p", text: "O importante é não instalar IA para dizer que tem IA. Ela se aplica a um problema concreto que hoje custa tempo ou dinheiro, e o resultado é medido. Se você quer ver qual tarefa do seu negócio faz sentido resolver assim, vamos conversar." },
    ],
  },

  "del-prototipo-a-produccion": {
    category: "Estratégia",
    title: "Do protótipo à produção: como escalar uma automação",
    excerpt:
      "Os passos para levar uma automação do teste à operação diária, medir como ela rende e fazê-la crescer com confiança.",
    author: "Editorial RDMD",
    dateLabel: "11 de agosto de 2026",
    readingTime: "6 min de leitura",
    imageAlt: "Três monitores ligados e uma luminária de mesa em um escritório na penumbra",
    hook: "Fazer uma automação funcionar em um teste é a parte fácil. O que separa um experimento de um sistema é ele continuar funcionando no décimo segundo mês.",
    blocks: [
      { type: "p", text: "Quase todas as automações começam igual: alguém monta um teste, roda com três casos e funciona. A equipe se anima. Dois meses depois, o teste continua sendo teste, ou quebrou na primeira semana em que entrou um caso diferente e ninguém voltou a confiar nele." },
      { type: "p", text: "Ir para produção não é apertar um botão. É um trabalho com passos claros, e quando eles são respeitados, a automação passa a fazer parte de como a empresa opera." },

      { type: "h2", text: "O que muda entre um teste e a produção", id: "prueba-vs-produccion" },
      { type: "p", text: "Um teste responde a uma única pergunta: dá para fazer. A produção responde a outras quatro, e todas importam mais." },
      { type: "list", items: [
        "Volume: o teste processa dez casos. A produção processa centenas por mês, em horários que ninguém vigia.",
        "Variedade: no teste os dados chegam limpos. Na operação real chegam incompletos, duplicados ou em outro formato.",
        "Falhas: o teste roda com alguém olhando. Na produção, quando algo falha, o sistema precisa avisar sozinho.",
        "Dono: o teste é de quem o montou. Na produção precisa haver uma pessoa responsável por mantê-lo funcionando.",
      ]},

      { type: "h2", text: "Os passos para colocá-la em operação", id: "pasos" },
      { type: "p", text: "Esta é a ordem que seguimos em cada projeto. Pular um passo quase sempre cobra seu preço depois." },
      { type: "list", items: [
        "Definir o sucesso com um número antes de construir: horas economizadas, tempo de resposta, erros por mês. Sem esse número não há como saber se funciona.",
        "Rodar em paralelo: durante duas ou três semanas o processo manual e o automático convivem, e os resultados são comparados caso a caso.",
        "Desenhar o caminho de erro: o que acontece quando a automação não consegue resolver algo. Ela precisa passar para uma pessoa com todo o contexto, nunca ficar calada.",
        "Ligar por partes: primeiro um cliente, um tipo de solicitação ou uma equipe. Quando isso roda estável, amplia-se.",
        "Documentar e entregar: quem a revisa, quais alertas existem e o que fazer quando disparam.",
      ]},

      { type: "callout", title: "Caso real", body: "Uma agência de performance na Cidade do México automatizou os relatórios mensais das suas 12 contas. Antes de desligar o processo manual, os dois sistemas rodaram juntos um ciclo completo e foram comparados conta por conta. Hoje a equipe valida cada relatório em cerca de quatro minutos e recuperou 36 horas por mês que antes iam na montagem de relatórios." },

      { type: "h2", text: "Como medir se está rendendo", id: "medir" },
      { type: "p", text: "Uma automação em produção precisa de três sinais à vista, revisados toda semana no início e todo mês quando já está estável." },
      { type: "list", items: [
        "Quantos casos processou e quantos concluiu sem ajuda.",
        "Quantos passou para uma pessoa e por quê. Se um motivo se repete, essa é a próxima melhoria.",
        "O número de sucesso definido no início, comparado com o ponto de partida.",
      ]},

      { type: "stat", value: "36 h", label: "recuperadas todo mês em relatórios por uma agência de 12 contas" },

      { type: "h2", text: "Escalar com confiança", id: "escalar" },
      { type: "p", text: "Quando uma automação está estável há alguns meses, com falhas bem tratadas e números medidos, ela ganha o direito de crescer: mais volume, mais clientes, um segundo processo conectado ao primeiro. Escalar algo que ainda não é confiável só multiplica o problema." },
      { type: "p", text: "Se você tem um teste que funcionou e não sabe como transformá-lo em algo que a equipe use todos os dias, esse é exatamente o trabalho que fazemos. Vamos conversar." },
    ],
  },

  "como-los-agentes-de-ia-cambian-el-trabajo": {
    category: "IA aplicada",
    title: "Como os agentes de IA estão mudando o trabalho do dia a dia",
    excerpt:
      "Como os agentes de IA assumem tarefas repetitivas, organizam a operação e aumentam a produtividade das equipes.",
    author: "Editorial RDMD",
    dateLabel: "2 de junho de 2026",
    readingTime: "6 min de leitura",
    imageAlt: "Escritório com poltronas de couro e grandes janelas com luz de entardecer",
    hook: "A mudança não é um agente fazer o trabalho de uma pessoa. É a pessoa deixar de fazer a parte do trabalho que nunca deveria ter sido dela.",
    blocks: [
      { type: "p", text: "Na maioria das equipes há tarefas que ninguém escolheu fazer: copiar dados entre sistemas, responder a mesma pergunta vinte vezes por dia, correr atrás de aprovações em três canais diferentes. São necessárias, mas consomem as horas que a equipe poderia dedicar a clientes, vendas ou qualidade." },
      { type: "p", text: "É aí que os agentes de IA estão mudando o dia a dia. Eles assumem essas tarefas, fazem sempre do mesmo jeito e devolvem a uma pessoa só o que exige critério." },

      { type: "h2", text: "O que um agente faz dentro de um processo", id: "que-hace" },
      { type: "p", text: "Um agente entende uma solicitação escrita em linguagem normal, decide o próximo passo e o executa nas suas ferramentas. Em um processo real, fica assim:" },
      { type: "list", items: [
        "Recebe uma solicitação por WhatsApp, e-mail ou formulário e entende o que se pede, mesmo escrito de mil formas.",
        "Busca a informação nos seus sistemas: pedidos, agenda, catálogo, histórico do cliente.",
        "Executa a ação: responde, agenda, atualiza o CRM ou avisa a pessoa certa.",
        "Registra o que fez, para que qualquer um possa revisar depois.",
      ]},

      { type: "h2", text: "Onde se nota primeiro", id: "donde-se-nota" },
      { type: "list", items: [
        "Atendimento ao cliente: as perguntas repetitivas são respondidas em segundos, a qualquer hora.",
        "Vendas: cada lead recebe resposta imediata e fica classificado antes que alguém mexa nele.",
        "Operação interna: aprovações, lembretes e acompanhamentos deixam de depender de alguém se lembrar.",
      ]},

      { type: "callout", title: "Caso real", body: "Uma produtora de conteúdo em Buenos Aires coordenava as aprovações de peças entre e-mail, Slack e WhatsApp. Isso foi substituído por um sistema com notificações automáticas e controle de versões. A equipe de seis pessoas hoje aprova 2,5 vezes mais conteúdo por semana, sem contratar ninguém." },

      { type: "stat", value: "2.5x", label: "mais conteúdo aprovado por semana com a mesma equipe de seis pessoas" },

      { type: "h2", text: "O que não muda", id: "lo-que-no-cambia" },
      { type: "p", text: "Um agente bem desenhado tem limites claros. As decisões delicadas, as negociações e as reclamações complexas continuam nas mãos de pessoas. A diferença é que essas pessoas chegam com o contexto completo e com tempo para atendê-las bem." },
      { type: "p", text: "Por isso a mudança é sentida pela equipe antes de aparecer nos números: menos interrupções, menos tarefas pendentes no fim do dia e mais tempo para o trabalho que realmente move a empresa." },

      { type: "h2", text: "Como começar", id: "empezar" },
      { type: "p", text: "Escolha uma tarefa repetitiva, com regras claras e volume suficiente para notar a diferença. Começa-se com um escopo pequeno, mede-se e amplia-se. Se você quer saber qual tarefa da sua empresa faz mais sentido entregar a um agente, vamos conversar." },
    ],
  },
};
