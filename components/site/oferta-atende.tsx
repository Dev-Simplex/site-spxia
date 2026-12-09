"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Check, Phone, PhoneIncoming, Play } from "lucide-react"

import { CapaOferta, DESENHOS, Fecho } from "@/components/site/blocos"
import { Estrela, Seguir, Titulo } from "@/components/site/base"
import { Casca } from "@/components/site/casca"
import { CenaVivaProvider } from "@/components/site/cena-viva"
import { Conversa, Pedido } from "@/components/site/conversa"
import { Prova } from "@/components/site/prova"
import { useI18n } from "@/lib/i18n/context"
import { useConteudo } from "@/lib/site/conteudo"
import { escreverHora, movimentoReduzido } from "@/lib/site/dia"
import { cn } from "@/lib/utils"

/* ---------- Chat SPX ---------- */

/** Uma peça da conversa de exemplo. Só uma das chaves vem preenchida (ver `chat.faz` no conteúdo). */
interface Peca {
  cliente?: string
  ia?: string
  /** Duração do áudio que o cliente mandou. */
  audio?: string
  /** O que a IA deixou anotado. */
  nota?: string[]
  /** O combinado, com `quando`. */
  feito?: string
  quando?: string
  /** Um registro da conversa: quem entrou, para quem ela foi. */
  aviso?: string
}

const doCliente = (peca: Peca) => peca.cliente !== undefined || peca.audio !== undefined

/** As barras do áudio do cliente. */
const AUDIO = [3, 5, 8, 6, 9, 12, 7, 10, 6, 4, 7, 11, 8, 5, 9, 6, 3, 5, 8, 4, 6, 3]

interface TrocaProps {
  pecas: Peca[]
  /** Mensagens do cliente antes desta troca: cada uma adianta um minuto no relógio da conversa. */
  antes: number
  /** O dia da conversa, no alto da primeira troca. */
  dia?: string
  /** Na janela presa: esta é a troca da vez, e as outras ficam esmaecidas. */
  agora?: boolean
}

/**
 * Um trecho da conversa de exemplo: o que o cliente manda, o que a IA responde e o que fica
 * registrado. A hora de cada mensagem sai do relógio da conversa, que começa às 23:04 e anda
 * um minuto a cada mensagem do cliente.
 */
function Troca({ pecas, antes, dia, agora }: TrocaProps) {
  const t = useConteudo().chat.faz
  const { locale } = useI18n()
  const depois = dia ? 1 : 0

  const horas: string[] = []
  let clientes = antes
  for (const peca of pecas) {
    if (doCliente(peca)) clientes += 1
    horas.push(escreverHora(Math.max(0, clientes - 1), locale))
  }

  return (
    <div className="chat-troca" data-agora={agora ? "" : undefined}>
      {dia && <p className="chat-aviso">{dia}</p>}
      {pecas.map((peca, k) => {
        // A ordem de chegada de cada peça, para a janela presa.
        const ordem = { "--k": k + depois } as CSSProperties

        if (peca.audio !== undefined) {
          return (
            <p key={k} className="fala fala--cliente chat-audio" style={ordem}>
              <span className="sr-only">
                {t.cliente}: {t.audio}, {peca.audio}
              </span>
              <span className="chat-audio__tocar" aria-hidden="true">
                <Play />
              </span>
              <span className="chat-audio__onda" aria-hidden="true">
                {AUDIO.map((altura, i) => (
                  <i key={i} style={{ height: `${altura * 8}%` }} />
                ))}
              </span>
              <span className="chat-audio__tempo" aria-hidden="true">
                {peca.audio}
              </span>
              <span className="fala__hora">{horas[k]}</span>
            </p>
          )
        }

        if (peca.nota) {
          return (
            <div key={k} className="chat-anotado" style={ordem}>
              <p>{t.anotado}</p>
              <ul>
                {peca.nota.map((linha) => (
                  <li key={linha}>
                    <Estrela />
                    {linha}
                  </li>
                ))}
              </ul>
            </div>
          )
        }

        if (peca.feito !== undefined) {
          return (
            <p key={k} className="combinado" style={ordem}>
              <Check aria-hidden="true" strokeWidth={3} />
              <span>
                {peca.feito}
                {peca.quando && ` · ${peca.quando}`}
              </span>
            </p>
          )
        }

        if (peca.aviso !== undefined) {
          return (
            <p key={k} className="chat-aviso" style={ordem}>
              {peca.aviso}
            </p>
          )
        }

        const de = peca.cliente !== undefined ? "cliente" : "ia"
        return (
          <p key={k} className={cn("fala", `fala--${de}`)} style={ordem}>
            <span className="sr-only">{t[de]}: </span>
            {peca.cliente ?? peca.ia}
            <span className="fala__vao" aria-hidden="true" />
            <span className="fala__hora">{horas[k]}</span>
          </p>
        )
      })}
    </div>
  )
}

