"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Phone } from "lucide-react"

import { WhatsAppIcon } from "@/components/icons/brand"
import { Agenda } from "@/components/site/agenda"
import { Chamar, Estrela, Seguir, Titulo } from "@/components/site/base"
import { useCenaViva } from "@/components/site/cena-viva"
import { CONTATO } from "@/lib/site/contato"
import { preencher, useConteudo } from "@/lib/site/conteudo"
import { cn } from "@/lib/utils"
import { whatsappHref } from "@/lib/whatsapp"

/** Os desenhos da marca (kit do rebrand de outubro de 2026), com o tamanho real de cada arquivo. */
export const DESENHOS = {
  chat: { src: "/images/ilustracoes/chat-spx.png", width: 1200, height: 1086 },
  voxia: { src: "/images/ilustracoes/voxia.png", width: 948, height: 1200 },
  automacoes: { src: "/images/ilustracoes/automacoes.png", width: 1200, height: 626 },
  consultoria: { src: "/images/ilustracoes/consultoria.png", width: 1200, height: 966 },
  diagnostico: { src: "/images/ilustracoes/diagnostico.png", width: 1200, height: 968 },
  duvidas: { src: "/images/ilustracoes/duvidas.png", width: 1146, height: 1200 },
  conversa: { src: "/images/ilustracoes/passo-1-diagnostico.png", width: 1000, height: 771 },
  mapa: { src: "/images/ilustracoes/passo-2-estrategia.png", width: 1200, height: 903 },
  montagem: { src: "/images/ilustracoes/passo-3-execucao.png", width: 1200, height: 934 },
  subida: { src: "/images/ilustracoes/passo-4-evolucao.png", width: 1048, height: 1200 },
  perdido: { src: "/images/ilustracoes/404-perdido.png", width: 1200, height: 1136 },
  erro: { src: "/images/ilustracoes/erro.png", width: 1200, height: 926 },
} as const

type Desenho = (typeof DESENHOS)[keyof typeof DESENHOS]

interface QuadroProps {
  item: { href: string; nome: string; d: string }
  conhecer: string
  className: string
  children: ReactNode
}

/** Um quadro das soluções: o nome, a frase e um pedaço da tela do produto. O quadro inteiro é o link. */
function Quadro({ item, conhecer, className, children }: QuadroProps) {
  return (
    <Link href={item.href} className={cn("quadro", className)}>
      <div className="quadro__texto">
        <h3>{item.nome}</h3>
        <p>{item.d}</p>
        <span className="quadro__ir">
          {conhecer}
          <ArrowRight aria-hidden="true" />
        </span>
      </div>
      <div className="quadro__peca" aria-hidden="true">
        {children}
      </div>
    </Link>
  )
}

/** Alturas das barras da onda de voz: uma fala curta, uma pausa, uma fala longa. */
const ONDA = [3, 6, 9, 5, 8, 12, 7, 4, 2, 2, 3, 7, 11, 14, 10, 13, 9, 6, 10, 12, 8, 5, 7, 4, 3, 2]

/**
 * As quatro portas de entrada. Cada quadro mostra o produto por um pedaço da tela dele: os
 * canais do Chat SPX, uma ligação da VoxIA em curso, uma cobrança esperando aprovação.
 */
