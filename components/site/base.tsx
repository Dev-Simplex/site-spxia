import { Fragment, type CSSProperties, type ReactNode } from "react"
import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"

import { WhatsAppIcon } from "@/components/icons/brand"
import { cn } from "@/lib/utils"
import { whatsappHref } from "@/lib/whatsapp"

interface ChamarProps {
  /** Mensagem que já vai escrita no WhatsApp, no assunto da dobra. */
  msg: string
  children: ReactNode
  pequeno?: boolean
  className?: string
}

/** O botão verde: abre o WhatsApp da SPXia com a mensagem pronta. É a ação do site. */
export function Chamar({ msg, children, pequeno, className }: ChamarProps) {
  return (
    <a
      href={whatsappHref(msg)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("chamar", pequeno && "chamar--p", className)}
    >
      <WhatsAppIcon />
      <span>{children}</span>
    </a>
  )
}

interface SeguirProps {
  href: string
  children: ReactNode
  /** Seta para baixo: o destino é uma dobra desta página. */
  desce?: boolean
  className?: string
}

/** Link de texto com seta, para o caminho secundário de cada dobra. */
export function Seguir({ href, children, desce, className }: SeguirProps) {
  const Seta = desce ? ArrowDown : ArrowRight
  return (
    <Link
      href={href}
      // O questionário é a página mais pesada do site: só carrega quando a pessoa clica.
      prefetch={href === "/diagnostico" ? false : undefined}
      className={cn("seguir", desce && "seguir--desce", className)}
    >
      <span>{children}</span>
      <Seta aria-hidden="true" />
    </Link>
  )
}

/** A estrela de quatro pontas da marca (contorno do kit oficial). */
export function Estrela({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 66 70" aria-hidden="true" fill="currentColor" className={className}>
      <path d="m32.7 69.61-7.04-20.15a14 14 0 0 0-7.8-7.09L.49 35.89c6.41-3.02 12.79-5.01 18.81-8.69a13 13 0 0 0 5.5-5.28c3.83-6.93 5.88-14.19 8.01-21.63 2.45 7.43 4.2 14.06 7.39 20.56a15 15 0 0 0 7.61 7.29L65.7 35.7l-16.79 6.24c-4.01 1.57-7.62 4.16-9.12 8.25Z" />
    </svg>
  )
}

interface TituloProps {
  /** O texto do título. O trecho entre ** e ** é o fecho em negrito. */
  children: string
  como?: "h1" | "h2" | "h3" | "p"
  className?: string
  id?: string
  /** O que vem antes da frase, dentro do mesmo título (a hora do amanhecer). */
  antes?: ReactNode
  /** O título pode citar a empresa do visitante: o gravador de sessão (Clarity) não lê o texto. */
  mascarar?: boolean
}

/**
 * Título no jeito da marca: frase leve com o fecho em negrito. Cada palavra do fecho vai num
 * quadro próprio, que já reserva a largura do negrito, para o peso crescer sem mexer no texto.
 */
export function Titulo({ children, como: Como = "h2", className, id, antes, mascarar }: TituloProps) {
  let ordem = 0
  const trechos = children.split("**")
  // Duas frases: o fecho em negrito começa na própria linha.
  const duas = trechos.length > 1 && /[.?!]\s*$/.test(trechos[0])
  return (
    <Como id={id} className={cn("titulo", duas && "titulo--duas", className)} data-clarity-mask={mascarar ? "true" : undefined}>
      {antes}
      {trechos.map((trecho, n) =>
        n % 2 === 0 ? (
          <Fragment key={n}>{trecho}</Fragment>
        ) : (
          <strong key={n}>
            {trecho.split(" ").map((palavra, k, todas) => (
              <Fragment key={k}>
                <span className="peso" data-palavra={palavra} style={{ "--i": ordem++ } as CSSProperties}>
                  <span>{palavra}</span>
                </span>
                {k < todas.length - 1 ? " " : null}
              </Fragment>
            ))}
          </strong>
        ),
      )}
    </Como>
  )
}
