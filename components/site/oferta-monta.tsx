"use client"

import { Fragment, useState, type CSSProperties } from "react"
import Image from "next/image"
import { ArrowUpRight, Check, FileText, VideoOff } from "lucide-react"

import { Estrela, Seguir, Titulo } from "@/components/site/base"
import { CapaOferta, DESENHOS, Fecho, Perguntas } from "@/components/site/blocos"
import { Casca } from "@/components/site/casca"
import { CONTATO } from "@/lib/site/contato"
import { useConteudo } from "@/lib/site/conteudo"
import { whatsappHref } from "@/lib/whatsapp"

/** O desenho de um QR: três cantos e um miolo fixo. Não é um código de verdade e não leva a lugar nenhum. */
const QR = [
  "#####.#.#.#####",
  "#...#..##.#...#",
  "#.#.#.#...#.#.#",
  "#...#.##..#...#",
  "#####..#..#####",
  "......#.#......",
  "#.##.#..#.##.#.",
  ".#..##.#.#..#.#",
  "##.#..##.#.##..",
  "......#..#.#..#",
  "#####.#.##.#.##",
  "#...#..#..##.#.",
  "#.#.#.##.#..#.#",
  "#...#...##.#.##",
  "#####.#.#..##..",
]
  .flatMap((linha, y) => [...linha].map((ponto, x) => (ponto === "#" ? `M${x} ${y}h1v1h-1z` : "")))
  .join("")

/** As barras do boleto, também só como desenho: larguras fixas de barra e de vão, sem número por trás. */
const BARRAS = (() => {
  let x = 0
  const d = [..."2113122111312213112122131121131221121311211322121131122"]
    .map((digito, i) => {
      const largura = Number(digito)
      const barra = i % 2 === 0 ? `M${x} 0h${largura}v10h-${largura}z` : ""
      x += largura
      return barra
    })
    .join("")
  return { d, largura: x }
})()

interface Rotina {
  t: string
  d: string
}

/** O nome da rotina e a frase dela, no alto do quadro. */
function TextoDaPeca({ item }: { item: Rotina }) {
  return (
    <div className="auto-peca__texto">
      <h3>{item.t}</h3>
      <p>{item.d}</p>
    </div>
  )
}

/** Cobrança: a IA já emitiu e conferiu. Quem visita aprova o envio, como a pessoa da empresa faria. */
function PecaCobranca({ item }: { item: Rotina }) {
  const conteudo = useConteudo()
  const passos = conteudo.inicio.solucoes.cobranca
  const t = conteudo.automacoes.rodam.cobranca
  const [aprovado, setAprovado] = useState(false)

  return (
    <li className="auto-peca auto-peca--cobranca" data-aprovado={aprovado ? "" : undefined}>
      <TextoDaPeca item={item} />
      <div className="auto-cobranca">
        <ul className="auto-cobranca__passos">
          {passos.passos.map((passo) => (
            <li key={passo}>
              <Check aria-hidden="true" strokeWidth={3} />
              {passo}
            </li>
          ))}
          <li className="auto-cobranca__decisao">
            <Check aria-hidden="true" strokeWidth={3} />
            <span aria-live="polite">{aprovado ? passos.feita : passos.espera}</span>
            <button type="button" onClick={() => setAprovado(!aprovado)}>
              {aprovado ? t.repetir : t.aprovar}
            </button>
          </li>
        </ul>
        <div className="auto-cobranca__papel" aria-hidden="true">
          <p>{t.boleto}</p>
          <svg
            viewBox={`0 0 ${BARRAS.largura} 10`}
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            className="auto-cobranca__barras"
          >
            <path d={BARRAS.d} />
          </svg>
          <p>{t.pix}</p>
          <svg viewBox="0 0 15 15" shapeRendering="crispEdges" className="auto-cobranca__qr">
            <path d={QR} />
          </svg>
          <Check strokeWidth={3} className="auto-cobranca__ok" />
        </div>
      </div>
    </li>
  )
}

