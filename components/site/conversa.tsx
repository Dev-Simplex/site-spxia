"use client"

import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { ArrowRight, ArrowUp, Check } from "lucide-react"

import { Chamar, Estrela } from "@/components/site/base"
import { useCenaViva } from "@/components/site/cena-viva"
import { useI18n } from "@/lib/i18n/context"
import type { FalaDaCena, Lado } from "@/lib/site/cena"
import { useConteudo } from "@/lib/site/conteudo"
import { escreverHora, movimentoReduzido } from "@/lib/site/dia"
import { cn } from "@/lib/utils"

const PASSO = 40

/** Quanto tempo o cliente passa digitando: gente leva mais tempo numa mensagem mais longa. */
const digitar = (texto: string) => Math.min(2600, Math.max(900, 420 + texto.length * 32))
/** Quanto tempo o cliente leva lendo a resposta antes de começar a digitar a dele. */
const ler = (texto: string) => Math.min(1400, Math.max(500, texto.length * 16))

/** Onde a leitura da cena está: esperando, com o cliente lendo, com alguém digitando, com a IA escrevendo, ou no fim. */
type Fase = "pausa" | "lendo" | "digitando" | "escrevendo" | "fim"

/**
 * Faz a cena ser lida no ritmo de uma conversa: o cliente lê a resposta, digita por um tempo
 * que acompanha o tamanho da mensagem e ela chega inteira; a IA começa logo e escreve letra a
 * letra. A cena pode ainda estar chegando da IA; a leitura espera por ela, e espera também a
 * tela estar à vista: no celular a conversa começa no pé da primeira tela, e ninguém perde o
 * começo por ainda não ter rolado até lá.
 *
 * As letras vão direto para o balão (`escrita`), sem passar pelo React: a página só se
 * redesenha quando uma fala começa ou termina. Com movimento reduzido, aparece tudo de uma vez.
 */
function useLeitura(falas: FalaDaCena[], fechada: boolean, chave: number, aVista: boolean) {
  const [ponto, setPonto] = useState<{ lidas: number; fase: Fase }>({ lidas: 0, fase: "pausa" })
  const agora = useRef({ falas, fechada, aVista })
  const escrita = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    agora.current = { falas, fechada, aVista }
  }, [falas, fechada, aVista])

  useEffect(() => {
    const parado = movimentoReduzido()
    let lidas = 0
    let letras = 0
    let pausa = 550
    // Há quanto tempo os três pontinhos da vez estão na tela.
    let digitou = 0
    let fase: Fase = "pausa"
    const marcar = (nova: Fase) => {
      if (nova === "digitando") digitou = 0
      fase = nova
      setPonto({ lidas, fase })
    }
    marcar("pausa")

    const relogio = window.setInterval(() => {
      const { falas: todas, fechada: completa, aVista: olhando } = agora.current

      if (parado) {
        if (!completa) return
        lidas = todas.length
        marcar("fim")
        window.clearInterval(relogio)
        return
      }
      if (!olhando) return
      if (pausa > 0) {
        pausa -= PASSO
        if (pausa > 0) return
      }

      if (fase === "digitando") digitou += PASSO

      const fala = todas[lidas]
      if (!fala) {
        if (completa) {
          marcar("fim")
          window.clearInterval(relogio)
        } else if (fase !== "digitando") marcar("digitando")
        return
      }

      const inteira = lidas < todas.length - 1 || completa
      if (fala.de === "cliente") {
        // Os pontinhos ficam o tempo de digitar a mensagem, mesmo que ela já tenha chegado inteira.
        if (fase !== "digitando") {
          marcar("digitando")
          return
        }
        if (!inteira || digitou < digitar(fala.texto)) return
        lidas += 1
        pausa = 480
        marcar("pausa")
        return
      }

      // A IA escreve: o balão nasce vazio num quadro e ganha letras nos seguintes.
      if (fase !== "escrevendo") {
        letras = 0
        marcar("escrevendo")
        return
      }
      letras = Math.min(fala.texto.length, letras + 4)
      if (escrita.current) escrita.current.textContent = fala.texto.slice(0, letras)
      if (letras >= fala.texto.length && inteira) {
        lidas += 1
        // O cliente lê a resposta antes de voltar a digitar.
        pausa = ler(fala.texto)
        marcar("lendo")
      }
    }, PASSO)

    return () => window.clearInterval(relogio)
  }, [chave])

  const acabou = ponto.fase === "fim"
  const escrevendo = ponto.fase === "escrevendo" && falas[ponto.lidas]?.de === "ia"
  // De quem é a próxima fala: a que já chegou, ou a da vez na ordem cliente, IA, cliente, IA.
  // Enquanto o cliente lê a resposta, ninguém digita.
  const proximo: Lado | null =
    acabou || escrevendo || ponto.fase === "lendo"
      ? null
      : (falas[ponto.lidas]?.de ?? (ponto.lidas % 2 === 0 ? "cliente" : "ia"))

  return { lidas: ponto.lidas, escrevendo, proximo, acabou, escrita }
}

