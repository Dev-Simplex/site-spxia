import type { Metadata } from "next"

import { PaginaChat } from "@/components/site/oferta-atende"

export const metadata: Metadata = {
  title: "Chat SPX: atendimento com IA no WhatsApp e no Instagram",
  description:
    "O Chat SPX atende seu cliente na hora, a qualquer hora, no WhatsApp e no Instagram, e passa a conversa para a pessoa certa com o resumo.",
  alternates: { canonical: "/chat-spx" },
}

export default function Page() {
  return <PaginaChat />
}
