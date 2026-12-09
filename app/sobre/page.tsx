import type { Metadata } from "next"

import { PaginaSobre } from "@/components/site/oferta-monta"

export const metadata: Metadata = {
  title: "Sobre a SPXia",
  description:
    "A SPXia é de Sinop, Mato Grosso. Coloca IA no atendimento e nas rotinas das empresas, mede o que entrega e continua por perto depois.",
  alternates: { canonical: "/sobre" },
}

export default function Page() {
  return <PaginaSobre />
}
