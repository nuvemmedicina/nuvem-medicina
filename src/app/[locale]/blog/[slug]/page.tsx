import type { Metadata } from 'next'
import Image             from 'next/image'
import { notFound }      from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { ArrowLeft }     from 'lucide-react'
import { PortableText }  from '@portabletext/react'
import { Link }            from '@/i18n/navigation'
import { SectionWrapper }  from '@/components/ui/SectionWrapper'
import { Breadcrumb }      from '@/components/ui/Breadcrumb'
import { JsonLd }          from '@/components/ui/JsonLd'
import { CalloutBlock }         from '@/components/blog/CalloutBlock'
import { FaqItem }              from '@/components/blog/FaqItem'
import { DownloadBlock }        from '@/components/blog/DownloadBlock'
import { StatBlock }            from '@/components/blog/StatBlock'
import { TableBlock }           from '@/components/blog/TableBlock'
import { YouTubeBlock }         from '@/components/blog/YouTubeBlock'
import { ReferencesAccordion }  from '@/components/blog/ReferencesAccordion'
import { BlocoRespostaDireta }  from '@/components/blog/BlocoRespostaDireta'
import { CartaoAutor }          from '@/components/blog/CartaoAutor'
import { ChamadaExame }         from '@/components/blog/ChamadaExame'
import { getPostBySlug } from '@/lib/sanity/queries'
import { urlFor }          from '@/lib/sanity/image'
import { postSchema, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/site'
import { translatedAlternates } from '@/lib/i18n-seo'
import { TraducoesDaPagina } from '@/components/layout/TraducoesDaPagina'
import type { AppLocale } from '@/i18n/routing'

export const revalidate = 60

const OG_LOCALE: Record<AppLocale, string> = { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_419' }

// Sem generateStaticParams: os posts são renderizados sob demanda e cacheados
// por `revalidate` (ISR): evita gerar páginas 404 estáticas para /en e /es
// enquanto a maioria dos artigos ainda não tem tradução (ver pilotagem do
// mecanismo de tradução mais abaixo neste projeto).

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const post = await getPostBySlug(slug, locale)
  if (!post) return {}
  const ogImage = post.coverImage?.asset
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined
  // excerpt é o resumo curto (até 200 caracteres) e cabe no snippet da busca,
  // por isso é a description preferida; respostaDireta (até 320 caracteres, que
  // o Google cortaria por volta de 155) fica como recuo para quem não tem excerpt.
  const description = post.excerpt ?? post.respostaDireta
  const alternates = translatedAlternates('/blog', locale, versoesDoPost(post, locale))
  return {
    title:       post.title,
    description,
    // Republicação: o canonical aponta para o artigo original em outro site.
    alternates:  post.canonicalUrl ? { ...alternates, canonical: post.canonicalUrl } : alternates,
    openGraph: {
      title:       post.title,
      description,
      type:        'article',
      siteName:    'NU.V.E.M Medicina',
      locale:      OG_LOCALE[locale as AppLocale] ?? OG_LOCALE['pt-BR'],
      publishedTime: post.publishedAt,
      modifiedTime:  post.dataRevisao ?? post.publishedAt,
      ...(ogImage && {
        images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
      }),
    },
    twitter: {
      card:        'summary_large_image',
      title:       post.title,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  }
}

/**
 * Versões do artigo em cada idioma, sempre incluindo a atual (garante o
 * canonical mesmo se a consulta de traduções vier vazia).
 */
function versoesDoPost(post: { slug: { current: string }; translations?: { language: string; slug: string }[] }, locale: string) {
  const versoes = (post.translations ?? []).filter(v => v.language !== locale)
  return [...versoes, { language: locale, slug: post.slug.current }]
}

/** Extrai os blocos faqItem do corpo do artigo, na ordem em que aparecem no texto. */
// resposta pode ser string (respostas antigas) ou Portable Text (respostas novas, formatadas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extrairFaqs(body: any[] = []): { pergunta: string; resposta: string | any[] }[] {
  return body
    .filter(b => b._type === 'faqItem' && b.pergunta && b.resposta)
    .map(b => ({ pergunta: b.pergunta, resposta: b.resposta }))
}

// Fábrica em vez de objeto estático: o bloco faqItem precisa do título do
// artigo para o evento `abriu_faq` do dataLayer (ver src/components/blog/FaqItem.tsx).
const buildPtComponents = (artigoTitle: string) => ({
  types: {
    // Bloco de imagem sem foto (ex.: foto removida no Studio e bloco esquecido)
    // é ignorado: sem asset, urlFor quebra a renderização da página inteira.
    image: ({ value }: any) => value?.asset ? (
      <figure className="my-8">
        <Image
          src={urlFor(value).width(1200).url()}
          alt={value.alt ?? ''}
          width={1200}
          height={900}
          className="w-full h-auto rounded-xl"
        />
        {value.caption && <figcaption className="text-center text-[0.78rem] text-steel/50 mt-2">{value.caption}</figcaption>}
      </figure>
    ) : null,
    calloutBlock:  ({ value }: any) => <CalloutBlock value={value} />,
    faqItem:       ({ value }: any) => <FaqItem value={value} artigoTitle={artigoTitle} />,
    downloadBlock: ({ value }: any) => <DownloadBlock value={value} />,
    statBlock:     ({ value }: any) => <StatBlock value={value} />,
    tableBlock:    ({ value }: any) => <TableBlock value={value} />,
    youtubeBlock:  ({ value }: any) => <YouTubeBlock value={value} />,
    spotifyBlock:  ({ value }: any) => value?.episodeId ? (
      <figure className="my-8">
        <iframe
          src={`https://open.spotify.com/embed/episode/${value.episodeId}?utm_source=generator`}
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: '12px' }}
        />
        {value.title && (
          <figcaption className="text-center text-[0.78rem] text-steel/50 mt-2">
            🎙️ {value.title}
          </figcaption>
        )}
      </figure>
    ) : null,
  },
  block: {
    blockquote: ({ children }: any) => (
      <blockquote className="not-italic border-l-4 border-teal/50 rounded-r-xl py-4 px-6 my-8" style={{ background: 'rgba(0,70,95,0.05)' }}>
        <p className="italic text-steel/75 font-light leading-relaxed text-[1rem] before:content-['“'] after:content-['”'] before:text-teal/40 after:text-teal/40 before:mr-0.5 after:ml-0.5 m-0">
          {children}
        </p>
      </blockquote>
    ),
  },
})

