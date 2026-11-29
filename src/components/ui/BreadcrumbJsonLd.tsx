import { JsonLd } from '@/components/ui/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/site'
import { routing } from '@/i18n/routing'

const INICIO: Record<string, string> = { 'pt-BR': 'Início', en: 'Home', es: 'Inicio' }

/**
 * BreadcrumbList (JSON-LD) de uma página interna. "Início" entra sozinho como
 * primeiro item; passe os demais níveis com o path sem prefixo de idioma.
 */
export function BreadcrumbJsonLd({
  itens,
  locale = routing.defaultLocale,
}: {
  itens: { name: string; path: string }[]
  locale?: string
}) {
  const url = (path: string) =>
    locale === routing.defaultLocale ? `${SITE_URL}${path}` : `${SITE_URL}/${locale}${path}`
  return (
    <JsonLd
      data={breadcrumbSchema([
        { name: INICIO[locale] ?? INICIO['pt-BR'], url: url('') },
        ...itens.map(i => ({ name: i.name, url: url(i.path) })),
      ])}
    />
  )
}
