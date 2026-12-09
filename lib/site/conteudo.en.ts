import type { FalaDaCena } from "./cena"
import type { Conteudo } from "./conteudo.pt"
import { PROVA, PROVA_ESCRITA } from "./prova"

const m = PROVA_ESCRITA.en
const Period = m.periodo.charAt(0).toUpperCase() + m.periodo.slice(1)

/**
 * English copy of the sales site. Same shape as conteudo.pt.ts.
 * The example conversation stays Brazilian (R$, neighborhoods); only the language changes.
 * In headings, the text between ** and ** is the bold closing.
 */
const en: Conteudo = {
  comum: {
    chamar: "Chat on WhatsApp",
    chamarCurto: "WhatsApp",
    menu: "Menu",
    fechar: "Close",
    inicio: "SPXia home page",
    pular: "Skip to content",
    navegacao: "Main",
    nav: [
      { href: "/chat-spx", rotulo: "AI on WhatsApp" },
      { href: "/voxia", rotulo: "AI on the phone" },
      { href: "/automacoes", rotulo: "Automations and systems", curto: "Automations" },
      { href: "/consultoria", rotulo: "Consulting and training", curto: "Consulting" },
      { href: "/sobre", rotulo: "About" },
    ],
    rodape: {
      assinatura: "The technology works. **The time is yours.**",
      sobre: "Artificial intelligence for companies that want to spend more time with people.",
      ofertas: "What SPXia does",
      empresa: "The company",
      contato: "Contact",
      diagnostico: "Free assessment",
      areaCliente: "Client area",
      privacidade: "Privacy",
      termos: "Terms",
      direitos: "© 2026 SPXia",
      idioma: "Language",
    },
    msgPadrao: "Hi! I found SPXia's website and I'd like to talk.",

    demo: {
      pergunta: "What does your company sell?",
      campo: "apartments, solar energy, glasses",
      ver: "Watch the AI answer",
      vendo: "Writing",
      ramosRotulo: "Or pick an industry",
      ramos: ["Real estate", "Solar energy", "Eyewear", "Dentist", "Farm parts"],
      exemplo: {
        negocio: "real estate agency",
        nome: "Real estate agency",
        falas: [
          { de: "cliente", texto: "Hi, I saw the ad for the 3-bedroom apartment. Is it still available?" },
          { de: "ia", texto: "Hi, good evening! The team will confirm that tomorrow morning. To live in or to invest?" },
          { de: "cliente", texto: "To live in. Up to around R$ 450 thousand, near a school. Can I visit Saturday morning?" },
          { de: "ia", texto: "I've noted your visit request for Saturday morning. The team will message you early to confirm." },
        ] as FalaDaCena[],
        feito: { o: "Visit requested", quando: "Saturday morning" },
        resumo: [
          "Wants a 3-bedroom apartment to live in",
          "Up to R$ 450 thousand, near a school",
          "Visit requested for Saturday morning",
        ],
        perguntas: ["Do you take financing?", "Does it have a parking space?", "Can I visit tonight?"],
      },
      atendendo: "AI answering",
      conversa: "Demo conversation",
      digitando: "The AI is writing",
      legendaExemplo: "Example conversation. Say what your company sells and the AI writes yours, on the spot.",
      legendaViva: "Written right now by the AI for {negocio}. Without your prices, it takes notes and calls the team.",
      passou: "Summary sent to the team",
      convite: "Now it's your turn. Write as if you were a customer:",
      campoCliente: "Write as a customer",
      enviar: "Send message",
      quero: "I want it on my WhatsApp",
      msgComEmpresa: "Hi! I tried the demo on SPXia's website and I want an AI assistant on WhatsApp for {daMinha}.",
      msgComNegocio:
        "Hi! I tried the demo on SPXia's website with \"{negocio}\" and I want an AI assistant on WhatsApp.",
      fim: "You've seen how it answers. The next step is with our team, who show how it looks with your company's data.",
      avisos: {
        semIa:
          "The live demo is offline right now. The example conversation is still here, and the team answers on WhatsApp.",
        limite: "You've tested plenty for now. To keep going, talk to the team on WhatsApp.",
        ia: "The AI didn't answer this time. Try again in a moment.",
      },
    },
  },

  inicio: {
    capa: {
      titulo: "Your company closed at 6 pm. **The customer wrote at 11:04 pm.**",
      apoio:
        "SPXia, from Sinop, puts an artificial intelligence on your company's WhatsApp. It replies right away, agrees on the next step and leaves the summary for your team.",
      apoioCurto: "SPXia puts an AI on your WhatsApp.",
    },

    espera: {
      titulo: `The AI replies **${m.iaEntre}.**`,
      apoio: `It waits for the customer to finish typing before it replies. When a person from the team replies first, the customer waits ${m.pessoa}. We measured it at a real estate agency served by SPXia, ${m.periodo}.`,
      ha: { antes: "The customer wrote", depois: " ago" },
      s: "s",
      min: "min",
      ia: "The AI replies",
      iaValor: m.ia,
      pessoa: "A person replies",
      pessoaValor: m.pessoa,
      eixo: ["0", "2 min", "4 min", "6 min", "8 min"],
      lida: `On a ruler of ${m.regua}, the AI replies ${m.iaEntre} and a person replies ${m.pessoaEntre}.`,
    },

    aurora: {
      hora: "8:00 am.",
      titulo: "You arrived. **It was already handled.**",
    },

    manha: {
      texto:
        "The team opens WhatsApp and finds the customer answered, the next step agreed and the summary of the conversation. Negotiating, closing and deciding stay with people.",
      janela: "Company WhatsApp",
      cliente: "The 11:04 pm customer",
      resumo: "AI summary",
      proximo: "Next step",
      estado: "The team confirms with the customer",
      lida: "The night's conversation as the team finds it in the morning: the AI's summary and the next step.",
      chamar: "I want this in my company",
      seguir: "How Chat SPX works",
    },

    prova: {
      titulo: `${Period}, **at a real estate agency.**`,
      apoio: "The numbers of an operation served by SPXia. The client's name is kept private.",
      dez: { rotulo: "New conversations where the AI replied first:", valor: m.iaPrimeiro },
      cem: { rotulo: "Handoffs to the team approved in the automatic rating:", valor: m.passagensAprovadas },
      erros: { rotulo: "Conversations where the AI gave wrong information:", valor: m.erros },
      pessoas: { rotulo: "People who write to this agency:", valor: m.pessoasPorMes },
      passagens: { rotulo: "Conversations handed to the team with the summary:", valor: m.passagensPorMes },
      nota: `Response time is the median time to the first reply, month by month; the person's line counts the conversations where a person replied first. The automatic rating covers ${m.amostra}, starting in July.`,
    },

    solucoes: {
      titulo: "Where AI comes into **your company.**",
      tituloCom: "Where AI comes into **{em}.**",
      conhecer: "See more",
      itens: [
        {
          href: "/chat-spx",
          nome: "Chat SPX",
          d: "AI on WhatsApp and Instagram. It answers right away, asks what is missing, books and hands off to the right person.",
        },
        { href: "/voxia", nome: "VoxIA", d: "AI on the phone. It calls back, talks by voice and books." },
        {
          href: "/automacoes",
          nome: "Automations and systems",
          d: "Registrations, billing and reports running on their own, connected to the system you already use.",
        },
        {
          href: "/consultoria",
          nome: "Consulting and training",
          d: "We show where AI makes a difference before you invest, and get your team at ease with it.",
        },
      ],
      canais: ["WhatsApp", "Instagram"],
      ligacao: { estado: "On a call", feito: "Visit booked" },
      cobranca: {
        nome: "Billing",
        passos: ["Issued", "Checked by the AI"],
        espera: "Waiting for your approval",
        feita: "Sending approved",
      },
    },

    comeco: {
      titulo: "You tell us how your day goes. **We take it from there.**",
      recado: "Your message is already written. Change whatever you like.",
      para: "To SPXia",
      enviar: "Send on WhatsApp",
      nota: "Opens WhatsApp with the message ready. We reply there.",
      depois: "What happens next",
      passos: [
        { t: "You message us on WhatsApp", d: "We reply and set up the conversation." },
        {
          t: "Free assessment",
          d: "A short questionnaire and a 30-minute conversation. You leave with a clear path, even if you decide not to go on with us.",
        },
        { t: "SPXia builds it", d: "We set it up, connect it to what you already use and test it before it goes live." },
        {
          t: "It goes live",
          d: "The first solutions usually go live within a few weeks. After that we stay close: we adjust, train the team and suggest the next step.",
        },
      ],
      questionario: "I'd rather start with the questionnaire",
    },

    perguntas: {
      titulo: "What every owner **asks first.**",
      itens: [
        {
          p: "My customer doesn't like talking to a robot.",
          r: "Your customer wants an answer. Someone who writes at eleven at night would rather be answered right away than wait until morning. And the AI doesn't stay with them to the end: when it's time to negotiate, it hands the conversation to your salesperson, with a summary of what was already said.",
        },
        {
          p: "What if the AI gets it wrong?",
          r: `It does, and we measure how often. Out of ${PROVA.conversasAvaliadas} rated conversations at an operation in production, ${PROVA.conversasComErro} had wrong information. Without price or stock connected to the system, the AI doesn't make up a number: it takes the request and calls a person. Sensitive decisions stay with people.`,
        },
        {
          p: "Will the AI replace my team?",
          r: "No. The AI handles what repeats: answering common questions, recording information, remembering follow-ups. Your team keeps what needs people: the conversation, the negotiation and the decision.",
        },
        {
          p: "Does it work with the system I already use?",
          r: "When your system allows a connection, we connect the AI to it. In the assessment we look at what you use and explain how the connection will work before any proposal. If it can't be connected, the AI still answers the same way and hands the conversation to the team with the summary.",
        },
        {
          p: "How much does it cost?",
          r: "It depends on the size of your customer service. We work with fixed-scope projects and with monthly support. After the assessment, which is free, you get a proposal with the prices and what to expect, and you decide at your own pace. For the AI attendant, the monthly fee only starts once the AI is live and approved by you.",
        },
        {
          p: "How long until it starts working?",
          r: "The first solutions usually go live within a few weeks. We work in stages, and you see something working from the first delivery. Timelines are agreed before we start.",
        },
        {
          p: "What about my customers' data?",
          r: "Your data stays yours. We work under a confidentiality agreement, with access only to what is needed and, whenever possible, with the infrastructure under your control. Data protection law (LGPD) is part of the design from the start.",
        },
      ],
    },

    perto: {
      titulo: "From Sinop, **close by.**",
      texto:
        "SPXia is from Sinop, Mato Grosso. Our AI already serves real customers, and we stay by your side after delivery.",
      seguir: "Meet SPXia",
    },

    fecho: {
      titulo: "6\u00a0pm. The\u00a0company closes. **The customer keeps writing.**",
      texto: "Tell us how your company's customer service works today. We show how it looks with the AI.",
      textoCom: "Tell us how customer service works at {de} today. We show how it looks with the AI.",
      chamar: "Chat on WhatsApp",
    },
  },

  agenda: {
    titulo: "Or pick a time",
    meta: "Free assessment · 30 minutes · online or in person",
    hoje: "TODAY",
    dias: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
    legendaDia: "Pick the day",
    legendaHora: "Pick the time",
    confirmar: "Request this time on WhatsApp",
    escolha: "Pick a day and time",
    pedido: "Hi! I'd like to book the free assessment for {quando}, at {hora}.\n\nName:\nCompany:",
    nota: "Opens WhatsApp with the request ready. We confirm there.",
    questionario: "I'd rather fill in the questionnaire",
  },

  chat: {
    titulo: "Chat SPX answers your customer **right away, at any hour.**",
    apoio:
      "Artificial intelligence on your company's WhatsApp and Instagram. It replies, understands what the customer needs, books appointments and hands the conversation to the right person, with a summary.",
    chamar: "I want Chat SPX",
    msg: "Hi! I'd like to learn about Chat SPX for my company's customer service.",
    demo: {
      titulo: "See it with **your own business.**",
      apoio:
        "Say what your company sells. The AI writes a conversation with one of your customers on the spot, and then you talk to it.",
    },
    faz: {
      titulo: "What it does **in the conversation.**",
      dia: "Sunday",
      cliente: "Customer",
      ia: "AI",
      audio: "Voice message from the customer",
      anotado: "Noted by the AI",
      legenda: "Example conversation. Just below, the AI writes your company's.",
      itens: [
        {
          t: "Replies right away",
          d: `By day, at night and on Sunday. At a real estate agency served by SPXia, the AI replies ${m.iaEntre}.`,
          conversa: [
            { cliente: "Hi, I saw the ad for the 3-bedroom apartment. Is it still available?" },
            { ia: "Hi! I'll confirm availability with the team. Is it to live in or as an investment?" },
          ],
        },
        {
          t: "Understands text, audio, photos and video",
          d: "The customer speaks their own way. The AI keeps up.",
          conversa: [
            { audio: "0:09" },
            { ia: "I listened to your voice message: to live in, up to around R$ 450 thousand, near a school." },
          ],
        },
        {
          t: "Asks what your team would ask",
          d: "And records the answers, so nobody asks twice.",
          conversa: [
            { ia: "Will you take out a mortgage or pay in cash?" },
            { cliente: "A mortgage. The credit is already approved." },
            { nota: ["To live in", "Up to R$ 450 thousand, near a school", "Mortgage with credit approved"] },
          ],
        },
        {
          t: "Books and organizes",
          d: "Each customer sits on a board your team follows, with what was already agreed.",
          conversa: [
            { ia: "May I leave a visit requested for Saturday morning? The team confirms with you early tomorrow." },
            { cliente: "That works." },
            { feito: "Visit requested", quando: "Saturday morning" },
          ],
        },
        {
          t: "Hands off to the right person",
          d: "When it's time to negotiate, the conversation goes to whoever handles that subject, with a summary.",
          conversa: [
            { cliente: "And the price, is it negotiable?" },
            { ia: "Price is for the broker to negotiate. They'll talk to you early tomorrow." },
            { aviso: "Conversation handed to the broker, with the summary" },
          ],
        },
        {
          t: "Works as a team",
          d: "One agent for each subject. The customer moves from one to another without telling the story again.",
          conversa: [
            { cliente: "By the way: I rent from you and this month's bill hasn't arrived." },
            { aviso: "Rentals agent joined the conversation" },
            {
              ia: "This is rentals. I've read the conversation, no need to repeat anything. I left the request for a new bill with finance, and they'll reply to you here.",
            },
          ],
        },
      ],
    },
    naoFaz: {
      titulo: "What it **doesn't do.**",
      itens: [
        {
          t: "It doesn't **make up prices or stock.**",
          d: "Without that information connected to the system, it takes the request and calls a person.",
        },
        { t: "It doesn't **decide for you.**", d: "Discounts, exceptions and negotiation stay with the team." },
        { t: "It doesn't **work unchecked.**", d: "The conversations go through automatic rating." },
      ],
    },
    onde: {
      titulo: "Where it **works.**",
      itens: [
        { t: "Official WhatsApp", d: "Through Meta's own connection, on your company's number." },
        { t: "Instagram", d: "In the direct messages of the company profile." },
        { t: "Team app", d: "Your team answers from the phone and the computer, in the same place." },
        { t: "Your system", d: "When the system you use allows a connection, the AI looks things up and records in it." },
      ],
    },
    fecho: {
      titulo: "Tell us how **your customer service works today.**",
      texto: "We'll show how it would look with the AI.",
      chamar: "Tell us on WhatsApp",
      msg: "Hi! Right now my company's customer service works like this: ",
    },
  },

  voxia: {
    titulo: "VoxIA: **the AI that calls and answers.**",
    apoio: "Returns the contact right away, talks by voice and books the visit.",
    chamar: "Tell me about VoxIA",
    msg: "Hi! I'd like to know how VoxIA would handle my company's calls.",
    ligacao: {
      titulo: "What a call **looks like.**",
      legenda: "Example call",
      vozes: { cliente: "Customer", voxia: "VoxIA" },
      passos: [
        "The customer leaves their contact or calls your company.",
        "VoxIA calls back right away and talks by voice.",
        "The visit is booked.",
      ],
    },
    quem: {
      frase: "Some customers don't type: they call. **VoxIA is for them.**",
      seguir: "For those who write, Chat SPX",
    },
    fecho: {
      titulo: "Tell us how calls **reach your company.**",
      texto: "We show where VoxIA fits.",
      chamar: "Tell us on WhatsApp",
      msg: "Hi! Right now my company's calls come in like this: ",
    },
  },

  automacoes: {
    titulo: "Registrations, billing and reports **running on their own.**",
    apoio:
      "SPXia automates what your team repeats every day and builds the system your operation needs, connected to what you already use.",
    chamar: "Tell us what repeats",
    msg: "Hi! The task my team repeats the most is: ",
    rodam: {
      titulo: "What already **runs on its own.**",
      apoio: "Routines in use at SPXia itself and at clients.",
      itens: [
        { t: "Billing", d: "Boleto and Pix issued and checked by the AI. A person only approves the sending." },
        { t: "Meeting minutes", d: "The meeting ends and the minutes arrive ready, with what was agreed." },
        { t: "Contract", d: "Put together from the client's data." },
        { t: "WhatsApp groups", d: "A summary of what was said in the company's groups, so nobody reads it all." },
        {
          t: "Company memory",
          d: "You ask, and you get the answer that was lost in documents and conversations.",
        },
      ],
      legenda: "Example screens, with content written for this page.",
      cobranca: { boleto: "Boleto", pix: "Pix", aprovar: "Approve sending", repetir: "See it again" },
      ata: {
        fim: "Meeting ended",
        combinado: "What was agreed",
        linhas: [
          "Sales sends the revised proposal by Friday.",
          "Finance issues the bill for the first installment.",
          "Next meeting on Tuesday morning.",
        ],
      },
      contrato: {
        dados: "Client data",
        campos: ["Name", "Tax ID", "Address", "Contracted service"],
        texto: "CLIENT: {0}, registered under {1}, with address at {2}, hires {3} under the terms below.",
      },
      grupos: {
        conversas: [
          { g: "Sales", t: "Yesterday's client asked to review the proposal deadline." },
          { g: "Deliveries", t: "One box was missing from the morning delivery." },
          { g: "Finance", t: "The bill for the renovation was due yesterday." },
          { g: "Sales", t: "Did anyone answer the people from Instagram?" },
          { g: "Deliveries", t: "The afternoon truck just left." },
        ],
        resumo: "Today's summary",
        linhas: [
          { g: "Sales", t: "A client wants to review the proposal deadline. Some Instagram contacts have no reply yet." },
          { g: "Deliveries", t: "One box was missing this morning. The afternoon delivery is on its way." },
          { g: "Finance", t: "One bill was due yesterday." },
        ],
      },
      memoria: {
        escolha: "Example questions",
        achado: "Found in",
        perguntas: [
          {
            p: "What was agreed in the last meeting?",
            r: "The revised proposal goes out by Friday and finance issues the bill for the first installment.",
            fontes: ["Meeting minutes"],
          },
          {
            p: "Does the contract include installation?",
            r: "It does. Installation is part of the contracted service, and the client confirmed it on WhatsApp.",
            fontes: ["Contract", "WhatsApp conversation"],
          },
          {
            p: "Who was going to talk to the client about the deadline?",
            r: "Sales. The request to review the deadline came up yesterday in the sales group and still has no reply.",
            fontes: ["WhatsApp group"],
          },
        ],
      },
    },
    sistemas: {
      titulo: "Systems **that are live.**",
      apoio: "Built by our team with AI support, for each client's routine.",
      itens: [
        {
          ramo: "Custom system",
          nome: "Copilot",
          d: "An exclusive system, built to fit the client's operation.",
        },
        {
          ramo: "Solar energy",
          nome: "Financing and Funding Management",
          d: "Proposals, simulations and approvals of solar projects in one place.",
        },
        {
          ramo: "Repair service",
          nome: "Service Order System",
          d: "Service orders, finance, stock and customers in one system.",
        },
        {
          ramo: "Customer prospecting",
          nome: "Smart Lead Finder",
          d: "Finds, qualifies and organizes new contacts with AI.",
        },
      ],
    },
    principios: {
      titulo: "How **we work.**",
      itens: [
        "The AI prepares and checks. **The person decides.**",
        "It starts by reading: at first the agent only looks things up in your systems. **Writing comes later, once it has proven it gets things right.**",
        "The access stays **with your company.**",
      ],
    },
    fecho: {
      titulo: "Tell us which task your team **has already repeated too many times today.**",
      texto: "We'll show where to start.",
      chamar: "Tell us on WhatsApp",
      msg: "Hi! The task my team repeats the most is: ",
    },
  },

  consultoria: {
    titulo: "Where to start with AI? **With what makes your day harder.**",
    apoio:
      "Consulting to decide where AI comes in first. Training so your team feels at ease with it.",
    chamar: "I want to talk about this",
    msg: "Hi! I'd like to understand where to start with AI in my company.",
    consultoria: {
      titulo: "We show where AI makes a difference **before you invest.**",
      recebe: "You get a clear path:",
      respostas: ["What to simplify first.", "How much it costs.", "How long it takes."],
    },
    treino: {
      titulo: "Your team **at ease with AI.**",
      texto: "Hands-on programs for those who lead and those who do the work, with examples from your company.",
      usa: "Before we teach it, **we use it.**",
      programas: [
        { publico: "Owners, directors and managers", nome: "AI for decision makers" },
        { publico: "Developers and analysts", nome: "AI for technical teams" },
        { publico: "Entrepreneurs and professionals", nome: "One-on-one mentoring" },
      ],
    },
    fecho: {
      titulo: "Tell us what takes the most of **your team's time.**",
      texto: "We'll tell you whether AI solves it and where to start.",
      chamar: "Tell us on WhatsApp",
      msg: "Hi! What takes the most of my team's time is: ",
    },
  },

  sobre: {
    titulo: "SPXia is based in **Sinop, Mato Grosso.**",
    apoio:
      "It puts artificial intelligence into companies' customer service and routines, measures what it delivers and stays close afterwards.",
    chamar: "Talk to SPXia",
    msg: "Hi! I found SPXia's website and I'd like to talk.",
    fatos: {
      titulo: "Where **we are.**",
      desde: "With AI in production, serving real customers.",
      perto: "Close to you, before and after delivery.",
      rotulos: { whatsapp: "WhatsApp", email: "Email" },
      mapa: "Open in maps",
    },
    principios: {
      titulo: "How **we work.**",
      itens: [
        "The AI prepares and checks. **The person decides.**",
        "It starts by reading: at first the agent only looks things up in your systems. **Writing comes later, once it has proven it gets things right.**",
        "The access stays **with your company.**",
        "Numbers on this site are **only what was measured.**",
      ],
    },
    perguntas: {
      titulo: "What people **ask most.**",
      extras: [
        {
          p: "How does the free assessment work?",
          r: "You fill in a questionnaire about your company's routine. Within 24 hours, we send a preliminary analysis by email and WhatsApp. Then, in a 30-minute conversation, we show where to start. You leave with a clear path, even if you decide not to go on with us.",
        },
        {
          p: "Do I need a technical team?",
          r: "No. We take care of the setup, the integration and the follow-up, and we teach your team to use it day to day. If you already have a technical team, it takes part from the start.",
        },
        {
          p: "Does it work for my industry?",
          r: "Today we serve real estate agencies, solar energy, optical shops and service companies. If AI doesn't make sense for your case right now, we'll say so.",
        },
        {
          p: "And after delivery, is there support?",
          r: "Yes. Every solution ships with monitoring, documentation and a trained team. With monthly support, we keep adjusting and improving alongside you.",
        },
      ],
    },
    fecho: {
      titulo: "The door is **WhatsApp.**",
      texto: "Message us and tell us what is taking your team's time.",
      chamar: "Chat on WhatsApp",
      msg: "Hi! I found SPXia's website and I'd like to talk.",
    },
  },
}

export default en
