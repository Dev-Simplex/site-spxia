"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"

import { useI18n } from "@/lib/i18n/context"
import {
  CENA_VAZIA,
  cenaCompleta,
  chamarEmpresa,
  lerCena,
  type Cena,
  type EmpresaNaFrase,
  type FalaDaCena,
} from "@/lib/site/cena"
import { preencher, useConteudo } from "@/lib/site/conteudo"
import { movimentoReduzido } from "@/lib/site/dia"

/** Uma fala da conversa ao vivo, depois da cena. */
export type FalaViva = FalaDaCena

export type Aviso = "semIa" | "limite" | "ia"

interface CenaViva {
  /** A cena em tela: o exemplo, ou a que a IA escreveu para o visitante. */
  cena: Cena
  /** A última cena inteira: a do visitante quando terminou de chegar, senão o exemplo. */
  pronta: Cena
  /** O que o visitante disse que vende. Vazio enquanto a tela mostra o exemplo. */
  negocio: string
  /** A empresa do visitante pronta para entrar nas frases da página, depois que a cena dele chegou. */
  empresa: EmpresaNaFrase | null
  aoVivo: boolean
  /** A cena ainda está chegando da IA. */
  gerando: boolean
  /** Muda a cada cena nova: quem lê a conversa recomeça do alto. */
  chave: number
  conversa: FalaViva[]
  respondendo: boolean
  /** A demonstração chegou ao fim: o próximo passo é o WhatsApp. */
  fim: boolean
  avisoDaCena: Aviso | null
  avisoDaConversa: Aviso | null
  /** A IA não reconheceu um negócio no texto: a frase diz o que escrever. */
  recusa: string | null
  /** Mensagem pronta para o WhatsApp, com o ramo do visitante quando ele já testou. */
  msg: string
  mostrar: (negocio: string) => void
  enviar: (texto: string) => void
}

/** Mensagens do visitante numa demonstração, depois da cena. */
const TURNOS = 8

const Contexto = createContext<CenaViva | null>(null)

type Chegada = { texto: string } | { erro: Aviso | "fim" }

/** De quanto em quanto tempo o texto que chega da IA vira tela. */
const RITMO = 70

/**
 * Junta as chegadas do texto: a IA manda dezenas de pedaços por segundo, e a página se
 * redesenha no máximo uma vez a cada RITMO. `parar` descarta o que ficou esperando.
 */
function aosPoucos(aplicar: (texto: string) => void) {
  let ultimo = 0
  let espera = 0
  let pendente: string | null = null
  const soltar = () => {
    espera = 0
    ultimo = performance.now()
    if (pendente !== null) aplicar(pendente)
    pendente = null
  }
  return {
    chegar(texto: string) {
      pendente = texto
      const falta = RITMO - (performance.now() - ultimo)
      if (falta <= 0) soltar()
      else if (!espera) espera = window.setTimeout(soltar, falta)
    },
    parar() {
      window.clearTimeout(espera)
      espera = 0
      pendente = null
    },
  }
}

/** Quantas letras da resposta entram na tela a cada RITMO: perto de cem por segundo, o ritmo de escrita da cena. */
const LETRAS = 7
/** O mínimo que os três pontinhos ficam na tela antes da primeira letra da resposta. */
const ESPERA = 500

/**
 * Escreve a resposta da conversa no ritmo da cena: por mais depressa que a IA mande o texto,
 * ele entra na tela aos poucos, depois de um instante de pontinhos. `terminar` recebe o texto
 * final e devolve o controle quando a última letra dele está na tela.
 */