/** Ata: a reunião acabou e a folha com o combinado já está na mesa. */
function PecaAta({ item }: { item: Rotina }) {
  const t = useConteudo().automacoes.rodam.ata

  return (
    <li className="auto-peca auto-peca--ata">
      <TextoDaPeca item={item} />
      <div className="auto-ata" aria-hidden="true">
        <p className="auto-ata__fim">
          <VideoOff />
          {t.fim}
          <i />
        </p>
        <div className="auto-ata__folha">
          <p>{t.combinado}</p>
          <ul>
            {t.linhas.map((linha) => (
              <li key={linha}>
                <Estrela />
                {linha}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}

/** Contrato: cada dado do cadastro entra no lugar dele no texto. */
function PecaContrato({ item }: { item: Rotina }) {
  const t = useConteudo().automacoes.rodam.contrato

  return (
    <li className="auto-peca auto-peca--contrato">
      <TextoDaPeca item={item} />
      <div className="auto-contrato" aria-hidden="true">
        <div className="auto-contrato__dados">
          <p>{t.dados}</p>
          <ul>
            {t.campos.map((campo) => (
              <li key={campo}>
                <Check strokeWidth={3} />
                {campo}
              </li>
            ))}
          </ul>
        </div>
        <div className="auto-contrato__folha">
          <p>{item.t}</p>
          <p>
            {t.texto.split(/\{(\d)\}/).map((trecho, n) =>
              n % 2 === 0 ? (
                <Fragment key={n}>{trecho}</Fragment>
              ) : (
                <b key={n} style={{ "--i": Number(trecho) } as CSSProperties}>
                  {t.campos[Number(trecho)]}
                </b>
              ),
            )}
          </p>
        </div>
      </div>
    </li>
  )
}

/** Grupos de WhatsApp: muita conversa de um lado, uma mensagem só do outro. */
function PecaGrupos({ item }: { item: Rotina }) {
  const t = useConteudo().automacoes.rodam.grupos

  return (
    <li className="auto-peca auto-peca--grupos">
      <TextoDaPeca item={item} />
      <div className="auto-grupos" aria-hidden="true">
        <ul className="auto-grupos__conversa">
          {t.conversas.map((fala) => (
            <li key={fala.t}>
              <b>{fala.g}</b>
              {fala.t}
            </li>
          ))}
        </ul>
        <div className="auto-grupos__resumo">
          <p>
            <Estrela />
            {t.resumo}
          </p>
          <ul>
            {t.linhas.map((linha) => (
              <li key={linha.g}>
                <b>{linha.g}.</b> {linha.t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}

/** Memória da empresa: quem visita escolhe a pergunta e vê a resposta com o lugar de onde ela saiu. */
function PecaMemoria({ item }: { item: Rotina }) {
  const t = useConteudo().automacoes.rodam.memoria
  const [ativa, setAtiva] = useState(0)
  const atual = t.perguntas[ativa]

  return (
    <li className="auto-peca auto-peca--memoria">
      <TextoDaPeca item={item} />
      <div className="auto-memoria">
        <div className="auto-memoria__escolha" role="group" aria-label={t.escolha}>
          <p aria-hidden="true">{t.escolha}</p>
          {t.perguntas.map((pergunta, i) => (
            <button key={pergunta.p} type="button" aria-pressed={i === ativa} onClick={() => setAtiva(i)}>
              {pergunta.p}
            </button>
          ))}
        </div>
        {/* As três respostas ficam empilhadas no mesmo lugar: a peça não muda de altura na troca. */}
        <div className="auto-memoria__respostas" aria-hidden="true">
          {t.perguntas.map((pergunta, i) => (
            <div key={pergunta.p} className="auto-memoria__resposta" data-ativa={i === ativa ? "" : undefined}>
              <p>
                <Estrela />
                <span>{pergunta.r}</span>
              </p>
              <p className="auto-memoria__fontes">
                {t.achado}
                {pergunta.fontes.map((fonte) => (
                  <span key={fonte}>
                    <FileText />
                    {fonte}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {`${atual.r} ${t.achado}: ${atual.fontes.join(", ")}.`}
        </p>
      </div>
    </li>
  )
}

export function PaginaAutomacoes() {
  const t = useConteudo().automacoes
  const [cobranca, ata, contrato, grupos, memoria] = t.rodam.itens

  return (
    <Casca>
      <CapaOferta titulo={t.titulo} apoio={t.apoio} chamar={t.chamar} msg={t.msg} desenho={DESENHOS.automacoes}>
        <Seguir href="#sistemas" desce>
          {t.sistemas.titulo.replaceAll("**", "")}
        </Seguir>
      </CapaOferta>

      {/* O que já roda sozinho: cada rotina aparece como um pedaço da tela dela. */}
      <section className="faixa auto-rodam">
        <div className="coluna">
          <div className="auto-cabeca">
            <Titulo>{t.rodam.titulo}</Titulo>
            <p className="apoio">{t.rodam.apoio}</p>
          </div>
          <ul className="auto-rodam__grade">
            <PecaCobranca item={cobranca} />
            <PecaAta item={ata} />
            <PecaContrato item={contrato} />
            <PecaGrupos item={grupos} />
            <PecaMemoria item={memoria} />
          </ul>
          <p className="auto-rodam__legenda">{t.rodam.legenda}</p>
        </div>
      </section>

      {/* Sistemas no ar: o nome grande, o que faz e o ramo. */}
      <section id="sistemas" className="faixa chao auto-sistemas">
        <div className="coluna">
          <div className="auto-sistemas__cabeca">
            <div>
              <Titulo>{t.sistemas.titulo}</Titulo>
              <p className="apoio">{t.sistemas.apoio}</p>
            </div>
            <Image
              {...DESENHOS.montagem}
              alt=""
              sizes="(min-width: 1000px) 13.5rem, 15vw"
              className="auto-sistemas__desenho"
            />
          </div>
          <ul className="auto-sistemas__lista">
            {t.sistemas.itens.map((item) => (
              <li key={item.nome} className="auto-sistema">
                <Titulo como="h3" className="auto-sistema__nome">{`**${item.nome}**`}</Titulo>
                <p className="auto-sistema__d">{item.d}</p>
                <p className="auto-sistema__ramo">{item.ramo}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Como a gente trabalha: três afirmações, e o mascote da chave de pé no pedido final. */}
      <section className="faixa auto-principios">
        <div className="coluna auto-principios__grade">
          <Titulo>{t.principios.titulo}</Titulo>
          <ul className="auto-principios__lista">
            {t.principios.itens.map((frase) => (
              <li key={frase}>
                <Estrela />
                <Titulo como="p" className="auto-principios__frase">
                  {frase}
                </Titulo>
              </li>
            ))}
          </ul>
          <Image
            src="/images/ilustracoes/login.png"
            width={1200}
            height={985}
            alt=""
            sizes="(min-width: 1000px) 21rem, 38vw"
            className="auto-principios__desenho"
          />
        </div>
      </section>

      <Fecho titulo={t.fecho.titulo} texto={t.fecho.texto} chamar={t.fecho.chamar} msg={t.fecho.msg} />
    </Casca>
  )
}

export function PaginaConsultoria() {
  const t = useConteudo().consultoria

  return (
    <Casca>
      <CapaOferta titulo={t.titulo} apoio={t.apoio} chamar={t.chamar} msg={t.msg} desenho={DESENHOS.consultoria} />

      {/* A consultoria: o que a empresa leva da conversa, em três respostas. */}
      <section className="faixa chao consul-caminho">
        <div className="coluna consul-caminho__grade">
          <div className="consul-caminho__desenho" aria-hidden="true">
            <Image {...DESENHOS.conversa} alt="" sizes="(min-width: 1000px) 30rem, 26rem" />
          </div>
          <div>
            <Titulo>{t.consultoria.titulo}</Titulo>
            <p className="consul-caminho__recebe">{t.consultoria.recebe}</p>
            <ul className="consul-caminho__respostas">
              {t.consultoria.respostas.map((resposta, i) => (
                <li key={resposta} style={{ "--i": i } as CSSProperties}>
                  <Check aria-hidden="true" strokeWidth={3} />
                  {resposta}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* O treinamento: um programa por linha, com o público de cada um. */}
      <section className="faixa consul-treino">
        <div className="coluna">
          <div className="consul-cabeca">
            <Titulo>{t.treino.titulo}</Titulo>
            <p className="apoio">{t.treino.texto}</p>
          </div>
          <ul className="consul-treino__lista">
            {t.treino.programas.map((programa) => (
              <li key={programa.nome} className="consul-programa">
                <Titulo como="h3" className="consul-programa__nome">{`**${programa.nome}**`}</Titulo>
                <p className="consul-programa__publico">{programa.publico}</p>
              </li>
            ))}
          </ul>
          {/* A frase de quem ensina e a turma desenhada, de pé no pedido final. */}
          <div className="consul-treino__fim">
            <Titulo como="p" className="titulo--duas consul-treino__usa">
              {t.treino.usa}
            </Titulo>
            <Image
              src="/images/ilustracoes/treinamento.png"
              width={1200}
              height={765}
              alt=""
              sizes="(min-width: 1000px) 36rem, 30rem"
              className="consul-treino__desenho"
            />
          </div>
        </div>
      </section>

      <Fecho titulo={t.fecho.titulo} texto={t.fecho.texto} chamar={t.fecho.chamar} msg={t.fecho.msg} />
    </Casca>
  )
}

export function PaginaSobre() {
  const t = useConteudo().sobre
  const inicio = useConteudo().inicio
  const rotulos = t.fatos.rotulos
  // O endereço do rodapé, em três partes: a rua, o bairro e a cidade.
  const [rua, bairro, cidade] = CONTATO.endereco.split(" · ")
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rua}, ${bairro}, ${cidade}`)}`

  return (
    <Casca>
      <CapaOferta titulo={t.titulo} apoio={t.apoio} chamar={t.chamar} msg={t.msg} desenho={DESENHOS.mapa} />

      {/* A gente: o quadro é o lugar da foto da equipe. Até ela chegar, fica a dupla da marca. */}
      <section className="faixa sobre-gente">
        <div className="coluna sobre-gente__grade">
          <Titulo className="sobre-gente__frase">{`${t.fatos.desde} **${t.fatos.perto}**`}</Titulo>
          <div className="sobre-gente__quadro">
            <Image
              src="/images/formas/simbolo-azul.svg"
              width={734}
              height={691}
              alt=""
              className="sobre-gente__forma"
            />
            <Image
              src="/images/ilustracoes/mascotes-dupla.svg"
              width={896}
              height={677}
              alt=""
              className="sobre-gente__desenho"
            />
          </div>
        </div>
      </section>

      {/* O lugar: o endereço em letra de título e o cartão da empresa. */}
      <section className="faixa chao sobre-lugar">
        <div className="coluna sobre-lugar__grade">
          <div>
            <h2 className="sr-only">{t.fatos.titulo.replaceAll("**", "")}</h2>
            <address className="sobre-lugar__endereco">
              <Titulo como="p" className="sobre-lugar__rua">{`${rua}. **${bairro}, ${cidade}.**`}</Titulo>
            </address>
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="seguir sobre-lugar__mapa">
              <span>{t.fatos.mapa}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="sobre-lugar__cartao">
            <Image
              src="/images/formas/simbolo-azul.svg"
              width={734}
              height={691}
              alt=""
              className="sobre-lugar__simbolo"
            />
            <p className="sobre-lugar__empresa">
              {CONTATO.razaoSocial}
              <span>CNPJ {CONTATO.cnpj}</span>
            </p>
            <dl className="sobre-lugar__contatos">
              <div>
                <dt>{rotulos.whatsapp}</dt>
                <dd>
                  <a href={whatsappHref(t.msg)} target="_blank" rel="noopener noreferrer">
                    {CONTATO.whatsappEscrito}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{rotulos.email}</dt>
                <dd>
                  <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Como a gente trabalha: a noite da página, em quatro afirmações. */}
      <section className="faixa escuro sobre-principios" data-noite="profundo">
        <Estrela className="sobre-principios__estrela sobre-principios__estrela--a" />
        <Estrela className="sobre-principios__estrela sobre-principios__estrela--b" />
        <Estrela className="sobre-principios__estrela sobre-principios__estrela--c" />
        <div className="coluna">
          <Titulo>{t.principios.titulo}</Titulo>
          <ul className="sobre-principios__lista">
            {t.principios.itens.map((frase) => (
              <li key={frase}>
                <Estrela />
                <Titulo como="p" className="sobre-principios__frase">
                  {frase}
                </Titulo>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Perguntas titulo={t.perguntas.titulo} itens={[...inicio.perguntas.itens, ...t.perguntas.extras]} />
      <Fecho titulo={t.fecho.titulo} texto={t.fecho.texto} chamar={t.fecho.chamar} msg={t.fecho.msg} />
    </Casca>
  )
}
