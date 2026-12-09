"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"

import { WhatsAppIcon } from "@/components/icons/brand"
import { preencher, useConteudo } from "@/lib/site/conteudo"
import { useI18n } from "@/lib/i18n/context"
import { cn } from "@/lib/utils"
import { whatsappHref } from "@/lib/whatsapp"

const QUANTOS_DIAS = 5
const HORARIOS = ["09:00", "10:30", "14:00", "15:30", "16:00", "17:30"]
const MINUTO = 60_000
// O pedido precisa de tempo para alguém confirmar.
const ANTECEDENCIA = 60 * MINUTO

// Dia e hora saem do relógio de quem visita, depois da hidratação (no servidor o valor é null),
// e andam de minuto em minuto.
const assinarMinuto = (avisar: () => void) => {
  const id = setInterval(avisar, MINUTO)
  return () => clearInterval(id)
}
const agoraNoCliente = () => Math.floor(Date.now() / MINUTO) * MINUTO
const agoraNoServidor = () => null

function inicioDoHorario(dia: Date, horario: string) {
  const [horas, minutos] = horario.split(":").map(Number)
  return new Date(dia).setHours(horas, minutos, 0, 0)
}

const jaPassou = (dia: Date, horario: string, agora: number) => inicioDoHorario(dia, horario) < agora + ANTECEDENCIA

/** Dias úteis a partir de hoje; hoje só entra se ainda sobra horário. */
function diasDisponiveis(agora: number) {
  const dias: Date[] = []
  const data = new Date(agora)
  data.setHours(0, 0, 0, 0)
  while (dias.length < QUANTOS_DIAS) {
    const diaDaSemana = data.getDay()
    const util = diaDaSemana !== 0 && diaDaSemana !== 6
    if (util && HORARIOS.some((horario) => !jaPassou(data, horario, agora))) dias.push(new Date(data))
    data.setDate(data.getDate() + 1)
  }
  return dias
}

/**
 * Dia e horário para o diagnóstico gratuito. Não há agenda online: a escolha vira uma
 * mensagem pronta no WhatsApp, e a confirmação acontece por lá.
 */
export function Agenda({ className }: { className?: string }) {
  const t = useConteudo().agenda
  const { t: dicionario } = useI18n()
  const agora = useSyncExternalStore(assinarMinuto, agoraNoCliente, agoraNoServidor)
  const [diaEscolhido, setDiaEscolhido] = useState<number | null>(null)
  const [horarioEscolhido, setHorarioEscolhido] = useState<string | null>(null)

  const dias = agora === null ? [] : diasDisponiveis(agora)
  // Nada vem marcado: o dia é escolha de quem visita. Se o dia escolhido saiu da lista
  // (os horários de hoje acabaram), a escolha se desfaz.
  const dia = dias.find((data) => data.getTime() === diaEscolhido)
  const hoje = agora === null ? null : new Date(agora).setHours(0, 0, 0, 0)
  const aberto = (horario: string) => agora !== null && (dia === undefined || !jaPassou(dia, horario, agora))
  const horario = horarioEscolhido && aberto(horarioEscolhido) ? horarioEscolhido : null
  const quando =
    dia && dia.toLocaleDateString(dicionario.lang, { weekday: "long", day: "2-digit", month: "2-digit" })
  const pronto = Boolean(quando && horario)

  return (
    <div className={cn("agenda", className)}>
      <h3>{t.titulo}</h3>
      <p className="agenda__meta">{t.meta}</p>

      <fieldset className="mt-6">
        <legend>{t.legendaDia}</legend>
        <div className="grid grid-cols-5 gap-2">
          {dias.length === 0
            ? Array.from({ length: QUANTOS_DIAS }, (_, i) => <span key={i} className="opcao opacity-40" />)
            : dias.map((data) => {
                const chave = data.getTime()
                return (
                  <label key={chave} className="opcao">
                    <input
                      type="radio"
                      name="agenda-dia"
                      className="sr-only"
                      checked={dia?.getTime() === chave}
                      onChange={() => setDiaEscolhido(chave)}
                    />
                    <small>{chave === hoje ? t.hoje : t.dias[data.getDay()]}</small>
                    <span className="text-xl">{data.getDate()}</span>
                  </label>
                )
              })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend>{t.legendaHora}</legend>
        <div className="grid grid-cols-3 gap-2">
          {HORARIOS.map((opcao) => (
            <label key={opcao} className="opcao">
              <input
                type="radio"
                name="agenda-horario"
                className="sr-only"
                disabled={!aberto(opcao)}
                checked={horario === opcao}
                onChange={() => setHorarioEscolhido(opcao)}
              />
              <span>{opcao}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <a
        href={pronto ? whatsappHref(preencher(t.pedido, { quando: quando as string, hora: horario as string })) : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!pronto}
        role={pronto ? undefined : "link"}
        className={cn("chamar mt-6 w-full", !pronto && "chamar--espera")}
      >
        <WhatsAppIcon />
        <span>{pronto ? t.confirmar : t.escolha}</span>
      </a>
      <p className="agenda__nota">{t.nota}</p>

      <Link href="/diagnostico" prefetch={false} className="seguir mt-1">
        {t.questionario}
      </Link>
    </div>
  )
}