function letraALetra(aplicar: (texto: string) => void) {
  const deUmaVez = movimentoReduzido()
  const inicio = performance.now()
  let alvo = ""
  let letras = 0
  let relogio = 0
  let aoFim: (() => void) | null = null

  const parar = () => {
    window.clearInterval(relogio)
    relogio = 0
  }
  const passo = () => {
    if (!deUmaVez && performance.now() - inicio < ESPERA) return
    const antes = letras
    letras = deUmaVez ? alvo.length : Math.min(alvo.length, letras + LETRAS)
    if (letras !== antes) aplicar(alvo.slice(0, letras))
    if (letras >= alvo.length && aoFim) {
      parar()
      aoFim()
    }
  }
  const andar = () => {
    if (!relogio) relogio = window.setInterval(passo, RITMO)
  }
  return {
    chegar(texto: string) {
      alvo = texto
      andar()
    },
    terminar(texto: string) {
      alvo = texto
      return new Promise<void>((pronto) => {
        aoFim = pronto
        andar()
      })
    },
    parar,
  }
}

async function pedir(corpo: object, aoChegar: (texto: string) => void, sinal: AbortSignal): Promise<Chegada> {
  let resposta: Response
  try {
    resposta = await fetch("/api/atender", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(corpo),
      signal: sinal,
    })
  } catch {
    return { erro: "ia" }
  }

  if (!resposta.ok || !resposta.body) {
    const { erro } = (await resposta.json().catch(() => ({}))) as { erro?: string }
    if (erro === "fim") return { erro: "fim" }
    return { erro: erro === "sem-ia" ? "semIa" : erro === "limite" ? "limite" : "ia" }
  }

  const leitor = resposta.body.getReader()
  const decodificar = new TextDecoder()
  let texto = ""
  try {
    for (;;) {
      const { done, value } = await leitor.read()
      if (done) break
      texto += decodificar.decode(value, { stream: true })
      aoChegar(texto)
    }
  } catch {
    // A conexão caiu no meio: vale o que chegou.
  }
  return { texto }
}

