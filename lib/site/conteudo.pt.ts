/**
 * Texto do site de vendas em português. O inglês (conteudo.en.ts) segue a mesma forma.
 * Regras que valem para qualquer mudança aqui:
 * - nenhum nome, marca ou depoimento de cliente sem autorização escrita;
 * - número só medido e anônimo (os valores moram em lib/site/prova.ts);
 * - nada de preço, prazo fechado ou garantia.
 * Nos títulos, o trecho entre ** e ** é o fecho em negrito.
 */

import type { FalaDaCena } from "./cena"
import { PROVA, PROVA_ESCRITA } from "./prova"

const m = PROVA_ESCRITA.pt
const Periodo = m.periodo.charAt(0).toUpperCase() + m.periodo.slice(1)

const pt = {
  comum: {
    chamar: "Falar no WhatsApp",
    chamarCurto: "WhatsApp",
    menu: "Menu",
    fechar: "Fechar",
    inicio: "Página inicial da SPXia",
    pular: "Ir para o conteúdo",
    navegacao: "Principal",
    nav: [
      { href: "/chat-spx", rotulo: "WhatsApp com IA" },
      { href: "/voxia", rotulo: "Telefone com IA" },
      { href: "/automacoes", rotulo: "Automações e sistemas", curto: "Automações" },
      { href: "/consultoria", rotulo: "Consultoria e treinamento", curto: "Consultoria" },
      { href: "/sobre", rotulo: "Sobre" },
    ],
    rodape: {
      assinatura: "A tecnologia trabalha. **O tempo é seu.**",
      sobre: "Inteligência artificial para empresas que querem dedicar mais tempo às pessoas.",
      ofertas: "O que a SPXia faz",
      empresa: "A empresa",
      contato: "Contato",
      diagnostico: "Diagnóstico gratuito",
      areaCliente: "Área do cliente",
      privacidade: "Privacidade",
      termos: "Termos",
      direitos: "© 2026 SPXia",
      idioma: "Idioma",
    },
    msgPadrao: "Olá! Vim pelo site da SPXia e quero conversar.",

    /** A conversa ao vivo: o visitante diz o que vende e a IA atende um cliente dele. */
    demo: {
      pergunta: "O que a sua empresa vende?",
      campo: "apartamentos, energia solar, óculos",
      ver: "Ver a IA atender",
      vendo: "Escrevendo",
      ramosRotulo: "Ou escolha um ramo",
      ramos: ["Imobiliária", "Energia solar", "Ótica", "Dentista", "Peças agrícolas"],
      exemplo: {
        negocio: "imobiliária",
        nome: "Imobiliária",
        falas: [
          { de: "cliente", texto: "Oi, vi o anúncio do apartamento de 3 quartos. Ainda tem?" },
          { de: "ia", texto: "Oi, boa noite! Isso a equipe confirma amanhã cedo. É para morar ou investir?" },
          { de: "cliente", texto: "Morar. Até uns 450 mil, perto de escola. Dá para visitar sábado de manhã?" },
          { de: "ia", texto: "Anotei o pedido de visita para sábado de manhã. A equipe te chama cedo para confirmar." },
        ] as FalaDaCena[],
        feito: { o: "Visita pedida", quando: "sábado de manhã" },
        resumo: [
          "Quer apartamento de 3 quartos para morar",
          "Até R$ 450 mil, perto de escola",
          "Visita pedida para sábado de manhã",
        ],
        perguntas: ["Aceita financiamento?", "Tem vaga de garagem?", "Posso visitar hoje à noite?"],
      },
      atendendo: "IA atendendo",
      conversa: "Conversa de demonstração",
      digitando: "A IA está escrevendo",
      legendaExemplo: "Conversa de exemplo. Diga o que a sua empresa vende e a IA escreve a sua, na hora.",
      // Depois da cena do visitante: de quem é a conversa e o limite da demonstração, numa frase só.
      legendaViva: "Escrita agora pela IA para {negocio}. Sem os seus preços, ela anota e chama a equipe.",
      passou: "Resumo enviado para a equipe",
      convite: "Agora é com você. Escreva como se fosse um cliente:",
      campoCliente: "Escreva como cliente",
      enviar: "Enviar mensagem",
      quero: "Quero no meu WhatsApp",
      // A mensagem do WhatsApp depois do teste: com a empresa na voz do visitante ("da minha ótica").
      msgComEmpresa: "Olá! Testei a demonstração no site da SPXia e quero uma atendente de IA no WhatsApp {daMinha}.",
      // Quando a IA não devolve o nome da empresa num formato que caiba na frase.
      msgComNegocio:
        "Olá! Testei a demonstração no site da SPXia com \"{negocio}\" e quero uma atendente de IA no WhatsApp.",
      fim: "Deu para ver como ela atende. O próximo passo é com a nossa equipe, que mostra como fica com os dados da sua empresa.",
      avisos: {
        semIa:
          "A demonstração ao vivo está fora do ar agora. A conversa de exemplo continua aqui, e a equipe responde no WhatsApp.",
        limite: "Você já testou bastante por agora. Para continuar, fale com a equipe no WhatsApp.",
        ia: "A IA não respondeu desta vez. Tente de novo em instantes.",
      },
    },
  },

  inicio: {
    capa: {
      titulo: "Sua empresa fechou às 18h. **O cliente escreveu às 23:04.**",
      apoio:
        "A SPXia, de Sinop, põe uma inteligência artificial no WhatsApp da sua empresa. Ela responde na hora, combina o próximo passo e deixa o resumo para a equipe.",
      // No celular a conversa precisa caber na primeira tela: o apoio vira uma linha.
      apoioCurto: "A SPXia põe uma IA no seu WhatsApp.",
    },

    /** 23:04 a 23:12: a espera, medida. A rolagem faz o tempo passar. */
    espera: {
      titulo: `A IA responde **${m.iaEntre}.**`,
      apoio: `Ela espera o cliente terminar de escrever antes de responder. Quando quem responde primeiro é uma pessoa da equipe, o cliente espera ${m.pessoa}. Medimos numa imobiliária que atende com a SPXia, ${m.periodo}.`,
      // O cronômetro da dobra: "O cliente escreveu há 2 min 41 s".
      ha: { antes: "O cliente escreveu há", depois: "" },
      s: "s",
      min: "min",
      ia: "A IA responde",
      iaValor: m.ia,
      pessoa: "Uma pessoa responde",
      pessoaValor: m.pessoa,
      eixo: ["0", "2 min", "4 min", "6 min", "8 min"],
      lida: `Numa régua de ${m.regua}, a IA responde ${m.iaEntre} e uma pessoa responde ${m.pessoaEntre}.`,
    },

    /** O amanhecer termina no título da manhã. A hora fica à parte: no céu ela é o relógio grande. */
    aurora: {
      hora: "08:00.",
      titulo: "Você chegou. **Já estava resolvido.**",
    },

    manha: {
      texto:
        "A equipe abre o WhatsApp e encontra o cliente atendido, o próximo passo combinado e o resumo da conversa. Negociar, fechar e decidir continuam com gente.",
      janela: "WhatsApp da empresa",
      cliente: "Cliente das 23:04",
      resumo: "Resumo da IA",
      proximo: "Próximo passo",
      estado: "A equipe confirma com o cliente",
      lida: "A conversa da noite, como a equipe encontra de manhã: o resumo da IA e o próximo passo.",
      chamar: "Quero isso na minha empresa",
      seguir: "Como o Chat SPX trabalha",
    },

    /** As medições, uma por desenho. Cada frase é rótulo leve com o número em negrito no fim. */
    prova: {
      titulo: `${Periodo}, **numa imobiliária.**`,
      apoio: "Os números de uma operação que atende com a SPXia. O nome do cliente fica reservado.",
      dez: { rotulo: "Conversas novas em que a IA respondeu primeiro:", valor: m.iaPrimeiro },
      cem: { rotulo: "Passagens para a equipe aprovadas na avaliação automática:", valor: m.passagensAprovadas },
      erros: { rotulo: "Conversas em que a IA deu informação errada:", valor: m.erros },
      pessoas: { rotulo: "Pessoas que escrevem para essa imobiliária:", valor: m.pessoasPorMes },
      passagens: { rotulo: "Conversas entregues à equipe com o resumo:", valor: m.passagensPorMes },
      nota: `O tempo de resposta é a mediana até a primeira resposta, mês a mês; a linha da pessoa conta as conversas em que foi ela quem respondeu primeiro. A avaliação automática cobre ${m.amostra}, a partir de julho.`,
    },

    solucoes: {
      titulo: "Onde a IA entra **na sua empresa.**",
      // Depois que o visitante testa a demonstração, o título fala da empresa dele.
      tituloCom: "Onde a IA entra **{em}.**",
      conhecer: "Conhecer",
      itens: [
        {
          href: "/chat-spx",
          nome: "Chat SPX",
          d: "IA no WhatsApp e no Instagram. Atende na hora, pergunta o que falta, agenda e passa para a pessoa certa.",
        },
        { href: "/voxia", nome: "VoxIA", d: "IA no telefone. Liga de volta, conversa por voz e agenda." },
        {
          href: "/automacoes",
          nome: "Automações e sistemas",
          d: "Cadastro, cobrança e relatório rodando sozinhos, ligados ao sistema que você já usa.",
        },
        {
          href: "/consultoria",
          nome: "Consultoria e treinamento",
          d: "Mostramos onde a IA faz diferença antes de você investir, e deixamos a equipe à vontade com ela.",
        },
      ],
      // O que aparece dentro dos quadros: um pedaço da tela de cada produto.
      canais: ["WhatsApp", "Instagram"],
      ligacao: { estado: "Em ligação", feito: "Visita agendada" },
      cobranca: {
        nome: "Cobrança",
        passos: ["Emitida", "Conferida pela IA"],
        espera: "Aguardando a sua aprovação",
        feita: "Envio aprovado",
      },
    },

    comeco: {
      titulo: "Você conta como é o seu dia. **O resto é com a gente.**",
      // O recado: a mensagem do WhatsApp já escrita, que o visitante pode mudar antes de enviar.
      recado: "A sua mensagem já está escrita. Mude o que quiser.",
      para: "Para a SPXia",
      enviar: "Enviar no WhatsApp",
      nota: "Abre o WhatsApp com a mensagem pronta. A gente responde por lá.",
      depois: "O que acontece depois",
      passos: [
        { t: "Você chama no WhatsApp", d: "A gente responde e marca a conversa." },
        {
          t: "Diagnóstico gratuito",
          d: "Um questionário curto e uma conversa de 30 minutos. Você sai com um caminho claro, mesmo que decida não seguir com a gente.",
        },
        { t: "A SPXia monta", d: "Configuramos, ligamos ao que você já usa e testamos antes de entrar no ar." },
        {
          t: "Entra no ar",
          d: "As primeiras soluções costumam entrar no ar em poucas semanas. Depois a gente continua por perto: ajusta, treina a equipe e sugere o próximo passo.",
        },
      ],
      questionario: "Prefiro começar pelo questionário",
    },

    perguntas: {
      titulo: "O que todo dono **pergunta antes.**",
      itens: [
        {
          p: "Meu cliente não gosta de falar com robô.",
          r: "Seu cliente quer resposta. Quem chama às onze da noite prefere ser atendido na hora a esperar até de manhã. E a IA não fica com ele até o fim: na hora de negociar, ela passa a conversa para o seu vendedor, com o resumo do que já foi dito.",
        },
        {
          p: "E se a IA errar?",
          r: `Erra, e a gente mede quanto. Em ${PROVA.conversasAvaliadas} conversas avaliadas numa operação em produção, ${PROVA.conversasComErro} tiveram informação errada. Sem preço ou estoque ligado ao sistema, a IA não inventa número: anota o pedido e chama uma pessoa. Decisão sensível continua sendo de gente.`,
        },
        {
          p: "A IA vai substituir minha equipe?",
          r: "Não. A IA cuida do que se repete: responder dúvidas comuns, registrar informações, lembrar dos retornos. Sua equipe fica com o que precisa de gente: a conversa, a negociação e a decisão.",
        },
        {
          p: "Funciona com o sistema que eu já uso?",
          r: "Quando o seu sistema permite conexão, a gente liga a IA nele. No diagnóstico olhamos o que você usa e explicamos como a conexão vai funcionar antes de qualquer proposta. Se não der para conectar, a IA atende do mesmo jeito e passa a conversa para a equipe com o resumo.",
        },
        {
          p: "Quanto custa?",
          r: "Depende do tamanho do seu atendimento. Trabalhamos com projeto de escopo fechado e com acompanhamento mensal. Depois do diagnóstico, que é gratuito, você recebe uma proposta com os valores e o que esperar, e decide com calma. No atendimento com IA, a mensalidade só começa quando a IA está no ar e aprovada por você.",
        },
        {
          p: "Quanto tempo leva para começar a funcionar?",
          r: "As primeiras soluções costumam entrar no ar em poucas semanas. Trabalhamos em etapas, e você vê algo funcionando desde a primeira entrega. Os prazos ficam combinados antes de começar.",
        },
        {
          p: "E os dados dos meus clientes?",
          r: "Seus dados continuam seus. Trabalhamos com acordo de confidencialidade, acesso só ao que é necessário e, sempre que possível, com a estrutura sob o seu controle. A LGPD entra desde o desenho da solução.",
        },
      ],
    },

    perto: {
      titulo: "De Sinop, **por perto.**",
      texto:
        "A SPXia é de Sinop, Mato Grosso. A nossa IA já atende cliente de verdade, e a gente continua do seu lado depois da entrega.",
      seguir: "Conhecer a SPXia",
    },

    fecho: {
      // O espaço preso segura "A empresa" junto: em tela estreita a hora fica na linha dela.
      titulo: "18h. A\u00a0empresa fecha. **O cliente continua escrevendo.**",
      texto: "Conte como é o atendimento da sua empresa hoje. A gente mostra como ele fica com a IA.",
      textoCom: "Conte como é o atendimento {de} hoje. A gente mostra como ele fica com a IA.",
      chamar: "Falar no WhatsApp",
    },
  },

  agenda: {
    titulo: "Ou escolha um horário",
    meta: "Diagnóstico gratuito · 30 minutos · online ou presencial",
    hoje: "HOJE",
    dias: ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"],
    legendaDia: "Escolha o dia",
    legendaHora: "Escolha o horário",
    confirmar: "Pedir este horário no WhatsApp",
    escolha: "Escolha dia e horário",
    pedido: "Olá! Quero agendar o diagnóstico gratuito para {quando}, às {hora}.\n\nNome:\nEmpresa:",
    nota: "Abre o WhatsApp com o pedido pronto. A gente confirma por lá.",
    questionario: "Prefiro responder o questionário",
  },

  chat: {
    titulo: "O Chat SPX atende seu cliente **na hora, a qualquer hora.**",
    apoio:
      "Inteligência artificial no WhatsApp e no Instagram da sua empresa. Ela responde, entende o que o cliente precisa, agenda e passa a conversa para a pessoa certa, com o resumo.",
    chamar: "Quero o Chat SPX",
    msg: "Olá! Quero conhecer o Chat SPX para o atendimento da minha empresa.",
    demo: {
      titulo: "Veja com **o seu negócio.**",
      apoio:
        "Diga o que a sua empresa vende. A IA escreve na hora a conversa de um cliente seu, e depois você fala com ela.",
    },
    /**
     * Cada coisa que a IA faz, mostrada num trecho de uma conversa só: a do apartamento de 3
     * quartos, a mesma do exemplo da página inicial. Em `conversa`, cada peça tem uma chave:
     * `cliente` e `ia` são mensagens, `audio` é a duração do áudio do cliente, `nota` é o que a
     * IA deixou anotado, `feito` (com `quando`) é o combinado e `aviso` é um registro da conversa.
     */
    faz: {
      titulo: "O que ela faz **na conversa.**",
      dia: "Domingo",
      cliente: "Cliente",
      ia: "IA",
      audio: "Áudio do cliente",
      anotado: "Anotado pela IA",
      legenda: "Conversa de exemplo. Logo abaixo, a IA escreve a da sua empresa.",
      itens: [
        {
          t: "Responde na hora",
          d: `De dia, à noite e no domingo. Numa imobiliária que atende com a SPXia, a IA responde ${m.iaEntre}.`,
          conversa: [
            { cliente: "Oi, vi o anúncio do apartamento de 3 quartos. Ainda tem?" },
            { ia: "Oi! Vou confirmar a disponibilidade com a equipe. É para morar ou para investir?" },
          ],
        },
        {
          t: "Entende texto, áudio, foto e vídeo",
          d: "O cliente fala do jeito dele. A IA acompanha.",
          conversa: [{ audio: "0:09" }, { ia: "Ouvi o seu áudio: é para morar, até uns 450 mil, perto de escola." }],
        },
        {
          t: "Pergunta o que a sua equipe perguntaria",
          d: "E anota as respostas, para ninguém perguntar de novo.",
          conversa: [
            { ia: "Vai financiar ou pagar à vista?" },
            { cliente: "Financiar. O crédito já está aprovado." },
            { nota: ["Para morar", "Até R$ 450 mil, perto de escola", "Financiamento com crédito aprovado"] },
          ],
        },
        {
          t: "Agenda e organiza",
          d: "Cada cliente fica num quadro que a equipe acompanha, com o que já foi combinado.",
          conversa: [
            { ia: "Posso deixar uma visita pedida para sábado de manhã? A equipe confirma com você amanhã cedo." },
            { cliente: "Pode ser." },
            { feito: "Visita pedida", quando: "sábado de manhã" },
          ],
        },
        {
          t: "Passa para a pessoa certa",
          d: "Na hora de negociar, a conversa vai para quem atende aquele assunto, com o resumo.",
          conversa: [
            { cliente: "E o preço, dá para negociar?" },
            { ia: "Preço quem negocia é o corretor. Ele fala com você amanhã cedo." },
            { aviso: "Conversa passada para o corretor, com o resumo" },
          ],
        },
        {
          t: "Trabalha em equipe",
          d: "Um agente para cada assunto. O cliente passa de um para o outro sem contar a história de novo.",
          conversa: [
            { cliente: "Aproveitando: moro de aluguel com vocês e o boleto deste mês não chegou." },
            { aviso: "Agente de aluguel entrou na conversa" },
            {
              ia: "Aqui é do aluguel. Já vi a conversa, não precisa repetir nada. Deixei o pedido da segunda via com o financeiro, que responde você por aqui.",
            },
          ],
        },
      ],
    },
    // Em cada limite, a frase curta é o título (com o fecho em negrito) e `d` diz o que acontece no lugar.
    naoFaz: {
      titulo: "O que ela **não faz.**",
      itens: [
        {
          t: "Não **inventa preço nem estoque.**",
          d: "Sem essa informação ligada ao sistema, ela anota o pedido e chama uma pessoa.",
        },
        { t: "Não **decide por você.**", d: "Desconto, exceção e negociação continuam com a equipe." },
        { t: "Não **trabalha sem conferência.**", d: "As conversas passam por avaliação automática." },
      ],
    },
    onde: {
      titulo: "Onde ela **trabalha.**",
      itens: [
        { t: "WhatsApp oficial", d: "Pela conexão da própria Meta, no número da sua empresa." },
        { t: "Instagram", d: "Nas mensagens diretas do perfil da empresa." },
        { t: "Aplicativo da equipe", d: "Sua equipe atende pelo celular e pelo computador, no mesmo lugar." },
        { t: "Seu sistema", d: "Quando o sistema que você usa permite conexão, a IA consulta e registra nele." },
      ],
    },
    fecho: {
      titulo: "Conte como é **o seu atendimento hoje.**",
      texto: "A gente mostra como ele ficaria com a IA.",
      chamar: "Contar no WhatsApp",
      msg: "Olá! Hoje o atendimento da minha empresa funciona assim: ",
    },
  },

  voxia: {
    titulo: "VoxIA: **a IA que liga e atende.**",
    apoio: "Retorna o contato na hora, conversa por voz e agenda a visita.",
    chamar: "Quero saber da VoxIA",
    msg: "Olá! Quero saber como a VoxIA atenderia as ligações da minha empresa.",
    // A tela de uma ligação de exemplo: os três passos são a linha do tempo dela.
    ligacao: {
      titulo: "Como é **uma ligação.**",
      legenda: "Ligação de exemplo",
      vozes: { cliente: "Cliente", voxia: "VoxIA" },
      passos: [
        "O cliente deixa o contato ou liga para a sua empresa.",
        "A VoxIA retorna na hora e conversa por voz.",
        "A visita fica agendada.",
      ],
    },
    quem: {
      frase: "Tem cliente que não digita: liga. **A VoxIA é para ele.**",
      seguir: "Para quem escreve, o Chat SPX",
    },
    fecho: {
      titulo: "Conte como chegam **as ligações na sua empresa.**",
      texto: "A gente mostra onde a VoxIA entra.",
      chamar: "Contar no WhatsApp",
      msg: "Olá! Hoje as ligações da minha empresa chegam assim: ",
    },
  },

  automacoes: {
    titulo: "Cadastro, cobrança e relatório **rodando sozinhos.**",
    apoio:
      "A SPXia automatiza o que a sua equipe repete todo dia e constrói o sistema que a sua operação pede, ligado ao que você já usa.",
    chamar: "Contar o que se repete",
    msg: "Olá! A tarefa que a minha equipe mais repete é: ",
    rodam: {
      titulo: "O que já **roda sozinho.**",
      apoio: "Rotinas em uso na própria SPXia e em clientes.",
      itens: [
        { t: "Cobrança", d: "Boleto e Pix emitidos e conferidos pela IA. Uma pessoa só aprova o envio." },
        { t: "Ata de reunião", d: "A reunião acaba e a ata chega pronta, com o que ficou combinado." },
        { t: "Contrato", d: "Montado a partir dos dados do cliente." },
        { t: "Grupos de WhatsApp", d: "Um resumo do que foi dito nos grupos da empresa, para ninguém ler tudo." },
        {
          t: "Memória da empresa",
          d: "Você pergunta e recebe a resposta que estava perdida em documentos e conversas.",
        },
      ],
      // As telas de cada rotina. O que aparece nelas é exemplo, escrito para a página, e a legenda diz isso.
      legenda: "Telas de exemplo, com conteúdo escrito para esta página.",
      cobranca: { boleto: "Boleto", pix: "Pix", aprovar: "Aprovar envio", repetir: "Ver de novo" },
      ata: {
        fim: "Reunião encerrada",
        combinado: "O que ficou combinado",
        linhas: [
          "Comercial envia a proposta revisada até sexta.",
          "Financeiro emite a cobrança da primeira parcela.",
          "Próxima reunião na terça, de manhã.",
        ],
      },
      contrato: {
        dados: "Dados do cliente",
        campos: ["Nome", "CPF ou CNPJ", "Endereço", "Serviço contratado"],
        // Os números entre chaves são os campos acima, na ordem.
        texto: "CONTRATANTE: {0}, inscrito sob {1}, com endereço em {2}, contrata {3} nas condições a seguir.",
      },
      grupos: {
        conversas: [
          { g: "Vendas", t: "O cliente de ontem pediu para rever o prazo da proposta." },
          { g: "Entregas", t: "Faltou uma caixa na entrega da manhã." },
          { g: "Financeiro", t: "O boleto da reforma venceu ontem." },
          { g: "Vendas", t: "Alguém respondeu o pessoal do Instagram?" },
          { g: "Entregas", t: "O caminhão da tarde saiu agora." },
        ],
        resumo: "Resumo de hoje",
        linhas: [
          { g: "Vendas", t: "Um cliente quer rever o prazo da proposta. Há contatos do Instagram sem resposta." },
          { g: "Entregas", t: "Faltou uma caixa de manhã. A entrega da tarde está a caminho." },
          { g: "Financeiro", t: "Um boleto venceu ontem." },
        ],
      },
      memoria: {
        escolha: "Perguntas de exemplo",
        achado: "Encontrado em",
        perguntas: [
          {
            p: "O que ficou combinado na última reunião?",
            r: "A proposta revisada segue até sexta e o financeiro emite a cobrança da primeira parcela.",
            fontes: ["Ata de reunião"],
          },
          {
            p: "O contrato inclui a instalação?",
            r: "Inclui. A instalação está no serviço contratado, e o cliente confirmou pelo WhatsApp.",
            fontes: ["Contrato", "Conversa de WhatsApp"],
          },
          {
            p: "Quem ficou de falar com o cliente do prazo?",
            r: "O comercial. O pedido de rever o prazo apareceu ontem no grupo de vendas e ainda está sem resposta.",
            fontes: ["Grupo de WhatsApp"],
          },
        ],
      },
    },
    sistemas: {
      titulo: "Sistemas **no ar.**",
      apoio: "Feitos pela nossa equipe com apoio de IA, para a rotina de cada cliente.",
      itens: [
        {
          ramo: "Sistema personalizado",
          nome: "Copilot",
          d: "Um sistema exclusivo, feito sob medida para a operação do cliente.",
        },
        {
          ramo: "Energia solar",
          nome: "Gestão de Financiamento e Fomento",
          d: "Propostas, simulações e aprovações de projetos solares num só lugar.",
        },
        {
          ramo: "Assistência técnica",
          nome: "Sistema de Ordens de Serviço",
          d: "Ordens de serviço, financeiro, estoque e clientes num só sistema.",
        },
        {
          ramo: "Prospecção de clientes",
          nome: "Captador Inteligente",
          d: "Encontra, qualifica e organiza novos contatos com IA.",
        },
      ],
    },
    principios: {
      titulo: "Como a gente **trabalha.**",
      itens: [
        "A IA prepara e confere. **A pessoa decide.**",
        "Começa lendo: o agente primeiro só consulta os seus sistemas. **Gravar, só depois de provar que acerta.**",
        "Os acessos ficam **com a sua empresa.**",
      ],
    },
    fecho: {
      titulo: "Conte qual tarefa a sua equipe **já repetiu vezes demais hoje.**",
      texto: "A gente mostra por onde começar.",
      chamar: "Contar no WhatsApp",
      msg: "Olá! A tarefa que a minha equipe mais repete é: ",
    },
  },

  consultoria: {
    titulo: "Por onde começar com IA? **Pelo que complica o seu dia.**",
    apoio:
      "Consultoria para decidir onde a IA entra primeiro. Treinamento para a sua equipe ficar à vontade com ela.",
    chamar: "Quero conversar sobre isso",
    msg: "Olá! Quero entender por onde começar com IA na minha empresa.",
    consultoria: {
      titulo: "Mostramos onde a IA faz diferença **antes de você investir.**",
      recebe: "Você recebe um caminho claro:",
      respostas: ["O que simplificar primeiro.", "Quanto custa.", "Quanto tempo leva."],
    },
    treino: {
      titulo: "Sua equipe **à vontade com a IA.**",
      texto: "Programas práticos para quem lidera e para quem executa, com exemplos da sua empresa.",
      usa: "Antes de ensinar, **a gente usa.**",
      programas: [
        { publico: "Donos, diretores e gestores", nome: "IA para quem decide" },
        { publico: "Desenvolvedores e analistas", nome: "IA para equipes técnicas" },
        { publico: "Empreendedores e profissionais", nome: "Mentoria individual" },
      ],
    },
    fecho: {
      titulo: "Diga o que mais toma **o tempo da sua equipe.**",
      texto: "A gente responde se a IA resolve e por onde começar.",
      chamar: "Contar no WhatsApp",
      msg: "Olá! O que mais toma o tempo da minha equipe é: ",
    },
  },

  sobre: {
    titulo: "A SPXia fica em **Sinop, Mato Grosso.**",
    apoio:
      "Coloca inteligência artificial no atendimento e nas rotinas das empresas, mede o que entrega e continua por perto depois.",
    chamar: "Falar com a SPXia",
    msg: "Olá! Vim pelo site da SPXia e quero conversar.",
    fatos: {
      titulo: "Onde a gente **está.**",
      desde: "Com IA em produção, atendendo cliente de verdade.",
      perto: "Perto de você, antes e depois da entrega.",
      rotulos: { whatsapp: "WhatsApp", email: "E-mail" },
      mapa: "Ver no mapa",
    },
    principios: {
      titulo: "Como a gente **trabalha.**",
      itens: [
        "A IA prepara e confere. **A pessoa decide.**",
        "Começa lendo: o agente primeiro só consulta os seus sistemas. **Gravar, só depois de provar que acerta.**",
        "Os acessos ficam **com a sua empresa.**",
        "Número no site, **só o que foi medido.**",
      ],
    },
    perguntas: {
      titulo: "O que mais **perguntam.**",
      extras: [
        {
          p: "Como funciona o diagnóstico gratuito?",
          r: "Você preenche um questionário sobre a rotina da empresa. Em até 24 horas, enviamos uma pré-análise por e-mail e WhatsApp. Depois, numa conversa de 30 minutos, mostramos por onde começar. Você sai com um caminho claro, mesmo que decida não seguir com a gente.",
        },
        {
          p: "Preciso ter equipe técnica?",
          r: "Não. Nós cuidamos da configuração, da integração e do acompanhamento, e ensinamos sua equipe a usar no dia a dia. Se você já tem equipe técnica, ela participa desde o início.",
        },
        {
          p: "Funciona para o meu ramo?",
          r: "Hoje atendemos imobiliárias, energia solar, ótica e empresas de serviço. Se a IA não fizer sentido para o seu caso agora, a gente diz.",
        },
        {
          p: "E depois da entrega, tem suporte?",
          r: "Tem. Toda solução sai com monitoramento, documentação e equipe treinada. Com o acompanhamento mensal, seguimos ajustando e melhorando junto com você.",
        },
      ],
    },
    fecho: {
      titulo: "A porta é **o WhatsApp.**",
      texto: "Chame e conte o que está tomando o tempo da sua equipe.",
      chamar: "Falar no WhatsApp",
      msg: "Olá! Vim pelo site da SPXia e quero conversar.",
    },
  },
}

export type Conteudo = typeof pt
export default pt
