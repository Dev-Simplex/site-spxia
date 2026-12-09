"use client"

import { useEffect, useRef } from "react"

import { useI18n } from "@/lib/i18n/context"
import { acompanharDia, cursoPreso, escreverHora, movimentoReduzido, pedirQuadro } from "@/lib/site/dia"
import { aquecerPesos, pesoEmDegraus, pesosDoMeio } from "@/lib/site/pesos"

/** O símbolo da SPXia (kit do rebrand de outubro de 2026, 734 × 691). No amanhecer ele é o sol. */
const SIMBOLO =
  "M321.08.03h-58.8C160.58-1.34 67.54 56.76 24.58 148.45-35.7 277.11 20.3 430.01 149.66 489.96l71.42-75.59c77.83-85.6 30.22-160.27-30.22-243.15 97.98 99.27 170.31 83.79 254.55-2.73L610.45.03zm202.16 165.74c-131.85 135.69-111.71 202.17-5.49 323.29-105.3-94.71-176.72-109.28-262.79-25.5L22.18 690.31h465.35c117.71-9.1 215.45-93.98 240.38-208.75 31.16-143.41-60.47-284.8-204.67-315.79"

/**
 * Medidas do símbolo. O miolo é um ponto no meio do lóbulo de baixo e o raio do círculo que
 * cabe inteiro ali: é a partir dele que o símbolo cresce até a luz tomar a tela.
 */
const SOL = { largura: 734, altura: 691, centro: { x: 367, y: 345.5 }, miolo: { x: 612, y: 412, raio: 108 } }

/**
 * Em que ponto do amanhecer (de 0 a 1 do trecho preso) o relógio marca 08:00 e a luz termina de
 * tomar a tela. Dali ao fim, o dia já está claro e o título da manhã aparece.
 */
export const CHEGA = 0.78

/** A cor do alto do céu em cada camada: é a cor que o cabeçalho veste enquanto é noite. */
const ALTO = { noite: [4, 13, 51], madrugada: [6, 18, 66], aurora: [11, 42, 168] }

/** 08:00, em minutos desde as 23:04: o relógio grande do amanhecer para aqui. */
const OITO = 536

/** Em quantos pontos da faixa do cabeçalho se confere se a luz já passou. */
const AMOSTRAS = 9

interface Ponto {
  x: number
  y: number
  raio: number
  /** De 0 (longe) a 1 (perto): quanto a estrela acompanha o cursor e a deriva. */
  fundo: number
  brilho: number
  ritmo: number
  fase: number
  /** De 0 a 1: a estrela se apaga quando um texto passa por cima dela. */
  vista: number
}

interface Zona {
  x0: number
  y0: number
  x1: number
  y1: number
}

/** Um texto ou controle da noite: as linhas dele, medidas uma vez, em relação à própria caixa. */
interface Bloco {
  no: HTMLElement
  linhas: Zona[] | null
}

// Branco e o Azul Horizonte clareado. Verde não entra no céu: é a cor da ação.
const TINTAS = ["rgb(255 255 255)", "rgb(172 214 236)"]

const limitar = (valor: number) => Math.min(1, Math.max(0, valor))
const suave = (t: number) => t * t * (3 - 2 * t)
const saida = (t: number) => 1 - (1 - t) ** 3
const misturar = (a: number[], b: number[], quanto: number) => a.map((canal, i) => canal + (b[i] - canal) * quanto)

