import type { Metadata } from 'next'
import { Poppins, Cormorant_Garamond } from 'next/font/google'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import '@/styles/globals.css'
import { routing, type AppLocale } from '@/i18n/routing'
import { SiteShell }        from '@/components/layout/SiteShell'
import { JsonLd }            from '@/components/ui/JsonLd'
import { SITE_URL }          from '@/lib/site'
import { GoogleTagManager, GoogleTagManagerNoScript } from '@/components/ui/GoogleTagManager'
import { ConsentDefault } from '@/components/ui/ConsentDefault'
import {
  organizationSchema,
  websiteSchema,
  directorSchema,
} from '@/lib/schema'

// ── Fonts ─────────────────────────────────────────────────────────────────────
const poppins = Poppins({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display:  'swap',
})

const cormorant = Cormorant_Garamond({
  subsets:  ['latin'],
  weight:   ['300', '400', '500'],
  style:    ['normal', 'italic'],
  variable: '--font-cormorant',
  display:  'swap',
})

// Mapeia o locale do next-intl para o formato esperado pelo OpenGraph.
const OG_LOCALE: Record<AppLocale, string> = {
  'pt-BR': 'pt_BR',
  en:      'en_US',
  es:      'es_419',
}

// Título usado por páginas que não declaram o próprio. Factual, sem
// superlativo (Res. CFM nº 2.336/2023). O da home vem de messages/*.json.
const TITULO_PADRAO: Record<AppLocale, string> = {
  'pt-BR': 'NU.V.E.M Medicina · Gastroenterologia e Motilidade Digestiva em Belo Horizonte',
  en:      'NU.V.E.M Medicina · Gastroenterology and Digestive Motility in Belo Horizonte, Brazil',
  es:      'NU.V.E.M Medicina · Gastroenterología y Motilidad Digestiva en Belo Horizonte, Brasil',
}

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

// ── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const ogLocale = OG_LOCALE[locale as AppLocale] ?? OG_LOCALE['pt-BR']

  return {
    title: {
      default:  TITULO_PADRAO[locale as AppLocale] ?? TITULO_PADRAO['pt-BR'],
      template: '%s | NU.V.E.M Medicina',
    },
    description:
      'Clínica de gastroenterologia e motilidade digestiva: manometria, testes respiratórios (SIBO/H. pylori), fisioterapia pélvica e ensino médico. Gestão certificada pela norma ISO 9001. Santa Efigênia, Belo Horizonte, MG.',
    keywords: [
      'gastroenterologia belo horizonte', 'manometria esofágica BH', 'teste respiratório SIBO BH',
      'fisioterapia pélvica belo horizonte', 'halitose diagnóstico BH', 'ISO 9001 clínica BH',
      'nuvem medicina', 'Dra Vera Ângelo', 'H pylori teste respiratório', 'pHmetria esofágica',
      'SIBO tratamento belo horizonte', 'intolerância lactose teste', 'clínica gastro BH',
    ],
    authors:      [{ name: 'NU.V.E.M Medicina', url: SITE_URL }],
    creator:      'NU.V.E.M Medicina',
    publisher:    'NU.V.E.M Medicina',
    category:     'health',
    metadataBase:  new URL(SITE_URL),
    // Atenção: NÃO declarar `alternates.canonical` aqui. Metadados do layout são
    // herdados por toda página que não os sobrescreve, e um canonical fixo faria
    // o site inteiro se declarar duplicata da home. Cada página define o seu.
    openGraph: {
      type:        'website',
      locale:      ogLocale,
      // Sem `url` aqui: cada página declara a própria (ver src/lib/metadata.ts).
      // Uma URL fixa no layout faria toda página herdar a URL da home.
      siteName:    'NU.V.E.M Medicina',
      title:       'NU.V.E.M Medicina · Gastroenterologia e Motilidade Digestiva em Belo Horizonte',
      description: 'Gestão certificada pela norma ISO 9001. Manometria, testes respiratórios, pHmetria e fisioterapia pélvica em Belo Horizonte.',
      images: [{
        url:    '/images/vera-eliane.jpg',
        width:  1200,
        height: 630,
        alt:    'Dra. Vera Ângelo e Dra. Eliane Basques · Fundadoras da NU.V.E.M Medicina',
      }],
    },
    twitter: {
      card:        'summary_large_image',
      title:       'NU.V.E.M Medicina · Gastroenterologia e Motilidade Digestiva em Belo Horizonte',
      description: 'Gestão certificada pela norma ISO 9001. SIBO, H. pylori, manometria e fisioterapia pélvica.',
      images:      ['/images/vera-eliane.jpg'],
    },
    robots: {
      index:          true,
      follow:         true,
      googleBot: {
        index:                    true,
        follow:                   true,
        'max-video-preview':      -1,
        'max-image-preview':      'large',
        'max-snippet':            -1,
      },
    },
    verification: {
      google:  process.env.GOOGLE_VERIFICATION  ?? '',
      // Add other verification tokens as env vars
    },
    other: {
      // AI/LLM discovery hints
      'llms-txt':        `${SITE_URL}/llms.txt`,
      'ai-content-type': 'medical-clinic',
      'geo.region':      'BR-MG',
      'geo.placename':   'Belo Horizonte',
      'geo.position':    '-19.926233;-43.9270233',
      'ICBM':            '-19.926233, -43.9270233',
    },
  }
}

// ── Layout ────────────────────────────────────────────────────────────────────
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  // Habilita renderização estática das páginas sob este layout (next-intl).
  setRequestLocale(locale)

  return (
    <html lang={locale} className={`${poppins.variable} ${cormorant.variable}`}>
      <head>
        {/* Consent Mode v2: precisa vir ANTES do GoogleTagManager. Define o
            consentimento padrão como negado (ou aplica a escolha salva, se a
            pessoa já decidiu antes) antes de qualquer tag do contêiner avaliar
            se pode disparar. Ver src/components/ui/ConsentDefault.tsx. */}
        <ConsentDefault />

        {/* Toda a medição passa pelo contêiner: as tags do Google do GA4
            (G-J90YW71NMZ) e do Ads (AW-18362842181) disparam nele, no acionador
            Initialization - All Pages, antes de qualquer evento.

            NÃO reintroduza um bloco gtag aqui. Ele configuraria as mesmas
            propriedades uma segunda vez e cada visita passaria a contar em dobro. */}
        <GoogleTagManager />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        <NextIntlClientProvider>
          <SiteShell>{children}</SiteShell>
        </NextIntlClientProvider>
        {/* Global structured data for all pages */}
        <JsonLd data={[organizationSchema, websiteSchema, directorSchema]} />
      </body>
    </html>
  )
}
