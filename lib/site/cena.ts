/**
 * A cena de demonstração chega da IA como texto em linhas rotuladas (NOME:, CLIENTE:, IA:, FEITO:,
 * RESUMO:, PERGUNTA:, RECUSA:). Este leitor aceita o texto pela metade, enquanto ele ainda está
 * chegando, e devolve o que já dá para mostrar. É usado no navegador e no servidor.
 */

export type Lado = "cliente" | "ia"

export interface FalaDaCena {
  de: Lado
  texto: string
}

export interface Cena {
  /** Tipo de negócio, como aparece no alto da conversa. */
  nome: string
  /** Como chamar a empresa do visitante no meio de uma frase ("sua ótica"). */
  empresa: string
  falas: FalaDaCena[]
  /** O que ficou combinado e para quando. */
  feito: { o: string; quando: string } | null
  /** O que a equipe encontra de manhã. */
  resumo: string[]
  /** Perguntas que o visitante pode testar em seguida. */
  perguntas: string[]
  /** A IA recusou o texto do visitante: a frase explica o que escrever. */
  recusa: string | null
}

const ROTULO = /^(NOME|EMPRESA|CLIENTE|IA|FEITO|RESUMO|PERGUNTA|RECUSA):\s*(.*)$/
// Último trecho ainda sem os dois pontos: é o começo de um rótulo, não fala.
const ROTULO_PELA_METADE = /^[A-Z]{1,8}$/

export const CENA_VAZIA: Cena = { nome: "", empresa: "", falas: [], feito: null, resumo: [], perguntas: [], recusa: null }

export function lerCena(texto: string): Cena {
  const cena: Cena = { nome: "", empresa: "", falas: [], feito: null, resumo: [], perguntas: [], recusa: null }
  const linhas = texto.replace(/\r/g, "").split("\n")
  // Para onde vai uma linha sem rótulo: continua o último trecho de fala.
  let aberta: FalaDaCena | null = null

  linhas.forEach((bruta, i) => {
    const linha = bruta.trim()
    if (!linha) return
    const partes = ROTULO.exec(linha)

    if (!partes) {
      const ultima = i === linhas.length - 1
      if (ultima && ROTULO_PELA_METADE.test(linha)) return
      if (aberta) aberta.texto = `${aberta.texto} ${linha}`.trim()
      return
    }

    const [, rotulo, valor] = partes
    aberta = null
    switch (rotulo) {
      case "NOME":
        cena.nome = valor
        break
      case "EMPRESA":
        cena.empresa = valor
        break
      case "CLIENTE":
      case "IA":
        aberta = { de: rotulo === "IA" ? "ia" : "cliente", texto: valor }
        cena.falas.push(aberta)
        break
      case "FEITO": {
        const [o = "", quando = ""] = valor.split("|").map((parte) => parte.trim())
        // O combinado aparece como título do próximo passo: começa com maiúscula.
        if (o) cena.feito = { o: o.charAt(0).toLocaleUpperCase("pt-BR") + o.slice(1), quando }
        break
      }
      case "RESUMO":
        if (valor) cena.resumo.push(valor)
        break
      case "PERGUNTA":
        if (valor) cena.perguntas.push(valor)
        break
      case "RECUSA":
        cena.recusa = valor
        break
    }
  })

  return cena
}

const EM: Record<string, string> = { sua: "na sua", seu: "no seu", suas: "nas suas", seus: "nos seus" }
const DE: Record<string, string> = { sua: "da sua", seu: "do seu", suas: "das suas", seus: "dos seus" }
const MINHA: Record<string, string> = { sua: "da minha", seu: "do meu", suas: "das minhas", seus: "dos meus" }

/** A empresa do visitante pronta para três lugares de frase: "na sua ótica", "da sua ótica", "da minha ótica". */
export interface EmpresaNaFrase {
  em: string
  de: string
  /** Na voz do visitante, para a mensagem que ele manda no WhatsApp. */
  minha: string
}

/**
 * Prepara o nome da empresa do visitante para entrar nas frases da página. Fora do formato
 * pedido à IA ("sua ótica", "seu escritório"), devolve null e a página fica com o texto de sempre.
 */
export function chamarEmpresa(empresa: string, idioma: "pt" | "en"): EmpresaNaFrase | null {
  const texto = empresa.trim().toLowerCase().replace(/[.!?]+$/, "")
  if (texto.length < 6 || texto.length > 44 || /[^\p{L}\p{N} '-]/u.test(texto)) return null
  if (idioma === "en") {
    return texto.startsWith("your ") ? { em: texto, de: texto, minha: `my ${texto.slice(5)}` } : null
  }
  const posse = /^(suas?|seus?) /.exec(texto)?.[1]
  if (!posse) return null
  const resto = texto.slice(posse.length)
  return { em: EM[posse] + resto, de: DE[posse] + resto, minha: MINHA[posse] + resto }
}

/** A cena tem o mínimo para ser mostrada como conversa completa. */
export function cenaCompleta(cena: Cena) {
  return cena.falas.length >= 2 && cena.falas.some((fala) => fala.de === "ia")
}
