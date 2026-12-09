/**
 * Toda medição que o site afirma mora aqui: o número e o jeito de escrevê-lo, nas duas línguas.
 * Regra: só número medido, anônimo e em ordem de grandeza; nunca ligado a nome de cliente.
 * A origem e os valores mês a mês ficam na memória interna da empresa (levantamento de
 * 27/11/2026 numa operação imobiliária em produção).
 * Mudou a medição? Mude aqui: a régua, o comprovante e os textos acompanham.
 *
 * Período comum das séries mensais: agosto a novembro de 2026 (novembro até o dia 27).
 */
export const PROVA = {
  /** Mediana do tempo até a 1ª resposta da IA, mês a mês. */
  iaSegundos: { de: 31, ate: 63 },
  /**
   * O mesmo tempo nas conversas em que quem respondeu primeiro foi uma pessoa da equipe,
   * mês a mês: de 5 min 17 s a 7 min 33 s. Sem filtro de horário.
   */
  equipeSegundos: { de: 317, ate: 453 },
  /** A régua vai de zero a oito minutos. */
  reguaSegundos: 480,
  /** Amostra da avaliação automática de conversas, feita a partir de julho de 2026. */
  conversasAvaliadas: 484,
  /** Conversas dessa amostra em que a IA deu informação errada. */
  conversasComErro: 8,
  /**
   * Em cada dez conversas novas, em quantas a 1ª resposta foi da IA: entre 89% e 94% no mês.
   * É o desenho das dez estrelas; a frase escrita é `iaPrimeiro`.
   */
  iaPrimeiroEmDez: 9,
  /**
   * Em cada cem passagens para a equipe, quantas a avaliação automática aprovou: 99,2% na amostra.
   * É o desenho dos cem pontos; a frase escrita é `passagensAprovadas`.
   */
  passagensAprovadasEmCem: 99,
} as const

/** Como cada medição aparece escrita. Fica ao lado do número para os dois mudarem juntos. */
interface MedidasEscritas {
  periodo: string
  /** Faixa da 1ª resposta da IA. */
  ia: string
  iaEntre: string
  /** Faixa da 1ª resposta quando quem responde primeiro é uma pessoa. */
  pessoa: string
  pessoaEntre: string
  pessoaTeto: string
  regua: string
  /** Pessoas que escreveram no mês: acima de 2 mil nos quatro meses. */
  pessoasPorMes: string
  /** Conversas novas em que a 1ª resposta foi da IA: entre 89% e 94% no mês. */
  iaPrimeiro: string
  /** Conversas passadas à equipe no mês: acima de mil nos quatro meses. */
  passagensPorMes: string
  /** Passagens avaliadas como adequadas na amostra da avaliação automática: 99,2%. */
  passagensAprovadas: string
  erros: string
  amostra: string
}

const { iaSegundos: ia, conversasAvaliadas: avaliadas, conversasComErro: comErro } = PROVA

export const PROVA_ESCRITA: { pt: MedidasEscritas; en: MedidasEscritas } = {
  pt: {
    periodo: "de agosto a novembro de 2026",
    ia: `de ${ia.de} a ${ia.ate} segundos`,
    iaEntre: `entre ${ia.de} e ${ia.ate} segundos`,
    pessoa: "de 5 a 7 minutos e meio",
    pessoaEntre: "entre 5 e 7 minutos e meio",
    pessoaTeto: "sete minutos e meio",
    regua: "zero a oito minutos",
    pessoasPorMes: "mais de 2 mil por mês",
    iaPrimeiro: "cerca de 9 em cada 10",
    passagensPorMes: "mais de mil por mês",
    passagensAprovadas: "99 em cada 100",
    erros: `${comErro} em ${avaliadas} avaliadas`,
    amostra: `${avaliadas} conversas`,
  },
  en: {
    periodo: "from August to November 2026",
    ia: `from ${ia.de} to ${ia.ate} seconds`,
    iaEntre: `between ${ia.de} and ${ia.ate} seconds`,
    pessoa: "from 5 to 7 and a half minutes",
    pessoaEntre: "between 5 and 7 and a half minutes",
    pessoaTeto: "seven and a half minutes",
    regua: "zero to eight minutes",
    pessoasPorMes: "more than 2 thousand a month",
    iaPrimeiro: "about 9 in every 10",
    passagensPorMes: "more than a thousand a month",
    passagensAprovadas: "99 in every 100",
    erros: `${comErro} in ${avaliadas} rated`,
    amostra: `${avaliadas} conversations`,
  },
}
