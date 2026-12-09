import Anthropic from "@anthropic-ai/sdk"

import { SEM_RESPOSTA, sistemaDaCena, sistemaDaConversa, type Idioma } from "@/lib/site/atendente"

/**
 * A atendente de demonstração do site. Recebe o que a empresa do visitante vende e devolve,
 * em texto corrido, a cena das 23:04 ("cena") ou a resposta a uma mensagem de cliente
 * ("conversa"). A chave fica só no servidor (ANTHROPIC_API_KEY); sem ela a rota responde 503
 * e a página mostra a conversa de exemplo.
 *
 * Nada do que o visitante escreve é gravado: o registro traz só o modo e a contagem de tokens.
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * O modelo da demonstração; ATENDER_MODEL troca sem mexer no código. Medido em 08/12/2026 com as
 * mesmas instruções: o Sonnet 5.5 segue as regras, escreve curto e começa a responder em menos de
 * 1 s, a um quarto do custo do Opus 5.5 em modo rápido; o Haiku 5.5 é muito mais barato, mas
 * repete frases e se alonga.
 */
const MODELO = process.env.ATENDER_MODEL || "claude-sonnet-5-5"
// O modo rápido e a troca automática de modelo só existem, e só foram testados, neste modelo.
const COM_MODO_RAPIDO = MODELO === "claude-opus-5-5"
/** Teto de atendimentos por dia, somando todos os visitantes: é o freio do gasto. */
const TETO_DO_DIA = Number(process.env.ATENDER_TETO_DIA) || 400

const LIMITE = {
  negocio: 120,
  combinado: 120,
  falaDoCliente: 400,
  falaDaIa: 900,
  falas: 26,
  /** Mensagens de cliente numa conversa, contando as duas da cena. */
  turnos: 10,
  porJanela: 14,
  janelaMs: 5 * 60_000,
  porDia: 60,
}

type Modo = "cena" | "conversa"

interface Fala {
  de: "cliente" | "ia"
  texto: string
}

interface Pedido {
  modo: Modo
  negocio: string
  idioma: Idioma
  falas: Fala[]
  /** O que a cena deixou anotado, como a página mostra: "pedido | quando". */
  combinado: string
}

interface Conta {
  recentes: number[]
  noDia: number
}

// Contagem em memória: basta para um processo só, que é como o site roda.
const contas = new Map<string, Conta>()
let total = { dia: "", atendimentos: 0 }

function podeAtender(ip: string) {
  const agora = Date.now()
  const dia = new Date(agora).toISOString().slice(0, 10)
  if (total.dia !== dia) {
    total = { dia, atendimentos: 0 }
    contas.clear()
  }
  if (total.atendimentos >= TETO_DO_DIA) return false

  const conta = contas.get(ip) ?? { recentes: [], noDia: 0 }
  conta.recentes = conta.recentes.filter((momento) => agora - momento < LIMITE.janelaMs)
  contas.set(ip, conta)
  if (conta.recentes.length >= LIMITE.porJanela || conta.noDia >= LIMITE.porDia) return false

  conta.recentes.push(agora)
  conta.noDia += 1
  total.atendimentos += 1
  return true
}

/** Tira o que quebraria as marcas do prompt e corta no tamanho. */
function limpar(valor: unknown, teto: number) {
  if (typeof valor !== "string") return ""
  return valor
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, teto)
}

function lerPedido(corpo: unknown): Pedido | "fim" | null {
  if (typeof corpo !== "object" || corpo === null) return null
  const { modo, negocio, idioma, falas, combinado } = corpo as Record<string, unknown>
  if (modo !== "cena" && modo !== "conversa") return null

  const pedido: Pedido = {
    modo,
    negocio: limpar(negocio, LIMITE.negocio),
    idioma: idioma === "en" ? "en" : "pt",
    falas: [],
    combinado: limpar(combinado, LIMITE.combinado),
  }
  if (pedido.negocio.length < 2) return null
  if (modo === "cena") return pedido

  if (!Array.isArray(falas) || falas.length === 0 || falas.length > LIMITE.falas) return null
  for (const fala of falas) {
    if (typeof fala !== "object" || fala === null) return null
    const { de, texto } = fala as Record<string, unknown>
    if (de !== "cliente" && de !== "ia") return null
    const limpo = limpar(texto, de === "ia" ? LIMITE.falaDaIa : LIMITE.falaDoCliente)
    if (!limpo) return null
    pedido.falas.push({ de, texto: limpo })
  }
  if (pedido.falas[0].de !== "cliente" || pedido.falas[pedido.falas.length - 1].de !== "cliente") return null
  if (pedido.falas.filter((fala) => fala.de === "cliente").length > LIMITE.turnos) return "fim"
  return pedido
}

