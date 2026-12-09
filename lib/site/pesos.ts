import { movimentoReduzido } from "@/lib/site/dia"

/**
 * Letra que muda de peso com a rolagem (os títulos, o cronômetro da espera, o relógio do amanhecer)
 * custa ao navegador, em cada tamanho, uma versão nova da fonte por peso: de 3 a 8 ms cada uma num
 * computador, o quádruplo num celular mediano, no quadro em que o peso muda. Por isso o peso anda em
 * degraus (poucas versões) e, aqui, elas são montadas antes: uma por vez, fora da tela, com a página
 * parada e na ordem em que a página chega a cada letra.
 */

/** Uma letra a aquecer: o elemento que dá a fonte e o tamanho, os pesos por que ela passa e as letras. */
export interface Alvo {
  modelo: HTMLElement
  pesos: number[]
  letras: string
}

/** O peso de quem vai de leve (300) a negrito (700) conforme anda de 0 a 1, em tantos degraus. */
export const pesoEmDegraus = (andou: number, degraus: number) => 300 + (Math.round(degraus * andou) * 400) / degraus

/** Os pesos por que passa quem sobe em tantos degraus. O leve e o negrito a página já usa. */
export const pesosDoMeio = (degraus: number) => Array.from({ length: degraus - 1 }, (_, i) => 300 + ((i + 1) * 400) / degraus)

/** Os títulos sobem em quatro degraus (ganhar-peso, em marca.css). */
const DEGRAUS_DOS_TITULOS = 4

/** Tempo para a capa terminar de chegar: o aquecimento não divide a vez com a entrada. */
const ESPERA = 1000

/** Folga mínima no quadro, em ms, para montar mais uma versão sem atrasar o quadro seguinte. */
const FOLGA = 8

/** Com a página ocupada, de quanto em quanto tempo uma versão é montada mesmo sem folga. */
const PRAZO = 300

/** Depois do último movimento da rolagem, quanto esperar para voltar ao trabalho. */
const SOSSEGO = 200

/** Uma versão da fonte a montar. */
interface Fatia {
  /** Onde na página está a letra: o que vem antes é aquecido antes. */
  topo: number
  fazer: () => void
}

let sonda: HTMLElement | null = null
let fila: Fatia[] = []
let rodando = false
let rolou = 0

const marcar = () => {
  rolou = performance.now()
}

function pedir() {
  const comOcio = "requestIdleCallback" in window
  if (comOcio) requestIdleCallback(passo, { timeout: PRAZO })
  else setTimeout(passo, 60)
}

function passo(prazo?: IdleDeadline) {
  if (!fila.length) {
    rodando = false
    window.removeEventListener("scroll", marcar)
    sonda?.remove()
    sonda = null
    return
  }
  // Com a página em movimento o trabalho espera a rolagem sossegar, sem consultar a cada quadro.
  const parado = performance.now() - rolou
  if (parado < SOSSEGO) {
    setTimeout(pedir, SOSSEGO - parado)
    return
  }
  // Uma versão por chamada; outras na mesma folga só enquanto o navegador disser que há tempo.
  do fila.shift()?.fazer()
  while (fila.length && prazo && prazo.timeRemaining() >= FOLGA)
  pedir()
}

/** Uma linha fora da tela com a mesma letra do modelo: é nela que as versões da fonte são montadas. */
function linhaDeSonda(estilo: CSSStyleDeclaration, letras: string) {
  if (!sonda) {
    sonda = document.createElement("div")
    sonda.setAttribute("aria-hidden", "true")
    sonda.style.cssText =
      "position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;white-space:nowrap;contain:strict"
    document.body.append(sonda)
  }
  const linha = document.createElement("div")
  linha.style.cssText = `font-family:${estilo.fontFamily};font-size:${estilo.fontSize};letter-spacing:${estilo.letterSpacing};font-variant-numeric:${estilo.fontVariantNumeric}`
  linha.textContent = [...new Set(letras)].join("")
  sonda.append(linha)
  return linha
}

/**
 * Monta de antemão os pesos que os alvos vão usar ao rolar. Os alvos são lidos na hora de começar,
 * depois que a fonte carregou e a capa chegou. Devolve a função que desiste.
 */
export function aquecerPesos(alvos: () => Alvo[]) {
  if (movimentoReduzido()) return () => {}

  let desistiu = false
  let espera = 0
  const minhas = new Set<Fatia>()
  const linhas: HTMLElement[] = []

  void document.fonts.ready.then(() => {
    if (desistiu) return
    espera = window.setTimeout(() => {
      for (const { modelo, pesos, letras } of alvos()) {
        const caixa = modelo.getClientRects()[0]
        // Alvo que não está na tela deste tamanho (a cena em repouso) não muda de peso.
        if (!caixa) continue
        const topo = caixa.top + window.scrollY
        const linha = linhaDeSonda(getComputedStyle(modelo), letras)
        linhas.push(linha)
        for (const peso of pesos) {
          minhas.add({
            topo,
            fazer() {
              linha.style.fontWeight = String(peso)
              // Ler a largura obriga o navegador a montar a versão agora, e não no meio da rolagem.
              void linha.offsetWidth
            },
          })
        }
      }
      if (!minhas.size) return
      fila = [...fila, ...minhas].sort((a, b) => a.topo - b.topo)
      if (rodando) return
      rodando = true
      window.addEventListener("scroll", marcar, { passive: true })
      pedir()
    }, ESPERA)
  })

  return () => {
    desistiu = true
    window.clearTimeout(espera)
    fila = fila.filter((fatia) => !minhas.has(fatia))
    linhas.forEach((linha) => linha.remove())
  }
}

/** Os títulos da página que ganham peso com a rolagem: um alvo por tamanho, com as letras dos fechos em negrito. */
export function aquecerTitulos() {
  if (!CSS.supports("animation-timeline: view()")) return () => {}

  return aquecerPesos(() => {
    const tamanhos = new Map<string, Alvo>()
    document.querySelectorAll<HTMLElement>(".titulo:not(.titulo--capa)").forEach((titulo) => {
      const letras = [...titulo.querySelectorAll<HTMLElement>(".peso")].map((palavra) => palavra.dataset.palavra ?? "").join("")
      if (!letras || !titulo.getClientRects().length) return
      const corpo = getComputedStyle(titulo).fontSize
      const tamanho = tamanhos.get(corpo)
      if (tamanho) tamanho.letras += letras
      else tamanhos.set(corpo, { modelo: titulo, pesos: pesosDoMeio(DEGRAUS_DOS_TITULOS), letras })
    })
    return [...tamanhos.values()]
  })
}
