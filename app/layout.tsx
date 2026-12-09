import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { I18nProvider } from '@/lib/i18n/context'
import { AuthProvider } from '@/contexts/auth-context'
import { PREVIA } from '@/lib/site/contato'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const title = 'SPXia | Inteligência artificial que atende seu cliente na hora'
const description =
  'A SPXia, de Sinop/MT, coloca inteligência artificial para atender seus clientes no WhatsApp e no Instagram a qualquer hora e entregar a conversa pronta para a sua equipe.'

export const metadata: Metadata = {
  metadataBase: new URL('https://spx.ia.br'),
  title: {
    default: title,
    template: '%s | SPXia',
  },
  description,
  keywords: [
    'inteligência artificial',
    'IA para empresas',
    'IA de atendimento',
    'atendimento com IA',
    'CRM imobiliário',
    'IA para imobiliárias',
    'IA para incorporadoras',
    'automação de atendimento',
    'Chat SPX',
    'VoxIA',
    'consultoria em IA',
    'Mato Grosso',
    'SPXia',
    'Sinop',
  ],
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'SPXia',
    title,
    description,
    locale: 'pt_BR',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'SPXia: sua rotina pode ser mais simples.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.png'],
  },
  // O favicon vem de app/favicon.ico (16, 32 e 48 px), que o Next declara
  // sozinho. Não declarar o /icon.svg aqui: navegador que aceita favicon em SVG
  // passa a usá-lo em todos os tamanhos e o .ico deixa de valer.
  icons: {
    apple: '/apple-icon.png',
  },
  // A prévia fica fora dos buscadores.
  ...(PREVIA ? { robots: { index: false, follow: false } } : {}),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`font-sans antialiased ${inter.variable}`}
      >
        <I18nProvider>
          <AuthProvider>{children}</AuthProvider>
        </I18nProvider>
        {/* Microsoft Clarity (mapa de calor e gravação de sessão). O /admin e a demonstração de IA (o que o visitante
            escreve e o que a página monta com isso) mascaram o texto com data-clarity-mask.
            A prévia não grava sessão, para não misturar com os dados do site no ar. */}
        {!PREVIA && (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","yyrbdv6pib");`}
          </Script>
        )}
      </body>
    </html>
  )
}
