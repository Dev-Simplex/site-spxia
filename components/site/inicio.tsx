"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import Image from "next/image"

import { Estrela, Seguir, Titulo } from "@/components/site/base"
import { ChamarDaCena } from "@/components/site/blocos"
import { useCenaViva } from "@/components/site/cena-viva"
import { Ceu, CHEGA } from "@/components/site/ceu"
import { Conversa, Pedido } from "@/components/site/conversa"
import { useI18n } from "@/lib/i18n/context"
import { useConteudo } from "@/lib/site/conteudo"
import { acompanharDia, cursoPreso, escreverHora, movimentoReduzido } from "@/lib/site/dia"
import { aquecerPesos, pesoEmDegraus, pesosDoMeio } from "@/lib/site/pesos"
import { PROVA } from "@/lib/site/prova"
import { cn } from "@/lib/utils"

const naRegua = (segundos: number) => `${((segundos / PROVA.reguaSegundos) * 100).toFixed(2)}%`

/** 23:04: o título, a pergunta ao visitante e a tela onde a IA atende a empresa dele. */
function Capa() {
  const t = useConteudo().inicio.capa

  return (
    <section className="capa" data-hora="23:04" data-hora-linha="0">
      <div className="coluna capa__grade">
        <div>
          <Titulo como="h1" className="titulo--capa">
            {t.titulo}
          </Titulo>
          <p className="apoio capa__apoio">{t.apoio}</p>
          <p className="apoio capa__apoio--curto">{t.apoioCurto}</p>
          <Pedido />
        </div>
        <Conversa />
      </div>
    </section>
  )
}

interface RaiaProps {
  quem: string
  valor: string
  faixa: { de: number; ate: number }
  tipo: "ia" | "pessoa"
}

/** Uma raia da régua: a espera corre da esquerda até a janela em que a resposta chega. */
function Raia({ quem, valor, faixa, tipo }: RaiaProps) {
  return (
    <div className={cn("raia", `raia--${tipo}`)} style={{ "--de": naRegua(faixa.de), "--ate": naRegua(faixa.ate) } as CSSProperties}>
      <p className="raia__rotulo">
        {quem} <strong>{valor}</strong>
      </p>
      <div className="raia__trilho">
        <span className="raia__janela" />
        <span className="raia__espera" />
        <span className="raia__estrela">
          <Estrela />
        </span>
      </div>
    </div>
  )
}

/**
 * 23:04 a 23:12: a espera, medida. A dobra fica presa e a rolagem faz o tempo passar: o
 * cronômetro conta desde a mensagem do cliente e, em cada raia, a mensagem espera (a estrela
 * que anda) até a janela em que a resposta chega. A da IA para logo; a da pessoa atravessa a
 * régua. Em tela larga o palco inteiro fica preso; em tela estreita, só o que anda. Em repouso,
 * a régua aparece inteira.
 */
