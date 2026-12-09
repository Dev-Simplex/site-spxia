'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n/context'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlertCircle, Loader2 } from 'lucide-react'
import ReCAPTCHA from 'react-google-recaptcha'

import { Casca } from '@/components/site/casca'
import { Chamar, Seguir } from '@/components/site/base'
import { PREVIA } from '@/lib/site/contato'
import { cn } from '@/lib/utils'
import { whatsappHref } from '@/lib/whatsapp'

import { questionCopy } from './perguntas'

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
/** Na prévia a verificação fica desligada: a chave do site publicado não vale em outro endereço. */
const pedeCaptcha = Boolean(RECAPTCHA_SITE_KEY) && !PREVIA
if (!RECAPTCHA_SITE_KEY) {
  console.warn(
    'NEXT_PUBLIC_RECAPTCHA_SITE_KEY não configurada; o formulário do Diagnóstico não carregará o reCAPTCHA',
  )
}

// Uma tela só: contato, três perguntas opcionais e o captcha. O resto do
// diagnóstico acontece na conversa de 30 minutos.
type Step = 'form' | 'sending' | 'success' | 'error'

const fieldClass =
  'block min-h-12 w-full rounded-2xl border border-[#c4cdf0] bg-white px-4 py-3 text-base text-tinta transition-colors placeholder:text-tinta-2 hover:border-pulso'

const labelClass = 'mb-2 block text-base font-semibold text-tinta'

const linkClass = 'font-semibold text-pulso underline'

const copy = {
  "pt": {
    "home": "Voltar ao site",
    "homeAria": "Voltar para a página inicial da SPXia",
    "start": "Para",
    "startEm": "começar",
    "intro": "Deixe seu contato. Se quiser, adiante um pouco da sua rotina.",
    "direct": "Prefere conversar direto?",
    "directSubject": "Quero conversar com a SPXia",
    "name": "Seu nome",
    "fullName": "Nome completo",
    "email": "E-mail",
    "emailPlaceholder": "seu@email.com",
    "company": "Nome da empresa",
    "companyPlaceholder": "Empresa LTDA",
    "optional": "Se quiser, adiante um pouco (opcional)",
    "cancel": "Cancelar",
    "send": "Enviar",
    "verify": "Faça a verificação para enviar.",
    "unavailable": "A verificação está indisponível; tente novamente mais tarde.",
    "sending": "Enviando…",
    "saving": "Estamos enviando seu contato.",
    "received": "Recebemos",
    "receivedEm": "seu contato.",
    "success": "Vamos chamar você no WhatsApp ou por e-mail para marcar a conversa de 30 minutos.",
    "stepReceived": "Contato recebido",
    "stepCall": "Chamamos você",
    "stepTalk": "Conversa de 30 minutos",
    "error": "Não conseguimos enviar",
    "errorDesc": "Tente novamente em instantes; o que você escreveu continua aqui.",
    "retry": "Tentar novamente",
    "privacy": "SPXia · Seus dados são usados apenas para este diagnóstico."
  },
  "en": {
    "home": "Back to the site",
    "homeAria": "Back to the SPXia home page",
    "start": "Let’s",
    "startEm": "get started",
    "intro": "Leave your contact details. If you like, tell us a bit about your routine.",
    "direct": "Rather talk to us directly?",
    "directSubject": "I'd like to talk to SPXia",
    "name": "Your name",
    "fullName": "Full name",
    "email": "Email",
    "emailPlaceholder": "you@email.com",
    "company": "Company name",
    "companyPlaceholder": "Company Ltd.",
    "optional": "If you like, tell us a bit more (optional)",
    "cancel": "Cancel",
    "send": "Send",
    "verify": "Complete the verification to send.",
    "unavailable": "Verification is unavailable; please try again later.",
    "sending": "Sending…",
    "saving": "We’re sending your details.",
    "received": "We got",
    "receivedEm": "your details.",
    "success": "We’ll reach out on WhatsApp or by email to book the 30-minute conversation.",
    "stepReceived": "Details received",
    "stepCall": "We reach out",
    "stepTalk": "30-minute conversation",
    "error": "We couldn’t send it",
    "errorDesc": "Please try again in a moment; what you wrote is still here.",
    "retry": "Try again",
    "privacy": "SPXia · Your data is used only for this diagnosis."
  }
}