/** A API pede turnos alternados: falas seguidas do mesmo lado viram uma só. */
function emTurnos(falas: Fala[]) {
  const turnos: { role: "user" | "assistant"; content: string }[] = []
  for (const fala of falas) {
    const role = fala.de === "cliente" ? "user" : "assistant"
    const ultimo = turnos[turnos.length - 1]
    if (ultimo?.role === role) ultimo.content = `${ultimo.content}\n${fala.texto}`
    else turnos.push({ role, content: fala.texto })
  }
  return turnos
}

function mesmaOrigem(pedido: Request) {
  const origem = pedido.headers.get("origin")
  if (!origem) return pedido.headers.get("sec-fetch-site") !== "cross-site"
  try {
    return new URL(origem).host === (pedido.headers.get("x-forwarded-host") ?? pedido.headers.get("host"))
  } catch {
    return false
  }
}

const recusar = (erro: string, status: number) =>
  Response.json({ erro }, { status, headers: { "cache-control": "no-store" } })

function falha(erro: unknown) {
  if (erro instanceof Anthropic.APIError) console.error("atender:", erro.status, erro.name)
  else console.error("atender: falha sem resposta da IA")
  if (erro instanceof Anthropic.RateLimitError) return recusar("limite", 429)
  if (erro instanceof Anthropic.AuthenticationError || erro instanceof Anthropic.PermissionDeniedError) {
    return recusar("sem-ia", 503)
  }
  return recusar("ia", 502)
}

export async function POST(request: Request) {
  if (!mesmaOrigem(request)) return recusar("origem", 403)
  if (!process.env.ANTHROPIC_API_KEY) return recusar("sem-ia", 503)

  const pedido = lerPedido(await request.json().catch(() => null))
  if (pedido === "fim") return recusar("fim", 429)
  if (!pedido) return recusar("pedido", 400)

  // Atrás da Cloudflare o endereço do visitante vem em cf-connecting-ip, que ele não consegue forjar;
  // o primeiro valor do x-forwarded-for é o que o visitante quiser mandar.
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  if (!podeAtender(ip)) return recusar("limite", 429)

  const { modo, negocio, idioma } = pedido
  const cliente = new Anthropic()
  const corpo = {
    model: MODELO,
    // O teto conta o raciocínio do modelo junto com o texto: apertado demais, a fala sai cortada no meio.
    max_tokens: modo === "cena" ? 3000 : 2000,
    system: modo === "cena" ? sistemaDaCena(idioma) : sistemaDaConversa(idioma, negocio, pedido.combinado),
    output_config: { effort: "low" as const },
    messages:
      modo === "cena"
        ? [{ role: "user" as const, content: `<negocio>${negocio}</negocio>` }]
        : emTurnos(pedido.falas),
  }

  // A resposta só começa depois do primeiro evento da IA: assim erro vira status HTTP, não texto pela metade.
  const comecar = async (rapido: boolean) => {
    const fluxo = COM_MODO_RAPIDO
      ? cliente.beta.messages.stream(
          {
            ...corpo,
            ...(rapido ? { speed: "fast" as const } : {}),
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
          },
          { signal: request.signal },
        )
      : cliente.beta.messages.stream(corpo, { signal: request.signal })
    const eventos = fluxo[Symbol.asyncIterator]()
    return { fluxo, eventos, primeiro: await eventos.next() }
  }

  let aberto: Awaited<ReturnType<typeof comecar>>
  try {
    aberto = await comecar(true)
  } catch (erro) {
    // O modo rápido tem cota própria: estourou, tenta uma vez no ritmo normal.
    if (!(erro instanceof Anthropic.RateLimitError) || !COM_MODO_RAPIDO) return falha(erro)
    try {
      aberto = await comecar(false)
    } catch (outro) {
      return falha(outro)
    }
  }

  const { fluxo, eventos, primeiro } = aberto
  const codificar = new TextEncoder()

  const texto = new ReadableStream<Uint8Array>({
    async start(saida) {
      let escreveu = false
      const passar = (evento: (typeof primeiro)["value"]) => {
        if (evento?.type === "content_block_delta" && evento.delta.type === "text_delta") {
          escreveu = true
          saida.enqueue(codificar.encode(evento.delta.text))
        }
      }

      try {
        if (!primeiro.done) passar(primeiro.value)
        for (;;) {
          const proximo = await eventos.next()
          if (proximo.done) break
          passar(proximo.value)
        }
        const final = await fluxo.finalMessage()
        console.info("atender:", modo, final.stop_reason, final.usage.input_tokens, final.usage.output_tokens)
      } catch {
        // Conexão caiu no meio: a página trata o texto incompleto.
      }
      if (!escreveu) saida.enqueue(codificar.encode(SEM_RESPOSTA[idioma][modo]))
      saida.close()
    },
    cancel() {
      fluxo.abort()
    },
  })

  return new Response(texto, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      // Pede ao proxy que não segure o texto: ele precisa chegar letra a letra.
      "x-accel-buffering": "no",
    },
  })
}
