"use client"

import { Comeco, Fecho, Perguntas, Perto, Solucoes } from "@/components/site/blocos"
import { Casca } from "@/components/site/casca"
import { CenaVivaProvider } from "@/components/site/cena-viva"
import { Manha, Noite } from "@/components/site/inicio"
import { Prova } from "@/components/site/prova"
import { useConteudo } from "@/lib/site/conteudo"

export function PaginaInicio() {
  const t = useConteudo().inicio

  return (
    <CenaVivaProvider>
      <Casca noite>
        <Noite />
        <Manha />
        <Prova hora="09:30" />
        <Solucoes />
        <Comeco />
        <Perguntas hora="15:30" titulo={t.perguntas.titulo} itens={t.perguntas.itens} />
        <Perto />
        <Fecho
          comAgenda
          hora="18:00"
          titulo={t.fecho.titulo}
          texto={t.fecho.texto}
          textoCom={t.fecho.textoCom}
          chamar={t.fecho.chamar}
        />
      </Casca>
    </CenaVivaProvider>
  )
}