export function Solucoes() {
  const t = useConteudo().inicio.solucoes
  const { empresa } = useCenaViva()
  const secao = useRef<HTMLElement>(null)
  const [chat, voxia, automacoes, consultoria] = t.itens

  // A onda da ligação só se mexe com a dobra à vista.
  useEffect(() => {
    const dobra = secao.current
    if (!dobra) return
    const vigia = new IntersectionObserver(([entrada]) => dobra.toggleAttribute("data-fora", !entrada.isIntersecting))
    vigia.observe(dobra)
    return () => vigia.disconnect()
  }, [])

  return (
    <section ref={secao} className="faixa solucoes" data-hora="11:00" data-fora="">
      <div className="coluna">
        <Titulo mascarar>{empresa ? preencher(t.tituloCom, { em: empresa.em }) : t.titulo}</Titulo>

        <div className="quadros">
          <Quadro item={chat} conhecer={t.conhecer} className="quadro--chat">
            <p className="quadro__canais">
              {t.canais.map((canal) => (
                <span key={canal}>{canal}</span>
              ))}
            </p>
            <Image {...DESENHOS.chat} alt="" className="quadro__desenho" />
          </Quadro>

          <Quadro item={voxia} conhecer={t.conhecer} className="quadro--voxia">
            <div className="ligacao">
              <p className="ligacao__estado">
                <Phone aria-hidden="true" />
                {t.ligacao.estado}
              </p>
              <div className="ligacao__onda">
                {ONDA.map((altura, i) => (
                  <i key={i} style={{ height: `${altura * 7}%`, animationDelay: `${(i % 7) * -0.17}s` }} />
                ))}
              </div>
              <p className="ligacao__feito">
                <Check aria-hidden="true" strokeWidth={3} />
                {t.ligacao.feito}
              </p>
            </div>
          </Quadro>

          <Quadro item={automacoes} conhecer={t.conhecer} className="quadro--automacoes">
            <div className="aprovacao">
              <p className="aprovacao__nome">{t.cobranca.nome}</p>
              <ul>
                {t.cobranca.passos.map((passo) => (
                  <li key={passo}>
                    <Check aria-hidden="true" strokeWidth={3} />
                    {passo}
                  </li>
                ))}
                <li className="aprovacao__decisao">
                  <Check aria-hidden="true" strokeWidth={3} />
                  <span className="aprovacao__espera">{t.cobranca.espera}</span>
                  <span className="aprovacao__feita">{t.cobranca.feita}</span>
                </li>
              </ul>
            </div>
          </Quadro>

          <Quadro item={consultoria} conhecer={t.conhecer} className="quadro--consultoria">
            <Image {...DESENHOS.consultoria} alt="" className="quadro__desenho" />
          </Quadro>
        </div>
      </div>
    </section>
  )
}

/**
 * Como começa: o primeiro passo já está feito. A mensagem do WhatsApp aparece escrita (com o
 * ramo do visitante, se ele testou a demonstração), ele muda o que quiser e envia. Ao lado, o
 * que acontece depois, na ordem.
 */
