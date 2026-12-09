"use client"

import { useI18n } from "@/lib/i18n/context"
import pt, { type Conteudo } from "./conteudo.pt"
import en from "./conteudo.en"

const conteudos: Record<"pt" | "en", Conteudo> = { pt, en }

/** Texto do site de vendas no idioma escolhido pelo visitante. */
export function useConteudo(): Conteudo {
  const { locale } = useI18n()
  return conteudos[locale]
}

/** Troca {chave} pelos valores: preencher("Senha {n}", { n: "2304" }) → "Senha 2304". */
export function preencher(texto: string, valores: Record<string, string>) {
  return texto.replace(/\{(\w+)\}/g, (inteiro, chave: string) => valores[chave] ?? inteiro)
}

export type { Conteudo }