export default function DiagnosticoPage() {
  const { locale, t } = useI18n()
  const c = copy[locale]
  const questions = questionCopy[locale]
  const reduceMotion = useReducedMotion()
  const stepMotion = {
    initial: reduceMotion ? false as const : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduceMotion ? 0 : -16 },
    transition: { duration: reduceMotion ? 0 : 0.35 },
  }
  const [step, setStep] = useState<Step>('form')
  const [errorMsg, setErrorMsg] = useState('')
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [answers, setAnswers] = useState<Record<string, string>>({})

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (pedeCaptcha && !captchaToken) {
      setErrorMsg(c.verify)
      return
    }

    setStep('sending')
    setErrorMsg('')

    // Na prévia não existe rota para gravar: mostra a tela final sem enviar nada.
    if (PREVIA) {
      setStep('success')
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      return
    }

    // Vai para a planilha Google pela rota /api/diagnostico.
    const sent = await fetch('/api/diagnostico', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        whatsapp: whatsapp.replace(/\D/g, ''),
        companyName,
        answers,
        locale,
        captchaToken,
      }),
    })
      .then((res) => res.ok)
      .catch(() => false)

    setStep(sent ? 'success' : 'error')
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <Casca>
      <section className="pt-[clamp(2.5rem,6vw,5rem)]">
        <div className="coluna">
          {step === 'success' ? (
            <h1 className="titulo titulo--oferta max-w-[18ch]">
              {c.received} <strong>{c.receivedEm}</strong>
            </h1>
          ) : (
            <>
              <h1 className="titulo titulo--oferta max-w-[18ch]">
                {c.start} <strong>{c.startEm}</strong>
              </h1>
              <p className="apoio mt-6">{c.intro}</p>
            </>
          )}
        </div>
      </section>

      <section className="pb-[clamp(4.5rem,9vw,8.5rem)] pt-[clamp(2.5rem,5vw,4rem)]">
        <div className="coluna grid items-start gap-14 lg:grid-cols-[minmax(0,46rem)_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {step === 'form' && (
                <motion.div key="form" {...stepMotion}>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="diag-nome" className={labelClass}>
                          {c.name} *
                        </label>
                        <input
                          id="diag-nome"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          placeholder={c.fullName}
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="diag-whatsapp" className={labelClass}>
                          WhatsApp *
                        </label>
                        <input
                          id="diag-whatsapp"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          required
                          placeholder="(00) 00000-0000"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="diag-email" className={labelClass}>
                          {c.email} *
                        </label>
                        <input
                          id="diag-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          placeholder={c.emailPlaceholder}
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="diag-empresa" className={labelClass}>
                          {c.company} *
                        </label>
                        <input
                          id="diag-empresa"
                          autoComplete="organization"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          required
                          placeholder={c.companyPlaceholder}
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div role="group" aria-labelledby="diag-opcional" className="space-y-5 border-t border-fio pt-6">
                      <p id="diag-opcional" className="text-base font-semibold text-tinta">
                        {c.optional}
                      </p>
                      {questions.map((q) => (
                        <div key={q.id}>
                          <label htmlFor={`diag-${q.id}`} className={labelClass}>
                            {q.label}
                          </label>
                          <textarea
                            id={`diag-${q.id}`}
                            value={answers[q.id] ?? ''}
                            onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                            placeholder={q.placeholder}
                            rows={3}
                            className={cn(fieldClass, 'resize-y')}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      {PREVIA ? null : RECAPTCHA_SITE_KEY ? (
                        <ReCAPTCHA
                          sitekey={RECAPTCHA_SITE_KEY}
                          onChange={(token) => {
                            setCaptchaToken(token)
                            setErrorMsg('')
                          }}
                          onExpired={() => setCaptchaToken(null)}
                          theme="light"
                        />
                      ) : (
                        <Banner>{c.unavailable}</Banner>
                      )}
                    </div>

                    {errorMsg && <Banner>{errorMsg}</Banner>}

                    <div className="flex flex-col-reverse gap-4 border-t border-fio pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <Link href="/" className="seguir">
                        {c.cancel}
                      </Link>
                      <button
                        type="submit"
                        disabled={pedeCaptcha && !captchaToken}
                        className="inline-flex min-h-14 items-center justify-center rounded-full bg-pulso px-9 text-[1.0625rem] font-bold text-white transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-chao disabled:text-tinta-2 disabled:hover:translate-y-0"
                      >
                        {c.send}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 'sending' && (
                <motion.div
                  key="sending"
                  {...stepMotion}
                  role="status"
                  className="rounded-[1.75rem] bg-chao p-8"
                >
                  <Loader2
                    aria-hidden="true"
                    className="size-8 animate-spin text-pulso motion-reduce:animate-none"
                  />
                  <h2 className="mt-5 text-3xl font-bold tracking-tight text-tinta">{c.sending}</h2>
                  <p className="mt-2 text-base text-tinta-2">{c.saving}</p>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div key="success" {...stepMotion}>
                  <p className="apoio text-tinta">{c.success}</p>

                  <ol className="mt-8 grid gap-3 sm:grid-cols-3">
                    <SuccessStep n={1} state="done" label={c.stepReceived} />
                    <SuccessStep n={2} state="active" label={c.stepCall} />
                    <SuccessStep n={3} state="idle" label={c.stepTalk} />
                  </ol>

                  <div className="mt-8">
                    <Seguir href="/">{c.home}</Seguir>
                  </div>

                </motion.div>
              )}

              {step === 'error' && (
                <motion.div
                  key="error"
                  {...stepMotion}
                  role="alert"
                  className="rounded-[1.75rem] bg-chao p-8"
                >
                  <h2 className="text-3xl font-bold tracking-tight text-tinta">{c.error}</h2>
                  <p className="mt-2 max-w-lg text-base text-tinta-2">{c.errorDesc}</p>
                  <button
                    type="button"
                    className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-pulso px-8 text-base font-bold text-white"
                    onClick={() => {
                      // O captcha é de uso único: o formulário volta com um novo.
                      setStep('form')
                      setCaptchaToken(null)
                      setErrorMsg('')
                    }}
                  >
                    {c.retry}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-8 text-sm text-tinta-2">{c.privacy}</p>
          </div>

          <aside className="rounded-[1.75rem] bg-chao p-7">
            <h2 className="text-2xl font-bold tracking-tight text-tinta">{c.direct}</h2>
            <div className="mt-5 flex flex-col items-start gap-3">
              <Chamar msg={t.contato.whatsappText}>{t.contato.whatsapp}</Chamar>
              <a
                href={`mailto:${t.contato.email}?subject=${encodeURIComponent(c.directSubject)}`}
                className={cn(linkClass, 'inline-flex min-h-11 items-center [overflow-wrap:anywhere]')}
              >
                {t.contato.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </Casca>
  )
}

function Banner({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl bg-chao px-4 py-3 text-base text-tinta"
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

function SuccessStep({
  n,
  state,
  label,
}: {
  n: number
  state: 'done' | 'active' | 'idle'
  label: string
}) {
  return (
    <li
      className={cn(
        'flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-base',
        state === 'done' && 'border-fio bg-white text-tinta',
        state === 'active' && 'border-pulso bg-white font-semibold text-tinta',
        state === 'idle' && 'border-fio text-tinta-2',
      )}
    >
      <span
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums',
          state === 'idle' ? 'border border-fio text-tinta-2' : 'bg-pulso text-white',
        )}
      >
        {n}
      </span>
      {label}
    </li>
  )
}
