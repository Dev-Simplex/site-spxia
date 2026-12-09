/**
 * O dia da página inicial. A rolagem é o tempo: a página abre às 23:04, atravessa a noite,
 * amanhece às 08:00, fecha às 18h e termina de novo às 23:04. Cada dobra diz a que horas
 * começa (data-hora no elemento). Quem desenha com a rolagem (o relógio do cabeçalho, o céu,
 * a espera) se inscreve aqui e recebe, uma vez por quadro, a hora e a posição.
 *
 * Cada quadro tem quatro tempos, na ordem: medir (só quando a página muda de tamanho), ler,
 * passo e depois. As leituras de posição ficam em medir e ler, as escritas em passo e depois:
 * assim nenhum assinante obriga o navegador a refazer o layout no meio do quadro.
 */

/** 23:04, em minutos desde a meia-noite: o instante zero da página. */
const INICIO = 23 * 60 + 4
const DIA = 24 * 60

interface Ancora {
  /** Posição da rolagem em que esta hora vale. */
  rolagem: number
  /** Minutos desde as 23:04. */
  minutos: number
}

export interface Assinante {
  /** Lê tamanhos e posições que só mudam quando a página muda de tamanho. */
  medir?: () => void
  /** Lê o que muda a cada quadro. Roda antes de qualquer escrita. */
  ler?: () => void
  /** Escreve na tela. Minutos desde as 23:04, rolagem e altura da janela. */
  passo?: (minutos: number, rolagem: number, altura: number) => void
  /** Escreve depois de todos os passos: para quem depende do que outro assinante escreveu. */
  depois?: (minutos: number, rolagem: number, altura: number) => void
}

const assinantes = new Set<Assinante>()
let ancoras: Ancora[] = []
let quadro = 0
let velho = true
let vigia: ResizeObserver | null = null

/** "05:30" → minutos desde as 23:04. Depois que o dia andou, 23:04 é a do dia seguinte. */
function desdeOInicio(hora: string, jaAndou: boolean) {
  const [horas, minutos] = hora.split(":").map(Number)
  const desde = (horas * 60 + minutos - INICIO + DIA) % DIA
  return desde === 0 && jaAndou ? DIA : desde
}

/**
 * O trecho de rolagem em que uma dobra segura o palco na tela. O palco é o [data-palco] da dobra
 * que estiver com position: sticky (pode haver um por tamanho de tela): preso pelo alto (top) ou
 * pelo pé (bottom, para o palco que pode ficar mais alto que a tela: o pé dele é que nunca sai
 * de vista). O trecho vai de onde ele gruda até onde acaba o bloco que o contém. A posição dele
 * sem grudar se lê no vizinho: o palco preso pelo alto vem logo depois do irmão anterior, o
 * preso pelo pé é o último do bloco. Sem palco preso (repouso, ou tela baixa demais), o trecho
 * é o da dobra passando pela tela.
 */
export function cursoPreso(dobra: HTMLElement) {
  const janela = window.innerHeight
  const rolagem = window.scrollY
  const palco = [...dobra.querySelectorAll<HTMLElement>("[data-palco]")].find((no) => getComputedStyle(no).position === "sticky")
  const pai = palco?.parentElement
  if (!palco || !pai) {
    const caixa = dobra.getBoundingClientRect()
    const topo = caixa.top + rolagem
    return { inicio: topo, fim: Math.max(topo, topo + caixa.height - janela), preso: false }
  }

  const estilo = getComputedStyle(palco)
  const doPai = getComputedStyle(pai)
  const caixaPai = pai.getBoundingClientRect()
  const paiTopo = caixaPai.top + rolagem + parseFloat(doPai.borderTopWidth) + parseFloat(doPai.paddingTop)
  const paiFim = caixaPai.bottom + rolagem - parseFloat(doPai.borderBottomWidth) - parseFloat(doPai.paddingBottom)
  const alto = palco.offsetHeight

  if (estilo.top !== "auto") {
    const folga = parseFloat(estilo.top) || 0
    const anterior = palco.previousElementSibling
    const natural = anterior ? anterior.getBoundingClientRect().bottom + rolagem : paiTopo
    return { inicio: natural - folga, fim: paiFim - alto - folga, preso: true }
  }
  const folga = parseFloat(estilo.bottom) || 0
  return { inicio: paiTopo + alto - janela + folga, fim: paiFim - janela + folga, preso: true }
}

/**
 * Lê as âncoras de hora da página. Cada [data-hora] vale quando o alto do elemento cruza a
 * linha pedida em data-hora-linha (0 = alto da tela, 1 = pé da tela; padrão 0.5). Com
 * data-hora-fim a dobra é presa: a hora corre da inicial à final enquanto o palco está preso,
 * e data-hora-chega (de 0 a 1) diz em que ponto desse trecho a hora final já vale.
 */
