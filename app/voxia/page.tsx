import type { Metadata } from "next"

import { PaginaVoxia } from "@/components/site/oferta-atende"

export const metadata: Metadata = {
  title: "VoxIA: a IA que liga e atende",
  description:
    "A VoxIA retorna o contato na hora, conversa por voz e agenda a visita.",
  alternates: { canonical: "/voxia" },
}

export default function Page() {
  return <PaginaVoxia />
}