/** Guarda a conversa de demonstração da página e fala com a IA (rota /api/atender). */
export function CenaVivaProvider({ children }: { children: ReactNode }) {
  const { comum } = useConteudo()
  const t = comum.demo
  const { locale } = useI18n()

  const [viva, setViva] = useState<{ negocio: string; cena: Cena; gerando: boolean } | null>(null)
  const [chave, setChave] = useState(0)
  const [conversa, setConversa] = useState<FalaViva[]>([])
  const [respondendo, setRespondendo] = useState(false)
  const [fim, setFim] = useState(false)
  const [avisoDaCena, setAvisoDaCena] = useState<Aviso | null>(null)
  const [avisoDaConversa, setAvisoDaConversa] = useState<Aviso | null>(null)
  const [recusa, setRecusa] = useState<string | null>(null)

  const pedido = useRef<AbortController | null>(null)
  const conversaAgora = useRef(conversa)
  useEffect(() => {
    conversaAgora.current = conversa
  }, [conversa])
  useEffect(() => () => pedido.current?.abort(), [])

  const exemplo = useMemo<Cena>(
    () => ({
      nome: t.exemplo.nome,
      empresa: "",
      falas: t.exemplo.falas,
      feito: t.exemplo.feito,
      resumo: t.exemplo.resumo,
      perguntas: t.exemplo.perguntas,
      recusa: null,
    }),
    [t],
  )

  const novoPedido = () => {
    pedido.current?.abort()
    const controle = new AbortController()
    pedido.current = controle
    return controle.signal
  }

  const mostrar = useCallback(
    async (escrito: string) => {
      const negocio = escrito.trim().slice(0, 120)
      if (negocio.length < 2) return
      const sinal = novoPedido()

      setAvisoDaCena(null)
      setAvisoDaConversa(null)
      setRecusa(null)
      setConversa([])
      setRespondendo(false)
      setFim(false)
      setViva({ negocio, cena: CENA_VAZIA, gerando: true })
      setChave((antes) => antes + 1)

      const tela = aosPoucos((texto) => {
        if (!sinal.aborted) setViva({ negocio, cena: lerCena(texto), gerando: true })
      })
      const chegada = await pedir({ modo: "cena", negocio, idioma: locale }, tela.chegar, sinal)
      tela.parar()
      if (sinal.aborted) return

      const cena = "texto" in chegada ? lerCena(chegada.texto) : null
      if (cena && !cena.recusa && cenaCompleta(cena)) {
        setViva({ negocio, cena, gerando: false })
        return
      }

      // Não deu: a tela volta para o exemplo e a página diz o porquê.
      setViva(null)
      setChave((antes) => antes + 1)
      if (cena?.recusa) setRecusa(cena.recusa)
      else setAvisoDaCena("erro" in chegada && chegada.erro !== "fim" ? chegada.erro : "ia")
    },
    [locale],
  )

  const enviar = useCallback(
    async (escrito: string) => {
      const texto = escrito.trim().slice(0, 400)
      if (!texto || respondendo || fim || viva?.gerando) return
      const sinal = novoPedido()

      const cena = viva?.cena ?? exemplo
      const antes: FalaViva[] = [...conversaAgora.current, { de: "cliente", texto }]
      setConversa(antes)
      setRespondendo(true)
      setAvisoDaConversa(null)

      const tela = letraALetra((parcial) => {
        if (!sinal.aborted) setConversa([...antes, { de: "ia", texto: parcial }])
      })
      const chegada = await pedir(
        {
          modo: "conversa",
          negocio: viva?.negocio ?? t.exemplo.negocio,
          idioma: locale,
          falas: [...cena.falas, ...antes].map((fala) => ({ de: fala.de, texto: fala.texto })),
          // O que a ficha da cena mostra como anotado: a IA responde sobre o combinado com as mesmas palavras.
          combinado: cena.feito ? `${cena.feito.o} | ${cena.feito.quando}` : "",
        },
        tela.chegar,
        sinal,
      )
      const resposta = "texto" in chegada ? chegada.texto.trim() : ""
      if (sinal.aborted || !resposta) tela.parar()
      if (sinal.aborted) return

      if ("erro" in chegada) {
        setRespondendo(false)
        if (chegada.erro === "fim") setFim(true)
        else setAvisoDaConversa(chegada.erro)
        return
      }
      if (!resposta) {
        setRespondendo(false)
        setAvisoDaConversa("ia")
        return
      }
      // O campo só volta para o visitante depois da última letra da resposta.
      await tela.terminar(resposta)
      if (sinal.aborted) return
      setRespondendo(false)
      setConversa([...antes, { de: "ia", texto: resposta }])
      if (antes.filter((fala) => fala.de === "cliente").length >= TURNOS) setFim(true)
    },
    [exemplo, fim, locale, respondendo, t, viva],
  )

  const valor = useMemo<CenaViva>(() => {
    const chegou = viva && !viva.gerando ? viva : null
    const empresa = chegou ? chamarEmpresa(chegou.cena.empresa, locale === "en" ? "en" : "pt") : null
    return {
      cena: viva?.cena ?? exemplo,
      pronta: chegou?.cena ?? exemplo,
      negocio: viva?.negocio ?? "",
      empresa,
      aoVivo: viva !== null,
      gerando: viva?.gerando ?? false,
      chave,
      conversa,
      respondendo,
      fim,
      avisoDaCena,
      avisoDaConversa,
      recusa,
      msg: !chegou
        ? comum.msgPadrao
        : empresa
          ? preencher(t.msgComEmpresa, { daMinha: empresa.minha })
          : preencher(t.msgComNegocio, { negocio: chegou.negocio }),
      mostrar,
      enviar,
    }
  }, [avisoDaCena, avisoDaConversa, chave, comum, conversa, enviar, exemplo, fim, locale, mostrar, recusa, respondendo, t, viva])

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useCenaViva() {
  const valor = useContext(Contexto)
  if (!valor) throw new Error("useCenaViva precisa de CenaVivaProvider")
  return valor
}