function lerAncoras(): Ancora[] {
  const altura = window.innerHeight
  const fim = Math.max(1, document.documentElement.scrollHeight - altura)
  const lidas: Ancora[] = []

  document.querySelectorAll<HTMLElement>("[data-hora]").forEach((dobra) => {
    const hora = desdeOInicio(dobra.dataset.hora ?? "23:04", lidas.some((ancora) => ancora.minutos > 0))
    if (dobra.dataset.horaFim) {
      const preso = cursoPreso(dobra)
      const chega = Number(dobra.dataset.horaChega ?? 1)
      const horaFim = desdeOInicio(dobra.dataset.horaFim, true)
      lidas.push({ rolagem: preso.inicio, minutos: hora })
      lidas.push({ rolagem: preso.inicio + (preso.fim - preso.inicio) * chega, minutos: horaFim })
      // Do ponto de chegada até o palco soltar, a hora fica parada na final.
      lidas.push({ rolagem: preso.fim, minutos: horaFim })
      return
    }
    const topo = dobra.getBoundingClientRect().top + window.scrollY
    const linha = Number(dobra.dataset.horaLinha ?? 0.5)
    lidas.push({ rolagem: topo - linha * altura, minutos: hora })
  })
  lidas.push({ rolagem: fim, minutos: DIA })

  // A hora nunca anda para trás: cada âncora fica entre a anterior e o fim da página.
  let antes = 0
  for (const ancora of lidas) {
    ancora.rolagem = Math.min(fim, Math.max(antes, ancora.rolagem))
    antes = ancora.rolagem
  }
  return lidas
}

/** Minutos desde as 23:04 na posição de rolagem dada. */
function minutosNa(rolagem: number) {
  let antes = ancoras[0]
  if (!antes || rolagem <= antes.rolagem) return antes && ancoras.length > 1 ? antes.minutos : 0
  for (const ancora of ancoras) {
    if (rolagem < ancora.rolagem) {
      const andou = (rolagem - antes.rolagem) / (ancora.rolagem - antes.rolagem)
      return antes.minutos + (ancora.minutos - antes.minutos) * andou
    }
    antes = ancora
  }
  return antes.minutos
}

function rodar() {
  quadro = 0
  if (velho) {
    velho = false
    ancoras = lerAncoras()
    assinantes.forEach((assinante) => assinante.medir?.())
  }
  assinantes.forEach((assinante) => assinante.ler?.())

  const rolagem = window.scrollY
  const altura = window.innerHeight
  const minutos = minutosNa(rolagem)
  assinantes.forEach((assinante) => assinante.passo?.(minutos, rolagem, altura))
  assinantes.forEach((assinante) => assinante.depois?.(minutos, rolagem, altura))
}

/** Pede um quadro sem que a rolagem tenha mudado: para quem mudou de estado por outro motivo. */
export function pedirQuadro() {
  if (!quadro) quadro = requestAnimationFrame(rodar)
}

function remedir() {
  velho = true
  pedirQuadro()
}

/** Inscreve um assinante no dia da página. Devolve a função que o retira. */
export function acompanharDia(assinante: Assinante) {
  if (assinantes.size === 0) {
    window.addEventListener("scroll", pedirQuadro, { passive: true })
    window.addEventListener("resize", remedir)
    vigia = new ResizeObserver(remedir)
    vigia.observe(document.body)
    void document.fonts?.ready.then(remedir)
  }
  assinantes.add(assinante)
  remedir()

  return () => {
    assinantes.delete(assinante)
    if (assinantes.size > 0) return
    window.removeEventListener("scroll", pedirQuadro)
    window.removeEventListener("resize", remedir)
    vigia?.disconnect()
    vigia = null
    cancelAnimationFrame(quadro)
    quadro = 0
  }
}

/** Minutos desde as 23:04 → "08:00" (ou "8:00 am" em inglês). */
export function escreverHora(minutos: number, idioma: "pt" | "en" = "pt") {
  const noDia = (INICIO + Math.floor(minutos + 0.0001)) % DIA
  const horas = Math.floor(noDia / 60)
  const resto = String(noDia % 60).padStart(2, "0")
  if (idioma === "en") return `${horas % 12 || 12}:${resto} ${horas < 12 ? "am" : "pm"}`
  return `${String(horas).padStart(2, "0")}:${resto}`
}

/** O visitante pediu menos movimento: a página fica em repouso, com tudo à vista. */
export function movimentoReduzido() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}
