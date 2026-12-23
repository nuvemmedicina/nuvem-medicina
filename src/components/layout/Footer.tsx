'use client'

import { useTranslations } from 'next-intl'
import { Instagram, Youtube, MessageCircle, Linkedin } from 'lucide-react'
import { Link } from '@/i18n/navigation'
// Política de privacidade e direitos do paciente só existem em português:
// next/link sem prefixo de idioma, como o <a> que havia antes.
import NextLink from 'next/link'
import { LogoBranco }  from '@/components/icons/LogoBranco'
import { IsoSeal }     from '@/components/icons/IsoSeal'
import { CookiePreferencesLink } from '@/components/ui/CookiePreferencesLink'
import { CONTATO }     from '@/lib/data'

const TITULO_BLOCO = 'text-[0.875rem] font-semibold text-white mb-1.5'

export function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  // "Santa Efigênia, Belo Horizonte – MG": bairro e cidade em linhas separadas
  const [bairro, cidade] = CONTATO.bairro.split(', ')

  const FOOTER_COLS = [
    {
      title: t('colEspecialidades'),
      links: [
        { label: tNav('gastroenterologia'),   href: '/especialidades/gastroenterologia' },
        { label: tNav('fisioterapiaPelvica'), href: '/especialidades/fisioterapia-pelvica' },
        { label: tNav('halitose'),            href: '/especialidades/halitose' },
        { label: tNav('pediatria'),           href: '/especialidades/pediatria' },
        { label: tNav('nefrologia'),          href: '/especialidades/nefrologia' },
        { label: tNav('motilidadeDigestiva'), href: '/especialidades/motilidade-digestiva' },
      ],
    },
    {
      title: t('colExames'),
      links: [
        { label: tNav('manometriaEsofagica'),   href: '/exames/manometria-esofagica' },
        { label: tNav('manometriaAnorretal'),   href: '/exames/manometria-anorretal' },
        { label: t('phmetriaImpedancia'),       href: '/exames/phmetria-impedanciometria' },
        { label: tNav('testesRespiratorios'),   href: '/exames/testes-respiratorios' },
        { label: tNav('avaliacaoPelvica'),      href: '/exames/avaliacao-pelvica' },
        { label: t('preparos'),                 href: '/exames/preparos' },
      ],
    },
    {
      title: t('colInstitucional'),
      links: [
        { label: t('institucionalSobre'),     href: '/sobre' },
        { label: t('institucionalEquipe'),    href: '/equipe' },
        { label: t('institucionalQualidade'), href: '/gestao-da-qualidade' },
        { label: t('institucionalEnsino'),    href: '/ensino' },
        { label: t('institucionalAlbum'),     href: '/album-da-saude' },
        { label: t('institucionalConvenios'), href: '/convenios-medicos' },
        { label: t('institucionalBlog'),      href: '/blog' },
      ],
    },
  ]

  return (
    <footer className="border-t border-teal/8 relative overflow-hidden" style={{ background: '#00465F' }}>

      <div className="max-w-[1240px] mx-auto px-8 pt-16 pb-28 min-[1800px]:pb-8">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[280px_1fr_1fr_1fr] gap-10 mb-12">

          {/* Brand */}
          <div className="text-left">
            <Link href="/" className="inline-block mb-5" aria-label="NU.V.E.M Medicina · Página inicial">
              <LogoBranco className="h-9 w-auto" />
            </Link>

            <p className="text-[0.95rem] text-white/85 leading-relaxed mb-5">
              {t('tagline')}
            </p>

            {/* ISO Seal */}
            <div className="flex items-center gap-3 mb-5 justify-start">
              <IsoSeal size={48} />
              <div>
                <p className="text-[0.95rem] font-semibold text-white leading-tight">{t('isoTitle')}</p>
                <p className="text-[0.875rem] text-white/85 mt-0.5">{t('isoSubtitle')}</p>
              </div>
            </div>

            <div className="flex gap-2.5 justify-start">
              {[
                { href: 'https://www.instagram.com/nuvemmedicina/', Icon: Instagram,     label: 'Instagram' },
                { href: 'https://www.youtube.com/@NuvemMedicina',   Icon: Youtube,       label: 'YouTube' },
                { href: 'https://www.linkedin.com/company/nuvem-medicina/', Icon: Linkedin, label: 'LinkedIn' },
                { href: CONTATO.whatsappUrl,                         Icon: MessageCircle, label: 'WhatsApp' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/40 text-white/90 flex items-center justify-center hover:border-gold/45 hover:text-gold transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {FOOTER_COLS.map(col => (
            <div key={col.title} className="text-left">
              <h4 className="text-[0.875rem] font-bold tracking-[.08em] uppercase text-white mb-4 pb-2.5 border-b border-white/25">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.95rem] font-normal text-white/85 hover:text-teal-light transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Dados legais: um bloco por assunto, alinhados às colunas de cima */}
        <div className="pt-8 pb-8 border-t border-white/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[280px_1fr_1fr_1fr] gap-x-10 gap-y-7 text-left text-[0.875rem] leading-relaxed text-white/80">
          <div>
            <h4 className={TITULO_BLOCO}>{t('blocoClinica')}</h4>
            <p>NU.V.E.M Medicina</p>
            <p>CNPJ {CONTATO.cnpj}</p>
            <p>{t('registroClinica')} {CONTATO.crmClinica}</p>
          </div>

          <div>
            <h4 className={TITULO_BLOCO}>{t('blocoResponsavel')}</h4>
            <p>{t('responsavelNome')} · <span className="whitespace-nowrap">{CONTATO.diretora.crm}</span></p>
            <p>{t('responsavelEspecialidade')}</p>
            <p>{CONTATO.diretora.rqe}</p>
          </div>

          <div>
            <h4 className={TITULO_BLOCO}>{t('blocoEndereco')}</h4>
            <a
              href={CONTATO.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-teal-light transition-colors"
            >
              <span className="block">{CONTATO.endereco}</span>
              <span className="block">{bairro} · <span className="whitespace-nowrap">{CONTATO.cep}</span></span>
              <span className="block">{cidade}</span>
            </a>
          </div>

          <div>
            <h4 className={TITULO_BLOCO}>{t('blocoPoliticas')}</h4>
            <ul>
              <li>
                <NextLink href="/politica-de-privacidade" className="hover:text-teal-light transition-colors">
                  {t('privacyPolicy')}
                </NextLink>
              </li>
              <li>
                <NextLink href="/direitos-do-paciente" className="hover:text-teal-light transition-colors">
                  {t('patientRights')}
                </NextLink>
              </li>
              <li>
                <CookiePreferencesLink />
              </li>
            </ul>
          </div>
        </div>

        {/* Aviso do CFM e assinatura */}
        <div className="pt-6 border-t border-white/25 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 text-left">
          <div className="text-[0.8125rem] leading-relaxed text-white/80 max-w-3xl">
            <p>© {new Date().getFullYear()} NU.V.E.M Medicina</p>
            <p>{t('disclaimer')}</p>
          </div>
          <a
            href="https://anawebdesign.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 text-[0.875rem] text-white/80 hover:text-teal-light transition-colors group"
          >
            {t('developedBy')}
            <span className="font-semibold text-white group-hover:text-teal-light transition-colors">
              Ana Webdesign
            </span>
            <span className="text-white/80 group-hover:text-gold transition-colors">↗</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
