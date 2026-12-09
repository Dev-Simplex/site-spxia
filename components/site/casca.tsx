"use client"

import { Children, Suspense, useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { WhatsAppIcon } from "@/components/icons/brand"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Logo } from "@/components/logo"
import { Chamar, Estrela, Titulo } from "@/components/site/base"
import { useI18n } from "@/lib/i18n/context"
import { CONTATO } from "@/lib/site/contato"
import { useConteudo } from "@/lib/site/conteudo"
import { acompanharDia, escreverHora } from "@/lib/site/dia"
import { aquecerTitulos } from "@/lib/site/pesos"
import { whatsappHref } from "@/lib/whatsapp"

// Altura do cabeçalho em que se decide a cor dele.
const LINHA = 36

/**
 * O relógio da página inicial: a rolagem é o dia, das 23:04 da abertura às 23:04 do rodapé
 * (as horas de cada dobra estão em lib/site/dia.ts). Escreve direto no texto, e só quando o
 * minuto muda, sem redesenhar o cabeçalho.
 */
function Relogio() {
  const hora = useRef<HTMLSpanElement>(null)
  const { locale } = useI18n()

  useEffect(() => {
    const mostrador = hora.current
    if (!mostrador) return
    let escrito = mostrador.textContent
    return acompanharDia({
      passo(minutos) {
        const agora = escreverHora(minutos, locale)
        if (agora === escrito) return
        escrito = agora
        mostrador.textContent = agora
      },
    })
  }, [locale])

  return (
    <span ref={hora} className="relogio" aria-hidden="true">
      {escreverHora(0, locale)}
    </span>
  )
}

function Cabecalho({ noite }: { noite: boolean }) {
  const t = useConteudo().comum
  const caminho = usePathname()
  const [aberto, setAberto] = useState(false)
  const [tom, setTom] = useState<"noite" | "dia">(noite ? "noite" : "dia")
  // Sobre que fundo escuro o cabeçalho está: o céu (cor que o céu escreve em --ceu-alto) ou o Azul Profundo do rodapé.
  const [fundo, setFundo] = useState("")
  const [rolou, setRolou] = useState(false)
  const fechar = useRef<HTMLButtonElement>(null)

  // O menu fecha ao trocar de página. A folha segura a rolagem por CSS (overscroll-behavior), sem travar a raiz.
  useEffect(() => setAberto(false), [caminho])
  useEffect(() => {
    if (!aberto) return
    fechar.current?.focus({ preventScroll: true })
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAberto(false)
    }
    window.addEventListener("keydown", aoTeclar)
    return () => window.removeEventListener("keydown", aoTeclar)
  }, [aberto])

  // O cabeçalho é branco sobre a noite e azul sobre o dia: a cor acompanha o que está por baixo.
  // Roda depois de todos os passos do quadro, porque é o céu que diz quando a noite clareou.
  useEffect(() => {
    let zonas: { no: HTMLElement; topo: number; fundo: number }[] = []
    return acompanharDia({
      medir() {
        zonas = [...document.querySelectorAll<HTMLElement>("[data-noite]")].map((no) => {
          const caixa = no.getBoundingClientRect()
          return { no, topo: caixa.top + window.scrollY, fundo: caixa.bottom + window.scrollY }
        })
      },
      depois(_minutos, rolagem) {
        const linha = rolagem + LINHA
        const zona = zonas.find((cada) => cada.topo <= linha && cada.fundo > linha && !cada.no.hasAttribute("data-claro"))
        setTom(zona ? "noite" : "dia")
        setFundo(zona?.no.dataset.noite ?? "")
        setRolou(rolagem > 8)
      },
    })
  }, [caminho])

  return (
    <header className="cabecalho" data-tom={tom} data-fundo={fundo || undefined} data-rolou={rolou ? "" : undefined}>
      <div className="coluna cabecalho__dentro">
        <Link href="/" aria-label={t.inicio} className="cabecalho__marca">
          <Logo tone="color" height={30} className="cabecalho__logo--dia" />
          <Logo tone="white" height={30} className="cabecalho__logo--noite" />
          {noite && <Relogio />}
        </Link>

        <nav aria-label={t.navegacao} className="cabecalho__nav">
          {t.nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={caminho === item.href ? "page" : undefined}>
              {item.curto ?? item.rotulo}
            </Link>
          ))}
        </nav>

        <div className="cabecalho__fim">
          <Chamar pequeno msg={t.msgPadrao} className="cabecalho__chamar">
            <span className="max-sm:hidden">{t.chamar}</span>
            <span className="sm:hidden">{t.chamarCurto}</span>
          </Chamar>
          <button
            type="button"
            onClick={() => setAberto(true)}
            aria-expanded={aberto}
            aria-controls="menu-do-site"
            aria-label={t.menu}
            className="cabecalho__menu"
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>

      {/* A folha do menu já nasce montada e escondida: abrir é só mostrar, sem custo no toque. */}
      <div id="menu-do-site" hidden={!aberto} className="menu-folha" role="dialog" aria-modal="true" aria-label={t.menu}>
        <div className="menu-folha__topo">
          <Logo tone="white" height={30} />
          <button
            ref={fechar}
            type="button"
            onClick={() => setAberto(false)}
            aria-label={t.fechar}
            className="cabecalho__menu"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label={t.navegacao}>
          {t.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              // Sem pré-carregar ao abrir: o toque no menu não divide a vez com cinco páginas chegando.
              prefetch={false}
              onClick={() => setAberto(false)}
              aria-current={caminho === item.href ? "page" : undefined}
            >
              {item.rotulo}
            </Link>
          ))}
        </nav>
        <Chamar msg={t.msgPadrao}>{t.chamar}</Chamar>
        <Link href="/diagnostico" prefetch={false} className="seguir mt-3 !text-white">
          {t.rodape.diagnostico}
        </Link>
        <div className="mt-6 w-fit">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}