/**
 * O que a IA faz, mostrado numa conversa de exemplo anotada: cada anotação é uma coisa que ela
 * faz, e o trecho da conversa ao lado é ela fazendo.
 *
 * Em repouso (sem script, com movimento reduzido, em tela estreita ou baixa) cada anotação
 * traz o seu trecho, tudo aceso. Ao vivo, em tela larga, a conversa vira uma janela presa: as
 * anotações passam, a que cruza a linha da tela acende o trecho dela e a janela mostra a
 * conversa até ali. Quem decide o tamanho de tela é o CSS (oferta-atende.css); aqui só se diz
 * qual anotação está na vez.
 */
function Anotada() {
  const { chat, comum } = useConteudo()
  const t = chat.faz
  const secao = useRef<HTMLElement>(null)
  const [vez, setVez] = useState(0)

  const conversas: Peca[][] = t.itens.map((item) => item.conversa)
  // Quantas mensagens do cliente vieram antes de cada troca.
  const antes = conversas.map((_, n) => conversas.slice(0, n).flat().filter(doCliente).length)

  useEffect(() => {
    const dobra = secao.current
    if (!dobra || movimentoReduzido()) return
    const notas = [...dobra.querySelectorAll<HTMLElement>(".chat-nota")]
    // Quais anotações já passaram da linha da tela.
    const passou = notas.map(() => false)

    const vigia = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          passou[notas.indexOf(entrada.target as HTMLElement)] = entrada.isIntersecting
        }
        // A vez é da última anotação que passou da linha; antes da primeira, é dela.
        setVez(Math.max(0, passou.lastIndexOf(true)))
      },
      // A linha fica um pouco abaixo do meio da tela, onde o título da anotação termina de ganhar
      // peso. A área de cima não tem fim: quem já subiu continua contando, mesmo num salto de rolagem.
      { rootMargin: "99999px 0px -45% 0px" },
    )
    notas.forEach((nota) => vigia.observe(nota))

    return () => vigia.disconnect()
  }, [])

  return (
    <section ref={secao} className="faixa chat-anotada">
      <div className="coluna chat-anotada__grade">
        <div className="chat-anotada__texto">
          <Titulo>{t.titulo}</Titulo>
          <p className="chat-anotada__legenda">{t.legenda}</p>
          <ol className="chat-notas">
            {t.itens.map((item, n) => (
              // A chave é a posição: o vigia da rolagem segue o mesmo item quando a língua troca.
              <li key={n} className="chat-nota">
                <div>
                  <Titulo como="h3" className="chat-nota__titulo">{`**${item.t}**`}</Titulo>
                  <p className="apoio">{item.d}</p>
                </div>
                <div className="chat-nota__troca">
                  <Troca pecas={conversas[n]} antes={antes[n]} dia={n === 0 ? t.dia : undefined} />
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* A janela presa repete os trechos acima: fica de fora da leitura de tela. */}
        <div className="chat-anotada__janela" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/formas/simbolo-azul.svg" alt="" className="chat-anotada__forma" width={734} height={691} />
          <div className="tela chat-fio">
            <div className="tela__topo">
              <span className="tela__rosto">
                <Estrela />
              </span>
              <div>
                <p className="tela__nome">{comum.demo.exemplo.nome}</p>
                <p className="tela__estado">
                  <i />
                  {comum.demo.atendendo}
                </p>
              </div>
            </div>
            <div className="tela__falas">
              <div className="tela__rolo">
                {conversas.slice(0, vez + 1).map((pecas, n) => (
                  <Troca key={n} pecas={pecas} antes={antes[n]} dia={n === 0 ? t.dia : undefined} agora={n === vez} />
                ))}
              </div>
            </div>
          </div>
          <p className="chat-anotada__legenda">{t.legenda}</p>
        </div>
      </div>
    </section>
  )
}

/**
 * A demonstração ao vivo fora da página inicial: uma faixa de noite dentro da página clara, com
 * o cabeçalho escurecendo junto enquanto ela passa (data-noite, lido pela casca).
 */
function Demonstracao() {
  const t = useConteudo().chat.demo

  return (
    <section id="demonstracao" className="faixa escuro chat-demo" data-noite="profundo">
      <Estrela className="chat-demo__estrela chat-demo__estrela--a" />
      <Estrela className="chat-demo__estrela chat-demo__estrela--b" />
      <Estrela className="chat-demo__estrela chat-demo__estrela--c" />
      <div className="coluna demo__grade">
        <div>
          <Titulo>{t.titulo}</Titulo>
          <p className="apoio mt-5">{t.apoio}</p>
          <Pedido />
        </div>
        <Conversa />
      </div>
    </section>
  )
}

/** O que ela não faz: três limites em frase grande, cada um com o que acontece no lugar. */
function Limites() {
  const t = useConteudo().chat.naoFaz

  return (
    <section className="faixa chat-limites">
      <div className="coluna chat-limites__grade">
        <Titulo>{t.titulo}</Titulo>
        <ul className="chat-limites__lista">
          {t.itens.map((item) => (
            <li key={item.t} className="chat-limite">
              <Titulo como="h3" className="chat-limite__frase">
                {item.t}
              </Titulo>
              <p>{item.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Onde ela trabalha: uma linha só, do canal em que o cliente escreve ao sistema da empresa. */
function Onde() {
  const t = useConteudo().chat.onde

  return (
    <section className="faixa chat-onde">
      <div className="coluna">
        <Titulo>{t.titulo}</Titulo>
        <ul className="chat-onde__tira">
          {t.itens.map((item) => (
            <li key={item.t} className="chat-parada">
              <Estrela />
              <h3>{item.t}</h3>
              <p>{item.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PaginaChat() {
  const t = useConteudo().chat

  return (
    <CenaVivaProvider>
      <Casca>
        <CapaOferta titulo={t.titulo} apoio={t.apoio} chamar={t.chamar} msg={t.msg} desenho={DESENHOS.chat} noite>
          {/* O título da demonstração vira o rótulo do link, sem o negrito e sem o ponto final. */}
          <Seguir href="#demonstracao" desce>
            {t.demo.titulo.replaceAll("**", "").replace(/\.$/, "")}
          </Seguir>
        </CapaOferta>
        <Anotada />
        <Demonstracao />
        <Limites />
        <Prova />
        <Onde />
        <Fecho titulo={t.fecho.titulo} texto={t.fecho.texto} chamar={t.fecho.chamar} msg={t.fecho.msg} />
      </Casca>
    </CenaVivaProvider>
  )
}

/* ---------- VoxIA ---------- */

/** A ligação de exemplo em barras: quem fala em cada trecho. Entre um trecho e outro há uma pausa. */
const VOZES = [
  { quem: "voxia", barras: [4, 7, 11, 8, 12, 9, 6, 10, 5] },
  { quem: "cliente", barras: [5, 9, 7, 12, 8, 4] },
  { quem: "voxia", barras: [6, 10, 13, 9, 12, 14, 10, 7, 11, 6, 4] },
  { quem: "cliente", barras: [7, 11, 6, 9, 5] },
  { quem: "voxia", barras: [5, 9, 12, 8, 10, 6, 3] },
] as const

const PAUSA = { quem: "pausa", altura: 0 }

const BARRAS = VOZES.flatMap((voz, n) => [
  ...(n > 0 ? [PAUSA, PAUSA] : []),
  ...voz.barras.map((altura) => ({ quem: voz.quem as string, altura })),
])

/**
 * A tela de uma ligação de exemplo. Os três passos são a linha do tempo dela: o cliente chama,
 * a VoxIA conversa por voz (as barras, uma cor para cada um) e a visita fica agendada. Em tela
 * larga a rolagem desenha a linha da esquerda para a direita; em repouso ela já vem inteira.
 */
function Ligacao() {
  const { voxia, inicio } = useConteudo()
  const t = voxia.ligacao
  const secao = useRef<HTMLElement>(null)
  const onda = useRef<HTMLDivElement>(null)
  const [chama, fala, feito] = t.passos

  // As barras só se mexem com a onda à vista (a dobra aparece antes dela, no pé da capa).
  useEffect(() => {
    const dobra = secao.current
    const barras = onda.current
    if (!dobra || !barras) return
    const vigia = new IntersectionObserver(([entrada]) => dobra.toggleAttribute("data-fora", !entrada.isIntersecting))
    vigia.observe(barras)
    return () => vigia.disconnect()
  }, [])

  return (
    <section ref={secao} className="faixa escuro voz-ligacao" data-noite="profundo" data-fora="">
      <div className="coluna">
        <Titulo>{t.titulo}</Titulo>

        <figure className="voz-tela">
          {/* A barra da tela é a legenda da figura: de quem é a ligação e que ela é um exemplo. */}
          <figcaption className="voz-tela__topo">
            <span className="voz-tela__rosto" aria-hidden="true">
              <Phone />
            </span>
            <div>
              <p className="voz-tela__nome">VoxIA</p>
              <p className="voz-tela__estado">
                <i aria-hidden="true" />
                {inicio.solucoes.ligacao.estado}
              </p>
            </div>
            <p className="voz-tela__legenda">{t.legenda}</p>
          </figcaption>

          <ol className="voz-linha">
            <li className="voz-passo">
              <span className="voz-passo__marca" aria-hidden="true">
                <PhoneIncoming />
              </span>
              <p>{chama}</p>
            </li>
            <li className="voz-passo voz-passo--fala">
              <div ref={onda} className="voz-onda" aria-hidden="true">
                {BARRAS.map((barra, i) => (
                  <i
                    key={i}
                    data-quem={barra.quem}
                    style={{ height: `${barra.altura * 7}%`, animationDelay: `${(i % 7) * -0.17}s` }}
                  />
                ))}
              </div>
              <p>{fala}</p>
              <p className="voz-vozes" aria-hidden="true">
                <span>{t.vozes.cliente}</span>
                <span>{t.vozes.voxia}</span>
              </p>
            </li>
            <li className="voz-passo">
              <span className="voz-passo__marca voz-passo__marca--feito" aria-hidden="true">
                <Check strokeWidth={3} />
              </span>
              <p>{feito}</p>
            </li>
          </ol>
        </figure>
      </div>
    </section>
  )
}

/** Para quem é: uma frase só, grande, e o caminho para quem prefere escrever. */
function Quem() {
  const t = useConteudo().voxia.quem

  return (
    <section className="faixa voz-quem">
      <div className="coluna">
        <Titulo className="voz-quem__frase">{t.frase}</Titulo>
        <Seguir href="/chat-spx" className="voz-quem__seguir">
          {t.seguir}
        </Seguir>
      </div>
    </section>
  )
}

export function PaginaVoxia() {
  const t = useConteudo().voxia

  return (
    <Casca>
      <CapaOferta titulo={t.titulo} apoio={t.apoio} chamar={t.chamar} msg={t.msg} desenho={DESENHOS.voxia} />
      <Ligacao />
      <Quem />
      <Fecho titulo={t.fecho.titulo} texto={t.fecho.texto} chamar={t.fecho.chamar} msg={t.fecho.msg} />
    </Casca>
  )
}
