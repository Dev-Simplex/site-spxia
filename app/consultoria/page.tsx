import type { Metadata } from "next"

import { PaginaConsultoria } from "@/components/site/oferta-monta"

export const metadata: Metadata = {
  title: "Consultoria e treinamento em IA",
  description:
    "Consultoria para decidir onde a IA entra primeiro e treinamento para a sua equipe ficar à vontade com ela.",
  alternates: { canonical: "/consultoria" },
}

export default function Page() {
  return <PaginaConsultoria />
}