function Rodape() {
  const t = useConteudo().comum
  const empresa = [
    { href: "/sobre", rotulo: t.nav[4].rotulo },
    { href: "/diagnostico", rotulo: t.rodape.diagnostico },
    { href: "/login", rotulo: t.rodape.areaCliente },
    { href: "/privacidade", rotulo: t.rodape.privacidade },
    { href: "/termos", rotulo: t.rodape.termos },
  ]

  return (
    <footer className="rodape" data-noite="profundo">
      <div className="coluna">
        {/* O dia termina como começou: de noite, com a assinatura da marca. */}
        <div className="rodape__alto">
          <Titulo como="p" className="rodape__assinatura">
            {t.rodape.assinatura}
          </Titulo>
          <Estrela className="rodape__estrela rodape__estrela--a" />
          <Estrela className="rodape__estrela rodape__estrela--b" />
          <Estrela className="rodape__estrela rodape__estrela--c" />
        </div>

        <div className="rodape__grade">
          <div>
            <Logo tone="white" height={34} />
            <p className="rodape__sobre">{t.rodape.sobre}</p>
          </div>

          <nav aria-label={t.rodape.ofertas}>
            <h2>{t.rodape.ofertas}</h2>
            <ul>
              {t.nav.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false}>
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.rodape.empresa}>
            <h2>{t.rodape.empresa}</h2>
            <ul>
              {empresa.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false}>
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>{t.rodape.contato}</h2>
            <ul>
              <li>
                <a href={whatsappHref(t.msgPadrao)} target="_blank" rel="noopener noreferrer" className="gap-2 tabular-nums">
                  <WhatsAppIcon className="size-5" />
                  {CONTATO.whatsappEscrito}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTATO.email}`} className="[overflow-wrap:anywhere]">
                  {CONTATO.email}
                </a>
              </li>
            </ul>
            <address>{CONTATO.endereco}</address>
          </div>
        </div>

        <div className="rodape__base">
          <p>
            {t.rodape.direitos} · {CONTATO.razaoSocial} · CNPJ {CONTATO.cnpj}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  )
}

interface CascaProps {
  children: ReactNode
  /** A página abre numa dobra noturna (a inicial): o cabeçalho nasce branco e ganha o relógio. */
  noite?: boolean
}

/** A casca de toda página do site de vendas: cabeçalho, conteúdo e rodapé. */
export function Casca({ children, noite = false }: CascaProps) {
  const t = useConteudo().comum
  const caminho = usePathname()
  useEffect(() => aquecerTitulos(), [caminho])

  return (
    <div className="mundo min-h-screen">
      <a href="#conteudo" className="pular">
        {t.pular}
      </a>
      <Cabecalho noite={noite} />
      {/* A primeira dobra chega pronta no HTML e pinta junto com o cabeçalho: embrulhada numa fronteira, o React a
          mandaria escondida, para entrar por script. As seguintes têm cada uma a sua fronteira, e o navegador as
          ativa aos poucos, sem travar o primeiro segundo. */}
      <main id="conteudo">
        {Children.map(children, (dobra, ordem) => (ordem === 0 ? dobra : <Suspense>{dobra}</Suspense>))}
      </main>
      <Suspense>
        <Rodape />
      </Suspense>
    </div>
  )
}

export { Rodape }
