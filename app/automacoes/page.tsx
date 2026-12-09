import type { Metadata } from "next"

import { PaginaAutomacoes } from "@/components/site/oferta-monta"

export const metadata: Metadata = {
  title: "Automações e sistemas sob medida",
  description:
    "A SPXia automatiza o que a sua equipe repete todo dia e constrói o sistema que a sua operação pede, ligado ao que você já usa.",
  alternates: { canonical: "/automacoes" },
}

export default function Page() {
  return <PaginaAutomacoes />
}