function Digitando({ lado, rotulo }: { lado: Lado; rotulo?: string }) {
  return (
    <p
      className={cn("digitando", lado === "cliente" && "digitando--cliente")}
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
    >
      <i />
      <i />
      <i />
    </p>
  )
}

/** A pergunta que acende a conversa: o visitante diz o que a empresa dele vende. */
export function Pedido() {
  const t = useConteudo().comum.demo
  const { mostrar, gerando, avisoDaCena, recusa } = useCenaViva()
  const [texto, setTexto] = useState("")
  const campo = useId()

  const ver = (negocio: string) => {
    mostrar(negocio)
    // No celular só o alto da conversa cabe na primeira tela: leva o visitante até ela.
    const tela = document.getElementById("conversa")
    if (tela && tela.getBoundingClientRect().top > window.innerHeight * 0.4) {
      tela.scrollIntoView({ behavior: movimentoReduzido() ? "auto" : "smooth", block: "start" })
    }
  }

  const aoEnviar = (evento: FormEvent) => {
    evento.preventDefault()
    if (texto.trim().length >= 2) ver(texto)
  }

  const aviso = recusa ?? (avisoDaCena ? t.avisos[avisoDaCena] : null)

  return (
    <form className="pedido" onSubmit={aoEnviar}>
      <label htmlFor={campo} className="pedido__pergunta">
        {t.pergunta}
      </label>
      <div className="pedido__campo">
        <input
          id={campo}
          type="text"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          placeholder={t.campo}
          maxLength={120}
          autoComplete="off"
          enterKeyHint="go"
        />
        <button type="submit" className="pedido__ver" disabled={gerando}>
          <span>{gerando ? t.vendo : t.ver}</span>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="pedido__ramos" role="group" aria-label={t.ramosRotulo}>
        {t.ramos.map((ramo) => (
          <button
            key={ramo}
            type="button"
            className="ramo"
            disabled={gerando}
            onClick={() => {
              setTexto(ramo)
              ver(ramo)
            }}
          >
            {ramo}
          </button>
        ))}
      </div>
      <p className="pedido__aviso" role="status" data-clarity-mask="true">
        {aviso}
      </p>
    </form>
  )
}