/** Sorteio com semente: o céu é o mesmo em toda visita. */
function sorteio(semente: number) {
  let estado = semente
  return () => {
    estado = (estado + 0x6d2b79f5) | 0
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Semeia as estrelas já separadas por cor: cada grupo é pintado com uma tinta só. */
function semear(quantas: number) {
  const dado = sorteio(2304)
  const grupos: Ponto[][] = TINTAS.map(() => [])
  for (let i = 0; i < quantas; i += 1) {
    const tipo = dado()
    const grande = tipo > 0.975
    const media = !grande && tipo > 0.84
    const ponto: Ponto = {
      x: dado(),
      // Mais estrelas no alto do céu do que perto do horizonte; nenhuma atrás do cabeçalho.
      y: 0.085 + 0.915 * dado() ** 1.35,
      raio: grande ? 7 + dado() * 4 : media ? 2.6 + dado() * 2.4 : 0.5 + dado() * 0.9,
      fundo: grande ? 1 : media ? 0.6 : 0.2 + dado() * 0.25,
      brilho: grande ? 0.95 : media ? 0.55 + dado() * 0.35 : 0.3 + dado() * 0.55,
      ritmo: 0.5 + dado() * 1.6,
      fase: dado() * Math.PI * 2,
      vista: 1,
    }
    grupos[dado() > 0.82 ? 1 : 0].push(ponto)
  }
  return grupos
}

/** A estrela de quatro pontas da marca, desenhada no ponto (x, y). */
function estrela(pincel: CanvasRenderingContext2D, x: number, y: number, raio: number) {
  const meio = raio * 0.2
  pincel.beginPath()
  pincel.moveTo(x, y - raio)
  pincel.quadraticCurveTo(x + meio, y - meio, x + raio, y)
  pincel.quadraticCurveTo(x + meio, y + meio, x, y + raio)
  pincel.quadraticCurveTo(x - meio, y + meio, x - raio, y)
  pincel.quadraticCurveTo(x - meio, y - meio, x, y - raio)
  pincel.fill()
}

/**
 * O céu da página inicial, preso ao alto enquanto a noite passa por baixo.
 *
 * Às 23:04 são estrelas de quatro pontas que cintilam, derivam devagar e acompanham o cursor;
 * nenhuma atravessa um texto. Quando a rolagem chega à madrugada o azul clareia, a lua se põe,
 * as estrelas se apagam e o símbolo da marca nasce como o sol: sobe do horizonte e cresce até
 * a luz tomar a tela, que amanhece no branco da marca. O que está escrito sobre o céu troca de
 * branco para Azul Profundo exatamente onde a luz já passou (o recorte #ceu-recorte).
 *
 * Tudo é função da rolagem: voltar a página desfaz o amanhecer. Com movimento reduzido não há
 * amanhecer animado: o céu é uma imagem parada e a dobra da aurora mostra o dia já claro.
 */
export function Ceu() {
  const vista = useRef<HTMLDivElement>(null)
  const { locale } = useI18n()

  useEffect(() => {
    const quadro = vista.current
    const tela = quadro?.querySelector("canvas")
    const pincel = tela?.getContext("2d")
    const noite = quadro?.closest<HTMLElement>(".noite")
    if (!quadro || !tela || !pincel || !noite) return

    const parado = movimentoReduzido()
    const madrugada = quadro.querySelector<HTMLElement>(".ceu__camada--madrugada")
    const clarao = quadro.querySelector<HTMLElement>(".ceu__camada--aurora")
    const lua = quadro.querySelector<SVGElement>(".ceu__lua")
    const sois = quadro.querySelectorAll<SVGPathElement>("[data-sol]")
    const claro = quadro.querySelector<HTMLElement>(".ceu__claro")
    const aurora = noite.querySelector<HTMLElement>(".aurora")
    const relogios = aurora?.querySelectorAll<HTMLElement>(".aurora__relogio")
    const dia = aurora?.querySelector<HTMLElement>(".aurora__cena--dia")
    const cabecalho = document.querySelector<HTMLElement>(".cabecalho")

    let largura = 0
    let altura = 0
    let grupos: Ponto[][] = []
    let alvo = { x: 0, y: 0 }
    const olhar = { x: 0, y: 0 }
    let pedido = 0
    let visivel = true
    /** Quanto das estrelas ainda se vê: 1 na noite fechada, 0 com o dia claro. */
    let claridade = 1
    let ultimoDesenho = 0
    let agitadoAte = 0
    let blocos: Bloco[] = []
    let blocosVelhos = true
    let zonas: Zona[] = []
    let auroraTopo = Number.POSITIVE_INFINITY
    let auroraCurso = 1
    /** O que já está escrito em cada lugar: só escreve de novo quando muda. */
    const escrito = new Map<string, string>()
    const mudou = (onde: string, valor: string) => {
      if (escrito.get(onde) === valor) return false
      escrito.set(onde, valor)
      return true
    }

    const medirTela = () => {
      const caixa = quadro.getBoundingClientRect()
      if (Math.abs(caixa.width - largura) < 1 && Math.abs(caixa.height - altura) < 1) return
      const nitidez = Math.min(window.devicePixelRatio || 1, 2)
      largura = caixa.width
      altura = caixa.height
      tela.width = Math.round(largura * nitidez)
      tela.height = Math.round(altura * nitidez)
      pincel.setTransform(nitidez, 0, 0, nitidez, 0, 0)
      grupos = semear(Math.min(230, Math.max(70, Math.round((largura * altura) / 10500))))
    }

    // Mede uma vez as linhas de cada texto da noite, em relação à caixa do próprio texto.
    const alcance = document.createRange()
    const medirBlocos = () => {
      blocosVelhos = false
      blocos = []
      noite.querySelectorAll<HTMLElement>("h1, h2, p, label").forEach((no) => {
        // A tela da conversa é opaca e o texto do dia nasce com a luz: nenhum dos dois apaga estrela.
        if (no.closest(".tela, .aurora__cena--dia")) return
        if (no.closest(".aurora__cena--noite") && !no.classList.contains("aurora__relogio")) return
        const caixa = no.getBoundingClientRect()
        if (caixa.width < 2 || caixa.height < 2) return
        // Texto que muda a cada quadro (o cronômetro, o relógio grande) guarda a caixa inteira.
        if (no.hasAttribute("data-ao-vivo") || no.hasAttribute("data-ceu-caixa")) {
          blocos.push({ no, linhas: null })
          return
        }
        alcance.selectNodeContents(no)
        const linhas: Zona[] = []
        for (const linha of alcance.getClientRects()) {
          if (linha.width < 2) continue
          linhas.push({
            x0: linha.left - caixa.left - 12,
            y0: linha.top - caixa.top - 8,
            x1: linha.right - caixa.left + 12,
            y1: linha.bottom - caixa.top + 8,
          })
        }
        blocos.push({ no, linhas })
      })
      noite.querySelectorAll<HTMLElement>("input, button, a.chamar, [data-ceu-caixa]").forEach((no) => {
        if (!no.closest(".tela")) blocos.push({ no, linhas: null })
      })
    }

    // Onde há texto ou controle na tela agora, em coordenadas do desenho: uma leitura por bloco.
    const lerZonas = () => {
      if (blocosVelhos) medirBlocos()
      zonas = []
      const base = quadro.getBoundingClientRect()
      for (const bloco of blocos) {
        const caixa = bloco.no.getBoundingClientRect()
        if (caixa.width < 2 || caixa.bottom < base.top - 24 || caixa.top > base.bottom + 24) continue
        const x = caixa.left - base.left
        const y = caixa.top - base.top
        if (!bloco.linhas) zonas.push({ x0: x - 8, y0: y - 8, x1: x + caixa.width + 8, y1: y + caixa.height + 8 })
        else for (const linha of bloco.linhas) zonas.push({ x0: x + linha.x0, y0: y + linha.y0, x1: x + linha.x1, y1: y + linha.y1 })
      }
    }

    const naZona = (x: number, y: number, raio: number) => {
      for (const zona of zonas) {
        if (x + raio > zona.x0 && x - raio < zona.x1 && y + raio > zona.y0 && y - raio < zona.y1) return true
      }
      return false
    }

    const desenhar = (tempo: number) => {
      const segundos = tempo / 1000
      const decorrido = Math.min(0.1, Math.max(0, (tempo - ultimoDesenho) / 1000))
      ultimoDesenho = tempo
      const acompanha = parado ? 1 : 1 - Math.exp(-decorrido * 3.2)
      const aparece = parado ? 1 : 1 - Math.exp(-decorrido * 9)
      olhar.x += (alvo.x - olhar.x) * acompanha
      olhar.y += (alvo.y - olhar.y) * acompanha
      pincel.clearRect(0, 0, largura, altura)
      if (claridade < 0.02) return

      grupos.forEach((pontos, cor) => {
        pincel.fillStyle = TINTAS[cor]
        for (const ponto of pontos) {
          const deriva = parado ? 0 : segundos * ponto.fundo * 1.6
          const x = (((ponto.x * largura - deriva - olhar.x * ponto.fundo * 22) % largura) + largura) % largura
          const y = ponto.y * altura - olhar.y * ponto.fundo * 14
          // Só as estrelas com forma disputam lugar com o texto; o pó de estrela passa por trás.
          if (ponto.raio >= 2.6) {
            const livre = naZona(x, y, ponto.raio) ? 0 : 1
            ponto.vista += (livre - ponto.vista) * aparece
            if (ponto.vista < 0.02) continue
          }
          const cintila = parado ? 1 : 0.62 + 0.38 * Math.sin(segundos * ponto.ritmo + ponto.fase)
          pincel.globalAlpha = ponto.brilho * cintila * ponto.vista * claridade
          if (ponto.raio < 1.6) pincel.fillRect(x, y, ponto.raio * 1.6, ponto.raio * 1.6)
          else estrela(pincel, x, y, ponto.raio)
        }
      })
      pincel.globalAlpha = 1
    }

    // Parado, o céu só cintila: quinze desenhos por segundo bastam. Com o cursor ou a rolagem
    // em movimento, desenha todo quadro. Sem estrela à vista, não desenha nada.
    const rodar = (tempo: number) => {
      pedido = 0
      if (!visivel || document.hidden) return
      const agitado = tempo < agitadoAte
      if (agitado || tempo - ultimoDesenho >= 66) desenhar(tempo)
      if (claridade >= 0.02 || agitado) pedido = requestAnimationFrame(rodar)
    }

    const acordar = () => {
      if (!parado && !pedido && visivel && !document.hidden) pedido = requestAnimationFrame(rodar)
    }

    const agitar = (porQuanto: number) => {
      agitadoAte = Math.max(agitadoAte, performance.now() + porQuanto)
      acordar()
    }

    const aoMover = (evento: PointerEvent) => {
      if (evento.pointerType !== "mouse") return
      alvo = { x: evento.clientX / window.innerWidth - 0.5, y: evento.clientY / window.innerHeight - 0.5 }
      agitar(700)
    }

    /** O amanhecer: escreve o céu para a posição `pre` (a madrugada chegando) e `p` (a dobra presa). */
    const amanhecer = (minutos: number, pre: number, p: number) => {
      const azulando = suave(pre)
      const clareando = suave(limitar(p / 0.45))
      if (madrugada && mudou("madrugada", azulando.toFixed(3))) madrugada.style.opacity = azulando.toFixed(3)
      if (clarao && mudou("aurora", clareando.toFixed(3))) clarao.style.opacity = clareando.toFixed(3)

      // A lua desce com a madrugada e se põe no primeiro terço do amanhecer.
      const descida = 0.3 * suave(limitar((pre - 0.25) / 0.75)) + 0.7 * suave(limitar(p / 0.32))
      const posta = `translate3d(0, ${(descida * altura * 1.02).toFixed(1)}px, 0)`
      if (lua && mudou("lua", posta)) lua.style.transform = posta

      // O sol: sobe do horizonte e depois cresce, em torno do miolo, até cobrir a tela.
      const subida = saida(limitar((p - 0.06) / 0.4))
      const tomada = limitar((p - 0.42) / (CHEGA - 0.42))
      const s0 = Math.min(largura * 0.62, altura * 0.56) / SOL.largura
      const baixo = altura + s0 * SOL.altura * 0.56
      const cy = baixo + (altura * 0.64 - baixo) * subida
      const px = largura / 2 + (SOL.miolo.x - SOL.centro.x) * s0
      const py = cy + (SOL.miolo.y - SOL.centro.y) * s0
      const longe = Math.hypot(Math.max(px, largura - px), Math.max(py, altura - py))
      const s = s0 * ((longe / SOL.miolo.raio / s0) * 1.06) ** (tomada * tomada)
      const tx = px - SOL.miolo.x * s
      const ty = py - SOL.miolo.y * s
      const lugar = `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(4)})`
      if (mudou("sol", lugar)) sois.forEach((sol) => sol.setAttribute("transform", lugar))

      // O branco por cima garante o dia inteiro no fim, em qualquer formato de tela.
      const dia_ = limitar((p - CHEGA) / 0.08)
      if (claro && mudou("claro", dia_.toFixed(3))) claro.style.opacity = dia_.toFixed(3)
      // O texto do dia só existe onde a luz já passou; com o dia claro, fica inteiro.
      const recorte = dia_ >= 1 ? "none" : "url(#ceu-recorte)"
      if (dia && mudou("recorte", recorte)) dia.style.clipPath = recorte

      // O relógio grande anda com a página e ganha peso até as 08:00, em oito degraus (cada peso
      // diferente custa ao navegador uma versão nova da fonte).
      const hora = escreverHora(Math.min(minutos, OITO), locale)
      if (relogios && mudou("hora", hora)) relogios.forEach((relogio) => (relogio.textContent = hora))
      const peso = String(pesoEmDegraus(limitar(p / CHEGA), 8))
      if (relogios && mudou("peso", peso)) relogios.forEach((relogio) => (relogio.style.fontWeight = peso))

      // O título do dia aparece quando a luz terminou de chegar; a frase e o pedido, logo depois.
      const mostra = `${saida(limitar((p - CHEGA) / 0.1)).toFixed(3)} ${saida(limitar((p - CHEGA - 0.06) / 0.1)).toFixed(3)}`
      if (dia && mudou("mostra", mostra)) {
        const [primeiro, depois] = mostra.split(" ")
        dia.style.setProperty("--mostra", primeiro)
        dia.style.setProperty("--mostra-depois", depois)
        dia.toggleAttribute("data-chegou", primeiro !== "0.000")
      }

      // Quanto da faixa do cabeçalho a luz já cobriu: amostras ao longo dela, testadas no desenho do sol.
      let coberto = dia_ >= 1 ? 1 : 0
      if (dia_ < 1 && tomada > 0 && sois.length > 0) {
        const sol = sois[sois.length - 1]
        let dentro = 0
        for (let i = 0; i < AMOSTRAS; i += 1) {
          if (sol.isPointInFill({ x: ((largura * (i + 0.5)) / AMOSTRAS - tx) / s, y: (36 - ty) / s })) dentro += 1
        }
        coberto = dentro / AMOSTRAS
      }

      // De noite o cabeçalho veste a cor do alto do céu, para o texto que sobe sumir nele. Com o
      // palco preso nada rola por baixo: ele fica sem fundo e o céu aparece inteiro. Enquanto a
      // luz passa por trás, o conteúdo dele se apaga, e volta nas cores do dia.
      const jaClaro = coberto >= 0.5
      const alto = misturar(misturar(ALTO.noite, ALTO.madrugada, azulando), ALTO.aurora, clareando)
      const cor = jaClaro ? "#fff" : `rgb(${alto.map(Math.round).join(" ")})`
      if (cabecalho && mudou("cabecalho", cor)) cabecalho.style.setProperty("--ceu-alto", cor)
      const preso = p > 0 && dia_ < 1
      if (cabecalho && mudou("preso", String(preso))) {
        if (preso) cabecalho.setAttribute("data-ceu", "aurora")
        else cabecalho.removeAttribute("data-ceu")
      }
      const aVista = limitar(Math.abs(coberto - 0.5) * 4 - 0.6).toFixed(2)
      if (cabecalho && mudou("aVista", aVista)) cabecalho.style.setProperty("--ceu-vis", aVista)
      if (mudou("claro?", String(jaClaro))) noite.toggleAttribute("data-claro", jaClaro)
    }

    if (!parado) noite.setAttribute("data-vivo", "")

    const largar = acompanharDia({
      medir() {
        medirTela()
        blocosVelhos = true
        if (aurora) {
          const preso = cursoPreso(aurora)
          auroraTopo = preso.inicio
          auroraCurso = Math.max(1, preso.fim - preso.inicio)
        }
      },
      ler() {
        if (claridade >= 0.02) lerZonas()
      },
      passo(minutos, rolagem, janela) {
        const pre = limitar((rolagem - (auroraTopo - janela)) / janela)
        const p = limitar((rolagem - auroraTopo) / auroraCurso)
        claridade = (1 - 0.7 * suave(pre)) * (1 - limitar(p / 0.2))
        if (parado) {
          desenhar(0)
          return
        }
        amanhecer(minutos, pre, p)
        agitar(250)
      },
    })

    // O texto da noite muda (o aviso aparece, a legenda troca): as linhas são medidas de novo.
    const mudancas = new MutationObserver((lista) => {
      const fora = lista.some((mudanca) => {
        const alvoDaMudanca = mudanca.target instanceof Element ? mudanca.target : mudanca.target.parentElement
        return !alvoDaMudanca?.closest(".tela, [data-ao-vivo], .aurora, .ceu")
      })
      if (!fora) return
      blocosVelhos = true
      pedirQuadro()
    })
    mudancas.observe(noite, { childList: true, subtree: true, characterData: true })

    const vigia = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting
      acordar()
    })
    vigia.observe(quadro)
    window.addEventListener("pointermove", aoMover, { passive: true })
    document.addEventListener("visibilitychange", acordar)

    const relogio = relogios?.[0]
    const esfriar = aquecerPesos(() => (relogio ? [{ modelo: relogio, pesos: pesosDoMeio(8), letras: "0123456789: amp" }] : []))

    return () => {
      largar()
      esfriar()
      cancelAnimationFrame(pedido)
      mudancas.disconnect()
      vigia.disconnect()
      window.removeEventListener("pointermove", aoMover)
      document.removeEventListener("visibilitychange", acordar)
      noite.removeAttribute("data-vivo")
      noite.removeAttribute("data-claro")
      cabecalho?.style.removeProperty("--ceu-alto")
      cabecalho?.style.removeProperty("--ceu-vis")
      cabecalho?.removeAttribute("data-ceu")
      if (dia) {
        dia.style.clipPath = ""
        dia.removeAttribute("data-chegou")
        dia.style.removeProperty("--mostra")
        dia.style.removeProperty("--mostra-depois")
      }
    }
  }, [locale])

  return (
    <div className="ceu" aria-hidden="true">
      <div ref={vista} className="ceu__vista">
        <div className="ceu__camada ceu__camada--madrugada" />
        <div className="ceu__camada ceu__camada--aurora" />
        <canvas className="ceu__estrelas" />
        <svg className="ceu__lua" viewBox="0 0 48 48">
          <defs>
            <mask id="ceu-lua-fase">
              <rect width="48" height="48" fill="#fff" />
              <circle cx="31.5" cy="17.5" r="17" fill="#000" />
            </mask>
          </defs>
          <circle cx="24" cy="24" r="19" className="ceu__lua-sombra" />
          <circle cx="24" cy="24" r="19" className="ceu__lua-luz" mask="url(#ceu-lua-fase)" />
        </svg>
        <svg className="ceu__sol">
          <defs>
            <clipPath id="ceu-recorte" clipPathUnits="userSpaceOnUse">
              <path data-sol="" d={SIMBOLO} transform="translate(0 99999)" />
            </clipPath>
          </defs>
          <path data-sol="" d={SIMBOLO} fill="#fff" transform="translate(0 99999)" />
        </svg>
        <div className="ceu__claro" />
      </div>
    </div>
  )
}
