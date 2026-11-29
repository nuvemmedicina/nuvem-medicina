import type { Metadata } from 'next'
import { routing, type AppLocale } from '@/i18n/routing'

const OG_LOCALE: Record<AppLocale, string> = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_419' }

const IMAGEM_PADRAO = {
  url:    '/images/nuvem-medicina-bh.jpg',
  width:  1200,
  height: 630,
  alt:    'Consultório da NU.V.E.M Medicina em Santa Efigênia, Belo Horizonte',
}

/**
 * openGraph e twitter de uma página, com a URL dela e a imagem padrão.
 *
 * Por que existe: no Next.js, a página que não declara `openGraph` herda o do
 * layout inteiro, inclusive o título e a URL da home. Sem isso, ao compartilhar
 * /sobre ou /equipe, o cartão mostrava o título da home e apontava para ela.
 *
 * `title` é o título curto da página; o sufixo " | NU.V.E.M Medicina" entra
 * aqui, como no template do <title>. Passe `tituloCompleto` quando o título já
 * traz o nome da clínica (caso da home).
 */
export function compartilhamento(
  title: string,
  description: string,
  path: string,
  locale: string = routing.defaultLocale,
  opcoes: { tituloCompleto?: boolean } = {},
): Pick<Metadata, 'openGraph' | 'twitter'> {
  const l = (routing.locales as readonly string[]).includes(locale) ? (locale as AppLocale) : 'pt-BR'
  const url = l === routing.defaultLocale ? path : `/${l}${path === '/' ? '' : path}`
  const titulo = opcoes.tituloCompleto ? title : `${title} | NU.V.E.M Medicina`
  return {
    openGraph: {
      type:        'website',
      siteName:    'NU.V.E.M Medicina',
      locale:      OG_LOCALE[l],
      url,
      title:       titulo,
      description,
      images:      [IMAGEM_PADRAO],
    },
    twitter: {
      card:        'summary_large_image',
      title:       titulo,
      description,
      images:      [IMAGEM_PADRAO.url],
    },
  }
}
