"use client"

import { Seguir } from "@/components/site/base"
import { CapaOferta, DESENHOS } from "@/components/site/blocos"
import { Casca } from "@/components/site/casca"
import { useConteudo } from "@/lib/site/conteudo"
import { useI18n } from "@/lib/i18n/context"

const copy = {
  pt: {
    title: "Esta página **não existe.**",
    desc: "O endereço mudou ou nunca existiu.",
    home: "Voltar ao início",
  },
  en: {
    title: "This page **doesn’t exist.**",
    desc: "The address changed or never existed.",
    home: "Back to home",
  },
}

export default function NotFound() {
  const { locale } = useI18n()
  const c = copy[locale]
  const comum = useConteudo().comum

  return (
    <Casca>
      <CapaOferta
        titulo={c.title}
        apoio={c.desc}
        chamar={comum.chamar}
        msg={comum.msgPadrao}
        desenho={DESENHOS.perdido}
        noite
      >
        <Seguir href="/">{c.home}</Seguir>
      </CapaOferta>
    </Casca>
  )
}
