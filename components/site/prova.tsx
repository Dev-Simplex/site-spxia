"use client"

import type { CSSProperties } from "react"

import { Estrela, Titulo } from "@/components/site/base"
import { useConteudo } from "@/lib/site/conteudo"
import { PROVA } from "@/lib/site/prova"

/** Em que casas do quadro ficam as conversas com erro: espalhadas, sempre nas mesmas. */
const ONDE_ERROU = [
  [3, 2],
  [17, 4],
  [9, 7],
  [20, 10],
  [5, 12],
  [13, 15],
  [1, 18],
  [16, 20],
  [11, 1],
  [7, 17],
] as const
const COLUNAS = 22

interface MedicaoProps {
  rotulo: string
  valor: string
}

/** A frase de uma medição: rótulo leve e o número em negrito, no mesmo tamanho. */
function Medicao({ rotulo, valor }: MedicaoProps) {
  return (
    <p className="medicao__frase">
      {rotulo} <strong>{valor}</strong>
    </p>
  )
}

/**
 * As medições da operação em produção, uma por desenho. Cada desenho mostra a grandeza com
 * as próprias unidades (uma estrela por conversa em dez, um ponto por conversa avaliada); o
 * número exato está na frase e mora em lib/site/prova.ts.
 *
 * @param hora A hora desta dobra no dia da página inicial; nas outras páginas não há relógio.
 */
export function Prova({ hora }: { hora?: string }) {
  const t = useConteudo().inicio.prova
  const linhas = Math.ceil(PROVA.conversasAvaliadas / COLUNAS)
  const sobra = COLUNAS * linhas - PROVA.conversasAvaliadas

  return (
    <section className="faixa chao prova" data-hora={hora}>
      <div className="coluna">
        <div className="prova__cabeca">
          <Titulo>{t.titulo}</Titulo>
          <p className="apoio">{t.apoio}</p>
        </div>

        <div className="prova__grade">
          <div className="medicao medicao--erros">
            <div
              className="pontos"
              aria-hidden="true"
              style={{ "--colunas": COLUNAS, "--linhas": linhas, "--sobra": sobra } as CSSProperties}
            >
              {ONDE_ERROU.slice(0, PROVA.conversasComErro).map(([coluna, linha]) => (
                <i key={`${coluna}-${linha}`} style={{ "--c": coluna, "--l": linha } as CSSProperties} />
              ))}
              {sobra > 0 && <b />}
            </div>
            <Medicao {...t.erros} />
          </div>

          <div className="medicao medicao--dez">
            <div className="dez" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <Estrela key={i} className={i < PROVA.iaPrimeiroEmDez ? undefined : "dez__vazia"} />
              ))}
            </div>
            <Medicao {...t.dez} />
          </div>

          <div className="medicao medicao--cem">
            <div
              className="pontos pontos--cem"
              aria-hidden="true"
              style={{ "--colunas": 10, "--linhas": 10, "--sobra": 100 - PROVA.passagensAprovadasEmCem } as CSSProperties}
            >
              <b />
            </div>
            <Medicao {...t.cem} />
          </div>

          <div className="medicao medicao--volume">
            <Medicao {...t.pessoas} />
            <Medicao {...t.passagens} />
          </div>
        </div>

        <p className="prova__nota">{t.nota}</p>
      </div>
    </section>
  )
}
