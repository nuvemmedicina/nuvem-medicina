import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { setRequestLocale } from 'next-intl/server'
import { ArrowRight, Activity, Globe, Shield, Users, Heart, Star } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { PageHero }       from '@/components/ui/PageHero'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { CtaBanner }      from '@/components/ui/CtaBanner'
import { getEspecialidades } from '@/lib/content/catalog'
import { localizedAlternates } from '@/lib/i18n-seo'
import { routing, type AppLocale } from '@/i18n/routing'
import { compartilhamento } from '@/lib/metadata'
import { BreadcrumbJsonLd } from '@/components/ui/BreadcrumbJsonLd'

interface Props { params: Promise<{ locale: string }> }

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'especialidadesPage' })
  return {
    alternates:  localizedAlternates('/especialidades', locale),
    title:       t('metaTitle'),
    description: t('metaDescription'),
    ...compartilhamento(t('metaTitle'), t('metaDescription'), '/especialidades', locale),
  }
}

const ICON_MAP: Record<string, React.ElementType> = {
  Activity, Globe, Shield, Users, Heart, Star,
}

export default async function EspecialidadesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('especialidadesPage')
  const ESPECIALIDADES = getEspecialidades(locale as AppLocale)

  return (
    <>
      <BreadcrumbJsonLd itens={[{ name: t('listLabel'), path: '/especialidades' }]} locale={locale} />
      <PageHero
        tag={t('tag')}
        title={t.rich('title', { em: chunks => <em>{chunks}</em> })}
        desc={t('desc')}
      />

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ESPECIALIDADES.map((esp, i) => {
            const Icon = ICON_MAP[esp.icon] ?? Activity
            return (
              <Link
                key={esp.slug}
                href={`/especialidades/${esp.slug}`}
                className={`group block bg-white border border-teal/10 rounded-2xl p-8 hover:border-teal/25 hover:-translate-y-1 hover:shadow-md shadow-sm transition-all reveal reveal-d${i % 3}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-[10px] bg-teal/8 border border-teal/15 flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-all">
                    <Icon className="w-[22px] h-[22px]" />
                  </div>
                  <span className="font-serif text-[3rem] font-light text-teal/10 leading-none group-hover:text-teal/20 transition-colors">
                    {esp.num}
                  </span>
                </div>
                <h2 className="text-[1rem] font-semibold text-steel mb-2.5">{esp.title}</h2>
                <p className="text-[0.82rem] font-light text-steel/60 leading-[1.75] mb-5">{esp.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {esp.tags.map(tag => (
                    <span key={tag} className="text-[0.65rem] font-medium px-2.5 py-1 rounded-full bg-teal/6 border border-teal/12 text-steel/50">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-teal border-b border-teal/25 pb-px group-hover:gap-2.5 transition-all">
                  {t('saibaMais')} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )
          })}
        </div>

        <CtaBanner />
      </SectionWrapper>
    </>
  )
}