/** A tela acesa: a conversa das 23:04 e, depois dela, o visitante falando com a IA. */
export function Conversa() {
  const t = useConteudo().comum.demo
  const { locale } = useI18n()
  const viva = useCenaViva()
  const { cena } = viva
  const tela = useRef<HTMLDivElement>(null)
  const falas = useRef<HTMLDivElement>(null)
  const [aVista, setAVista] = useState(false)
  const leitura = useLeitura(cena.falas, !viva.gerando, viva.chave, aVista)
  const [texto, setTexto] = useState("")

  useEffect(() => {
    const quadro = tela.current
    if (!quadro) return
    const vigia = new IntersectionObserver(([entrada]) => setAVista(entrada.isIntersecting), { threshold: 0.2 })
    vigia.observe(quadro)
    return () => vigia.disconnect()
  }, [])

  // O alto da conversa só esmaece quando há fala escondida acima dele.
  useEffect(() => {
    const caixa = falas.current
    const rolo = caixa?.firstElementChild
    if (!caixa || !rolo) return
    // A caixa rola de baixo para cima: scrollTop é zero no pé e negativo acima dele.
    const medir = () =>
      caixa.toggleAttribute("data-acima", caixa.scrollHeight - caixa.clientHeight + caixa.scrollTop > 1)
    const vigia = new ResizeObserver(medir)
    vigia.observe(caixa)
    vigia.observe(rolo)
    caixa.addEventListener("scroll", medir, { passive: true })
    return () => {
      vigia.disconnect()
      caixa.removeEventListener("scroll", medir)
    }
  }, [])

  const turnos = viva.conversa.length
  const ultima = viva.conversa[turnos - 1]
  // O visitante só escreve depois que a cena da empresa dele terminou; no exemplo, a entrada é a pergunta ao lado.
  const livre = leitura.acabou && viva.aoVivo && !viva.fim
  const visiveis = leitura.lidas + (leitura.escrevendo ? 1 : 0)
  const [antesDoNegocio, depoisDoNegocio = ""] = t.legendaViva.split("{negocio}")

  // A cena se passa em dois minutos (23:04 e 23:05); cada mensagem do visitante é um minuto depois.
  const horaDaCena = (i: number) => escreverHora(i < 2 ? 0 : 1, locale)
  const horaDoTurno = (i: number) => escreverHora(2 + Math.floor(i / 2), locale)

  const mandar = (mensagem: string) => {
    viva.enviar(mensagem)
    setTexto("")
  }

  const aoEnviar = (evento: FormEvent) => {
    evento.preventDefault()
    if (livre && !viva.respondendo && texto.trim()) mandar(texto)
  }

  return (
    <div className="palco" id="conversa" data-clarity-mask="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/formas/simbolo-azul.svg" alt="" className="palco__forma" width={734} height={691} />

      <div ref={tela} className="tela" data-fora={aVista ? undefined : ""}>
        <div className="tela__topo">
          <span className="tela__rosto">
            <Estrela />
          </span>
          <div>
            <p className="tela__nome">{cena.nome}</p>
            <p className="tela__estado">
              <i aria-hidden="true" />
              {t.atendendo}
            </p>
          </div>
        </div>

        {/* A caixa rola de baixo para cima: a última fala fica à vista sem nenhum script. */}
        <div ref={falas} className="tela__falas" role="log" aria-label={t.conversa} aria-live="polite" tabIndex={0}>
          <div className="tela__rolo">
            {cena.falas.slice(0, visiveis).map((fala, i) => {
              const escrevendo = leitura.escrevendo && i === leitura.lidas
              return (
                <p key={i} className={cn("fala", `fala--${fala.de}`)} aria-hidden={escrevendo || undefined}>
                  {escrevendo ? <span ref={leitura.escrita} /> : fala.texto}
                  <span className="fala__vao" aria-hidden="true" />
                  <span className="fala__hora">{horaDaCena(i)}</span>
                </p>
              )
            })}
            {leitura.proximo && (
              <Digitando lado={leitura.proximo} rotulo={leitura.proximo === "ia" ? t.digitando : undefined} />
            )}

            {leitura.acabou && cena.feito && (
              <p className="combinado">
                <Check aria-hidden="true" strokeWidth={3} />
                <span>
                  {cena.feito.o}
                  {cena.feito.quando && ` · ${cena.feito.quando}`}
                </span>
              </p>
            )}
            {leitura.acabou && <p className="tela__passou">{t.passou}</p>}

            {livre && turnos === 0 && (
              <>
                <p className="tela__convite">{t.convite}</p>
                <div className="tela__ideias">
                  {cena.perguntas.slice(0, 3).map((pergunta) => (
                    <button key={pergunta} type="button" className="ideia" onClick={() => mandar(pergunta)}>
                      {pergunta}
                    </button>
                  ))}
                </div>
              </>
            )}

            {viva.conversa.map((fala, i) => (
              <p key={i} className={cn("fala", `fala--${fala.de}`)}>
                {fala.texto}
                <span className="fala__vao" aria-hidden="true" />
                <span className="fala__hora">{horaDoTurno(i)}</span>
              </p>
            ))}
            {viva.respondendo && ultima?.de === "cliente" && <Digitando lado="ia" rotulo={t.digitando} />}

            {viva.avisoDaConversa && (
              <p className="tela__aviso" role="status">
                {t.avisos[viva.avisoDaConversa]}
              </p>
            )}
            {viva.fim && (
              <div className="tela__fim">
                <p>{t.fim}</p>
                <Chamar msg={viva.msg}>{t.quero}</Chamar>
              </div>
            )}
          </div>
        </div>

        {livre && (
          <form className="tela__campo" onSubmit={aoEnviar}>
            <input
              type="text"
              value={texto}
              onChange={(evento) => setTexto(evento.target.value)}
              placeholder={t.campoCliente}
              aria-label={t.campoCliente}
              maxLength={400}
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" className="tela__enviar" aria-label={t.enviar} disabled={viva.respondendo || !texto.trim()}>
              <ArrowUp aria-hidden="true" />
            </button>
          </form>
        )}
      </div>

      <p className="palco__legenda">
        {viva.aoVivo ? (
          <>
            {antesDoNegocio}
            <strong>{viva.negocio}</strong>
            {depoisDoNegocio}
          </>
        ) : (
          t.legendaExemplo
        )}
      </p>
      {/* O lugar do botão existe desde o começo: quando ele aparece, nada desce. */}
      <div className="palco__quero">{livre && <Chamar msg={viva.msg}>{t.quero}</Chamar>}</div>
    </div>
  )
}