function pessoaParaSchema(autor?: NonNullable<Awaited<ReturnType<typeof getPostBySlug>>>['author']) {
  if (!autor) return undefined
  return {
    name:       autor.name,
    slug:       autor.slug?.current,
    crm:        autor.crm,
    rqe:        autor.rqe,
    titulacao:  autor.titulacao,
    image:      autor.image?.asset ? urlFor(autor.image).width(400).height(400).url() : undefined,
  }
}

export default async function PostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  const post = await getPostBySlug(slug, locale)
  if (!post) notFound()

  const t = await getTranslations('blogPost')
  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString(locale, { day: '2-digit', month: 'long', year: 'numeric' })

  const caminhosPorIdioma = Object.fromEntries(
    versoesDoPost(post, locale).map(v => [v.language, `/blog/${v.slug}`]),
  )
  const faqs = extrairFaqs(post.body)
  const coverImageUrl = post.coverImage?.asset ? urlFor(post.coverImage).width(1200).height(675).url() : undefined

  return (
    <>
      <JsonLd data={[
        postSchema({
          title:         post.title,
          slug:          post.slug.current,
          description:   post.excerpt ?? post.respostaDireta,
          datePublished: post.publishedAt,
          dataRevisao:   post.dataRevisao,
          image:         coverImageUrl,
          author:        pessoaParaSchema(post.author),
          revisadoPor:   pessoaParaSchema(post.revisadoPor),
          citations:     post.references?.map(r => r.citation),
        }),
        ...(faqs.length >= 2 ? [faqSchema(faqs)] : []),
        breadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
          { name: post.title, url: `${SITE_URL}/blog/${post.slug.current}` },
        ]),
      ]} />
      <TraducoesDaPagina pathname={`/blog/${slug}`} caminhos={caminhosPorIdioma} recuo="/blog" />

      {/* Hero */}
      <div className="relative pt-32 pb-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #002535, #00465F)' }}>
        <div className="absolute inset-0 dark-grid-bg pointer-events-none opacity-60" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[0.78rem] text-white/55 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> {t('voltarAoBlog')}
          </Link>
          {post.categories && post.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.categories.map(cat => (
                <span key={cat.title} className="text-[0.62rem] font-bold tracking-[.1em] uppercase px-2.5 py-1 rounded-full bg-teal/20 text-teal-light border border-teal/30">
                  {cat.title}
                </span>
              ))}
            </div>
          )}
          <h1 className="font-serif font-medium text-white text-[1.95rem] md:text-[2.5rem] leading-tight mb-4">{post.title}</h1>

          {post.respostaDireta && (
            <div className="mb-6">
              <BlocoRespostaDireta pergunta={post.perguntaPrincipal} resposta={post.respostaDireta} />
            </div>
          )}

          {post.excerpt && <p className="text-[0.97rem] text-white/65 leading-relaxed mb-6">{post.excerpt}</p>}
          <div className="flex items-center gap-4 text-[0.78rem] text-white/50">
            {post.author && <span>{t('por', { nome: post.author.name })}</span>}
            {post.publishedAt && <><span>·</span><span>{formatDate(post.publishedAt)}</span></>}
            {post.readingTime && <><span>·</span><span>{t('minLeitura', { min: post.readingTime })}</span></>}
          </div>
        </div>
      </div>

      {/* Cover image */}
      {coverImageUrl && post.coverImage && (
        <div className="max-w-3xl mx-auto px-6 -mt-8 relative z-10">
          <div className="relative w-full rounded-2xl overflow-hidden shadow-xl" style={{ aspectRatio: '16/9' }}>
            <Image src={coverImageUrl!} alt={post.title} fill className="object-cover" />
          </div>
          {post.coverImage.credit && (
            <p className="text-[0.7rem] text-steel/40 mt-1.5 text-right">
              {t('imagem')}: {post.coverImage.credit}
            </p>
          )}
        </div>
      )}

      {/* Body */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <Breadcrumb crumbs={[{ label: t('blogLabel'), href: '/blog' }, { label: post.title }]} />

          {/* Títulos em Cormorant 500: o peso 600 não é carregado pela fonte e o
              navegador simulava um negrito artificial, pesado demais ao lado do
              corpo em Poppins Light. H3 e H4 usam Poppins seminegrito: em
              tamanho menor, a Cormorant fina ficava difícil de ler. */}
          <div className="prose prose-lg prose-headings:font-serif prose-headings:font-medium prose-headings:text-steel prose-headings:leading-snug prose-h2:text-[1.65rem] md:prose-h2:text-[1.85rem] prose-h2:mt-11 prose-h2:mb-4 prose-h3:font-sans prose-h3:font-semibold prose-h3:text-[1.25rem] md:prose-h3:text-[1.35rem] prose-h3:mt-9 prose-h3:mb-3 prose-h4:font-sans prose-h4:font-semibold prose-h4:text-[1.12rem] md:prose-h4:text-[1.18rem] prose-p:text-steel/70 prose-p:leading-relaxed prose-a:text-teal prose-strong:text-steel prose-li:text-steel/70 max-w-none">
            {post.body && <PortableText value={post.body} components={buildPtComponents(post.title)} />}
          </div>

          {/* Referências bibliográficas */}
          {post.references && post.references.length > 0 && (
            <ReferencesAccordion references={post.references} />
          )}

          {/* Author card */}
          {post.author && (
            <CartaoAutor autor={post.author} revisadoPor={post.revisadoPor} dataRevisao={post.dataRevisao} />
          )}
        </div>
      </SectionWrapper>

      <SectionWrapper dark grid>
        <ChamadaExame
          exameRelacionado={post.exameRelacionado}
          especialidadeRelacionada={post.especialidadeRelacionada}
          artigoTitle={post.title}
          fallbackTitle={t('fallbackTitle')}
          fallbackDesc={t('fallbackDesc')}
        />
      </SectionWrapper>
    </>
  )
}