function Espera() {
  const t = useConteudo().inicio.espera
  const { pronta } = useCenaViva()
  const secao = useRef<HTMLElement>(null)
  const cliente = pronta.falas.find((fala) => fala.de === "cliente")
  const ia = pronta.falas.find((fala) => fala.de === "ia")

  useEffect(() => {
    const dobra = secao.current
    const trilhos = dobra?.querySelector<HTMLElement>(".regua__trilhos")
    const agora = dobra?.querySelector<HTMLElement>(".regua__agora")
    const leitura = dobra?.querySelector<HTMLElement>(".espera__ha strong")
    const esperas = dobra ? [...dobra.querySelectorAll<HTMLElement>(".raia__espera")] : []
    const estrelas = dobra ? [...dobra.querySelectorAll<HTMLElement>(".raia__estrela")] : []
    if (!dobra || !trilhos || !agora || !leitura || movimentoReduzido()) return

    const fim = [PROVA.iaSegundos.ate, PROVA.equipeSegundos.ate].map((segundos) => segundos / PROVA.reguaSegundos)
    let topo = 0
    let curso = 1
    let largura = 0
    let escrito = -1
    let preso = false

    const repousar = () => {
      agora.style.transform = ""
      esperas.forEach((espera) => (espera.style.transform = ""))
      estrelas.forEach((estrela) => (estrela.style.transform = ""))
      leitura.style.fontWeight = ""
      dobra.removeAttribute("data-ia")
      dobra.removeAttribute("data-ia-respondeu")
      dobra.removeAttribute("data-pessoa")
      escrito = -1
    }

    const largar = acompanharDia({
      medir() {
        const trecho = cursoPreso(dobra)
        // Sem palco preso (tela baixa demais para ele caber) a régua fica em repouso, inteira.
        if (preso && !trecho.preso) repousar()
        preso = trecho.preso
        topo = trecho.inicio
        curso = Math.max(1, trecho.fim - trecho.inicio)
        largura = trilhos.clientWidth
      },
      passo(_minutos, rolagem) {
        if (!preso) return
        const andou = Math.min(1, Math.max(0, (rolagem - topo) / curso))
        agora.style.transform = `translate3d(${(andou * largura).toFixed(1)}px, 0, 0)`
        // Em cada raia a espera corre até a resposta chegar e para ali.
        fim.forEach((ate, i) => {
          const ate_ = Math.min(andou, ate)
          esperas[i].style.transform = `scaleX(${ate_.toFixed(4)})`
          estrelas[i].style.transform = `translate3d(${(ate_ * largura).toFixed(1)}px, 0, 0)`
        })

        const segundos = Math.round(andou * PROVA.reguaSegundos)
        if (segundos === escrito) return
        escrito = segundos
        leitura.textContent =
          segundos < 60 ? `${segundos} ${t.s}` : `${Math.floor(segundos / 60)} ${t.min} ${String(segundos % 60).padStart(2, "0")} ${t.s}`
        // A espera pesa: o cronômetro vai de leve a negrito ao longo dos oito minutos, em quatro degraus
        // (cada peso diferente custa ao navegador uma versão nova da fonte; os números correndo escondem o salto).
        leitura.style.fontWeight = String(pesoEmDegraus(andou, 4))
        // A janela acende quando a espera entra nela; a resposta está na tela quando ela termina.
        dobra.toggleAttribute("data-ia", segundos >= PROVA.iaSegundos.de)
        dobra.toggleAttribute("data-ia-respondeu", segundos >= PROVA.iaSegundos.ate)
        dobra.toggleAttribute("data-pessoa", segundos >= PROVA.equipeSegundos.de)
      },
    })

    const esfriar = aquecerPesos(() => [{ modelo: leitura, pesos: pesosDoMeio(4), letras: `0123456789 ${t.min}${t.s}` }])

    return () => {
      largar()
      esfriar()
      repousar()
    }
  }, [t.s, t.min])

  return (
    <section ref={secao} className="espera" data-hora="23:04" data-hora-fim="23:12">
      <div className="espera__palco" data-palco="">
        <div className="coluna espera__grade">
          <div className="espera__cabeca">
            <Titulo>{t.titulo}</Titulo>
            <p className="apoio">{t.apoio}</p>
          </div>

          {/* O que anda com a rolagem. Em tela estreita é só isto que fica preso. */}
          <div className="espera__vivo" data-palco="">
            <div className="espera__cena" aria-hidden="true" data-clarity-mask="true">
              {cliente && (
                <p className="fala fala--cliente" data-ceu-caixa="">
                  {cliente.texto}
                </p>
              )}
              {ia && (
                <p className="fala fala--ia espera__resposta" data-ceu-caixa="">
                  {ia.texto}
                </p>
              )}
              <span className="digitando espera__digitando">
                <i />
                <i />
                <i />
              </span>
            </div>

            <p className="espera__ha" aria-hidden="true" data-ao-vivo="">
              {t.ha.antes} <strong>0 {t.s}</strong>
              {t.ha.depois}
            </p>

            <div className="regua" role="img" aria-label={t.lida}>
              <div className="regua__trilhos">
                <Raia tipo="ia" quem={t.ia} valor={t.iaValor} faixa={PROVA.iaSegundos} />
                <Raia tipo="pessoa" quem={t.pessoa} valor={t.pessoaValor} faixa={PROVA.equipeSegundos} />
              </div>
              <div className="regua__eixo">
                <span className="regua__agora" />
                {t.eixo.map((marca, i) => (
                  <span key={marca} className="regua__marca" style={{ "--i": i / (t.eixo.length - 1) } as CSSProperties}>
                    {marca}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * 05:00 a 08:00: o amanhecer. A dobra fica presa enquanto o céu (components/site/ceu.tsx)
 * clareia por trás; o relógio grande anda até as 08:00 e, quando a luz terminou de chegar,
 * aparecem o título do dia, a frase e o pedido.
 *
 * A cena existe em duas cópias sobrepostas, com o mesmo desenho: a da noite mostra só o
 * relógio em branco; a do dia vem em Azul Profundo e é recortada pelo sol (#ceu-recorte), de
 * modo que a letra troca de cor exatamente onde a luz já passou. Em repouso só existe a do dia.
 */
function Aurora() {
  const { aurora, manha } = useConteudo().inicio
  const { locale } = useI18n()
  const cinco = escreverHora(356, locale)

  const cena = (sombra: boolean) => (
    <div
      className={cn("aurora__cena", sombra ? "aurora__cena--noite" : "aurora__cena--dia")}
      inert={sombra || undefined}
      aria-hidden={sombra || undefined}
    >
      <p className="aurora__relogio" aria-hidden="true" data-ao-vivo={sombra ? "" : undefined}>
        {cinco}
      </p>
      <Titulo
        como={sombra ? "p" : "h2"}
        className="aurora__titulo aurora__revela"
        antes={<span className="aurora__hora">{aurora.hora} </span>}
      >
        {aurora.titulo}
      </Titulo>
      <p className="aurora__texto aurora__revela aurora__revela--depois">{manha.texto}</p>
      <div className="acoes aurora__revela aurora__revela--depois">
        <ChamarDaCena>{manha.chamar}</ChamarDaCena>
        <Seguir href="/chat-spx">{manha.seguir}</Seguir>
      </div>
    </div>
  )

  return (
    <section className="aurora" data-hora="05:00" data-hora-fim="08:00" data-hora-chega={CHEGA}>
      <div className="aurora__palco" data-palco="">
        {cena(true)}
        {cena(false)}
      </div>
    </section>
  )
}

/**
 * A noite inteira, das 23:04 às 08:00: a capa, a espera medida e o amanhecer, com o céu preso
 * por trás das três.
 */
export function Noite() {
  return (
    <div className="noite" data-noite="">
      <Ceu />
      <Capa />
      <Espera />
      <Aurora />
    </div>
  )
}

/** 08:00: o que a equipe encontra ao abrir o WhatsApp. A conversa da noite, o resumo e o próximo passo. */
export function Manha() {
  const t = useConteudo().inicio.manha
  const { locale } = useI18n()
  const { pronta } = useCenaViva()

  return (
    <section className="manha" data-hora="08:00" data-hora-linha="1">
      <div className="coluna">
        <div className="mesa">
          <figure className="janela" aria-label={t.lida} data-clarity-mask="true">
            <div className="janela__barra">
              <span className="janela__marca">
                <Estrela />
              </span>
              <p>{t.janela}</p>
              <span className="janela__agora">{escreverHora(536, locale)}</span>
            </div>
            <div className="janela__corpo">
              <div className="janela__conversa" aria-hidden="true">
                <p className="janela__quem">{t.cliente}</p>
                {pronta.falas.map((fala, i) => (
                  <p key={i} className={cn("fala", `fala--${fala.de}`)}>
                    {fala.texto}
                  </p>
                ))}
              </div>
              <div className="janela__resumo">
                <h3>{t.resumo}</h3>
                <ul>
                  {pronta.resumo.slice(0, 3).map((linha) => (
                    <li key={linha}>
                      <Estrela />
                      {linha}
                    </li>
                  ))}
                </ul>
                {pronta.feito && (
                  <div className="janela__proximo">
                    <p>{t.proximo}</p>
                    <strong>
                      {pronta.feito.o}
                      {pronta.feito.quando && <span> · {pronta.feito.quando}</span>}
                    </strong>
                    <p className="janela__estado">{t.estado}</p>
                  </div>
                )}
              </div>
            </div>
          </figure>

          <div className="mesa__pessoa" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/formas/simbolo-verde.svg" alt="" className="mesa__forma" width={734} height={691} />
            <Image src="/images/fotos/atendimento-celular.png" alt="" width={853} height={1280} className="mesa__foto" />
          </div>
        </div>
      </div>
    </section>
  )
}
