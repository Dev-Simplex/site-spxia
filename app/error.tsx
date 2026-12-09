"use client"

import { Seguir } from "@/components/site/base"
import { CapaOferta, DESENHOS } from "@/components/site/blocos"
import { Casca } from "@/components/site/casca"
import { useConteudo } from "@/lib/site/conteudo"
import { useI18n } from "@/lib/i18n/context"

const copy = {
  pt: {
    title: "Algo **deu errado.**",
    desc: "Tente de novo ou chame a gente no WhatsApp se o problema continuar.",
    home: "Voltar ao início",
    retry: "Tentar de novo",
  },
  en: {
    title: "Something **went wrong.**",
    desc: "Try again, or message us on WhatsApp if the problem continues.",
    home: "Back to home",
    retry: "Try again",
  },
}

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { locale } = useI18n()
  const c = copy[locale]
  const comum = useConteudo().comum

  return (
    <Casca>
      <CapaOferta titulo={c.title} apoio={c.desc} chamar={comum.chamar} msg={comum.msgPadrao} desenho={DESENHOS.erro}>
        <button type="button" onClick={reset} className="seguir">
          <span>{c.retry}</span>
        </button>
        <Seguir href="/">{c.home}</Seguir>
      </CapaOferta>
    </Casca>
  )
}