export function Comeco() {
  const t = useConteudo().inicio.comeco
  const { msg } = useCenaViva()
  // Enquanto o visitante não mexe, o recado acompanha a mensagem da demonstração.
  const [escrito, setEscrito] = useState<string | null>(null)
  const campo = useId()
  const recado = escrito ?? msg

  return (
    <section className="faixa chao comeco" data-hora="13:30">
      <div className="coluna comeco__grade">
        <div>
          <Titulo>{t.titulo}</Titulo>
          <h3 className="comeco__depois">{t.depois}</h3>
          <ol className="passos">
            {t.passos.map((passo) => (
              <li key={passo.t}>
                <h4>{passo.t}</h4>
                <p>{passo.d}</p>
              </li>
            ))}
          </ol>
          <Seguir href="/diagnostico" className="mt-6">
            {t.questionario}
          </Seguir>
        </div>

        <div className="recado">
          <p className="recado__para">
            {t.para}
            <span>{CONTATO.whatsappEscrito}</span>
          </p>
          <label htmlFor={campo}>{t.recado}</label>
          <textarea
            id={campo}
            value={recado}
            onChange={(evento) => setEscrito(evento.target.value)}
            rows={4}
            maxLength={600}
            spellCheck={false}
          />
          <a
            href={whatsappHref(recado.trim() || msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="chamar"
          >
            <WhatsAppIcon />
            <span>{t.enviar}</span>
          </a>
          <p className="recado__nota">{t.nota}</p>
        </div>
      </div>
    </section>
  )
}

interface PerguntasProps {
  titulo: string
  itens: { p: string; r: string }[]
  /** A hora desta dobra no dia da página inicial. */
  hora?: string
  children?: ReactNode
}

/** As objeções de quem decide, respondidas sem rodeio. */
export function Perguntas({ titulo, itens, hora, children }: PerguntasProps) {
  return (
    <section className="faixa" data-hora={hora}>
      <div className="coluna lado">
        <div className="lado__titulo lado__titulo--fixo">
          <Titulo>{titulo}</Titulo>
          <Image {...DESENHOS.duvidas} alt="" className="perguntas__desenho" />
        </div>
        <div>
          {itens.map((item, i) => (
            <details key={item.p} className="pergunta" open={i === 0}>
              <summary>
                {item.p}
                <span aria-hidden="true" className="pergunta__sinal" />
              </summary>
              <p className="pergunta__resposta">{item.r}</p>
            </details>
          ))}
          {children}
        </div>
      </div>
    </section>
  )
}

/** De Sinop, por perto: onde a empresa está e quem ela é no papel. */
export function Perto() {
  const t = useConteudo().inicio.perto

  return (
    <section className="faixa chao" data-hora="17:00">
      <div className="coluna lado">
        <div className="lado__titulo">
          <Titulo>{t.titulo}</Titulo>
        </div>
        <div>
          <p className="texto-grande">{t.texto}</p>
          <address className="endereco">
            {CONTATO.endereco}
            <span>
              {CONTATO.razaoSocial} · CNPJ {CONTATO.cnpj}
            </span>
          </address>
          <Seguir href="/sobre" className="mt-4">
            {t.seguir}
          </Seguir>
        </div>
      </div>
    </section>
  )
}

interface FechoProps {
  titulo: string
  texto: string
  chamar: string
  /** O mesmo texto com lugar para a empresa do visitante ({de}): vale depois que ele testou a demonstração. */
  textoCom?: string
  /** Mensagem do WhatsApp. Sem ela, vale a da demonstração (com o ramo do visitante, se ele testou). */
  msg?: string
  /** Mostra a agenda ao lado: só na página inicial. */
  comAgenda?: boolean
  /** A hora desta dobra no dia da página inicial. */
  hora?: string
}

/** O pedido final: bloco Azul Pulso com o símbolo da marca cortado pelo quadro. */
export function Fecho({ titulo, texto, textoCom, chamar, msg, comAgenda, hora }: FechoProps) {
  const comum = useConteudo().comum
  return (
    <section id="falar" className="fecho" data-hora={hora} data-hora-linha={hora ? "0.6" : undefined}>
      <div className="fecho__bloco">
        <div className="fecho__forma" aria-hidden="true" />
        <div className={cn(comAgenda && "fecho__grade")}>
          <div>
            <Titulo className="max-w-[16ch]">{titulo}</Titulo>
            <p className="apoio" data-clarity-mask={textoCom ? "true" : undefined}>
              {textoCom ? <TextoDaCena texto={texto} com={textoCom} /> : texto}
            </p>
            <div className="acoes">
              {msg === undefined ? <ChamarDaCena>{chamar}</ChamarDaCena> : <Chamar msg={msg}>{chamar}</Chamar>}
              {!comAgenda && <Seguir href="/diagnostico">{comum.rodape.diagnostico}</Seguir>}
            </div>
          </div>
          {comAgenda && <Agenda />}
        </div>
      </div>
    </section>
  )
}

/** O texto que passa a falar da empresa do visitante, quando ele já testou a demonstração. */
function TextoDaCena({ texto, com }: { texto: string; com: string }) {
  const { empresa } = useCenaViva()
  return <>{empresa ? preencher(com, { de: empresa.de }) : texto}</>
}

/** O botão verde que leva o ramo do visitante na mensagem, quando ele já testou a demonstração. */
export function ChamarDaCena({ children }: { children: ReactNode }) {
  const { msg } = useCenaViva()
  return <Chamar msg={msg}>{children}</Chamar>
}

interface CapaOfertaProps {
  titulo: string
  apoio: string
  chamar: string
  msg: string
  desenho: Desenho
  /** A forma do símbolo em Azul Profundo, com estrelas: a página fala da noite ou da casa. */
  noite?: boolean
  children?: ReactNode
}

/**
 * Capa das páginas de oferta: o título grande e o pedido de um lado; do outro, o desenho da marca
 * de pé sobre a forma do símbolo, que o quadro corta embaixo e à direita.
 */
export function CapaOferta({ titulo, apoio, chamar, msg, desenho, noite, children }: CapaOfertaProps) {
  const secao = useRef<HTMLElement>(null)

  // O desenho só flutua com a capa à vista.
  useEffect(() => {
    const dobra = secao.current
    if (!dobra) return
    const vigia = new IntersectionObserver(([entrada]) => dobra.toggleAttribute("data-fora", !entrada.isIntersecting))
    vigia.observe(dobra)
    return () => vigia.disconnect()
  }, [])

  return (
    <section ref={secao} className={cn("capa-oferta", noite && "capa-oferta--noite")}>
      <div className="coluna capa-oferta__grade">
        <div className="capa-oferta__texto">
          <Titulo como="h1" className="titulo--oferta">
            {titulo}
          </Titulo>
          <p className="apoio">{apoio}</p>
          <div className="acoes">
            <Chamar msg={msg}>{chamar}</Chamar>
            {children}
          </div>
        </div>
        <div className="capa-oferta__cena" aria-hidden="true">
          <div className="capa-oferta__fundo">
            <span className="capa-oferta__forma" />
            <Estrela className="capa-oferta__estrela capa-oferta__estrela--a" />
            <Estrela className="capa-oferta__estrela capa-oferta__estrela--b" />
          </div>
          <span className="capa-oferta__chao" />
          <Image
            {...desenho}
            alt=""
            priority
            sizes="(min-width: 1000px) 34rem, 78vw"
            className="capa-oferta__desenho"
          />
        </div>
      </div>
    </section>
  )
}
