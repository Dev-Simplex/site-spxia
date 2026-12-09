/**
 * Dados de contato e da empresa que o site mostra. O número do WhatsApp em si mora em
 * lib/whatsapp.ts; aqui fica a forma escrita e o resto.
 */
export const CONTATO = {
  whatsappEscrito: "(66) 99657-1379",
  email: "contato@simplexsolucoes.com.br",
  cidade: "Sinop · Mato Grosso",
  endereco: "Av. das Figueiras, 1646, sala 8 · Setor Comercial · Sinop/MT",
  razaoSocial: "SPX Inteligência e Desenvolvimento LTDA",
  cnpj: "68.387.997/0001-18",
} as const

/** Prévia: tira o site dos buscadores e desliga a medição de visitas e o envio do questionário. */
export const PREVIA = process.env.NEXT_PUBLIC_PREVIA === "1"
