import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, ArrowRight } from 'lucide-react'
import { PageHero }       from '@/components/ui/PageHero'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { CtaBanner }      from '@/components/ui/CtaBanner'
import { compartilhamento } from '@/lib/metadata'
import { BreadcrumbJsonLd } from '@/components/ui/BreadcrumbJsonLd'

const TITULO_PAGINA    = 'Preparo para Exames em Belo Horizonte'
const DESCRICAO_PAGINA = 'Como se preparar para manometria esofágica, manometria anorretal, pHmetria e impedanciopHmetria (adulto e pediátrica), testes respiratórios e avaliação pélvica na NU.V.E.M Medicina, em Belo Horizonte.'

export const metadata: Metadata = {
  alternates:  { canonical: '/exames/preparos' },
  title:       TITULO_PAGINA,
  description: DESCRICAO_PAGINA,
  ...compartilhamento(TITULO_PAGINA, DESCRICAO_PAGINA, '/exames/preparos'),
}

/**
 * Resumo dos preparos no padrão da clínica (documentos oficiais enviados pela
 * recepção, decisão da gestão em 09/12/2026). Os PDFs -v2 são as folhas de
 * preparo geradas do mesmo texto (scripts/anamnese-ia). Ao mudar um preparo,
 * mudar também exames-detail.ts, exames-resp-extra.ts, nuvete-data.ts e
 * api/route.ts, para não haver duas orientações publicadas.
 */
type PreparoResumo = {
  exame:     string
  slug:      string
  pdfUrl:    string
  pdfExtra?: { label: string; url: string }
  verExame?: string | null   // página do exame; null quando ainda não existe
  itens:     string[]
}

const PREPAROS: PreparoResumo[] = [
  {
    exame:   'Manometria Esofágica',
    slug:    'manometria-esofagica',
    pdfUrl:  '/pdfs/preparo-manometria-esofagica-v2.pdf',
    itens: [
      'Jejum absoluto (inclusive de água) a partir das 22h da noite anterior ao exame',
      'Suspender Bromoprida, Domperidona, Metoclopramida ou similares 48 horas antes (com orientação médica)',
      'Omeprazol, Pantoprazol, antiácidos, Sucrafilm e Lufta Gastro Pro podem ser usados na véspera, até as 22h',
      'Trazer o pedido médico, a guia do convênio e a última endoscopia ou raio-X contrastado do esôfago, se houver',
      'O exame dura de 10 a 20 minutos; a permanência na clínica é de cerca de 2 horas',
    ],
  },
  {
    exame:   'Manometria Anorretal',
    slug:    'manometria-anorretal',
    pdfUrl:  '/pdfs/preparo-manometria-anorretal-v2.pdf',
    itens: [
      'Aplicar 02 MINILAX (microenema de uso retal) 2 horas antes do exame e ficar próximo a um banheiro',
      'Não é necessário jejum; prefira uma refeição leve, evitando alimentos que causem gases',
      'Continuar os medicamentos de uso contínuo, salvo orientação do seu médico',
      'Usar roupa confortável e trazer o pedido médico e a guia do convênio',
      'A permanência na clínica é de cerca de 2 horas',
    ],
  },
  {
    exame:   'pHmetria e ImpedanciopHmetria',
    slug:    'phmetria-impedanciometria',
    pdfUrl:  '/pdfs/preparo-phmetria-esofagica-v2.pdf',
    pdfExtra: { label: 'Preparo ImpedanciopHmetria', url: '/pdfs/preparo-impedanciophmetria-v2.pdf' },
    itens: [
      'Suspender medicamentos para refluxo (Omeprazol, Pantoprazol etc.) 10 dias antes, com orientação do médico solicitante',
      'Suspender Bromoprida, Domperidona ou similares 48 horas antes',
      'Antiácidos comuns (Sucrafilm ou Lufta Gastro Pro) podem ser usados no máximo até as 22h da véspera',
      'Jejum absoluto: na pHmetria, de 6 a 8 horas antes da instalação; na impedanciopHmetria, a partir das 22h da véspera',
      'Tomar banho antes de ir para a clínica e usar blusa de botão na frente',
      'Manter a rotina normal durante as 24 horas e preencher o diário do aparelho',
    ],
  },
  {
    exame:    'pHmetria Esofágica Pediátrica',
    slug:     'phmetria-pediatrica',
    pdfUrl:   '/pdfs/preparo-phmetria-pediatrica-v2.pdf',
    verExame: null,
    itens: [
      'A presença de um responsável legal é obrigatória durante todo o exame',
      'Trazer raio-X de tórax (obrigatório), a altura atual da criança e a autorização do convênio',
      'Suspender medicamentos para refluxo 10 dias antes e Bromoprida ou Domperidona 48 horas antes',
      'O tempo de jejum é definido pela idade da criança e informado no agendamento',
      'Dar banho na criança pela manhã e vesti-la com blusa de botão na frente',
    ],
  },
  {
    exame:   'Testes Respiratórios',
    slug:    'testes-respiratorios',
    pdfUrl:  '/pdfs/preparo-teste-respiratorio-sibo-imo-v2.pdf',
    pdfExtra: { label: 'Preparo H. pylori', url: '/pdfs/preparo-teste-respiratorio-hpylori-v2.pdf' },
    itens: [
      'SIBO, IMO e intolerâncias: jejum absoluto de 12 horas (água permitida até a meia-noite)',
      'Dieta nas 24 horas anteriores: sem lácteos, doces, leguminosas, vegetais como repolho e brócolis, frutas (exceto limão, morango e abacate), café, álcool, frituras e integrais',
      'Suspender antibióticos 30 dias antes e análogos de GLP-1 e Nitazoxanida 3 semanas antes (com orientação médica)',
      'Não fazer o teste nos 15 dias após colonoscopia ou nos 30 dias após enema opaco',
      'No dia: não fumar, não mascar chiclete e não fazer exercícios',
      'H. pylori: jejum de 2 horas, inclusive de água; só após 30 dias do fim do tratamento',
    ],
  },
  {
    exame:   'Avaliação Pélvica',
    slug:    'avaliacao-pelvica',
    pdfUrl:  '/pdfs/preparo-avaliacao-pelvica-v2.pdf',
    itens: [
      'Não é necessário jejum',
      'Usar roupa confortável e de fácil remoção',
      'Realizar higiene íntima normal no dia',
      'Trazer exames anteriores se houver (manometria anorretal, ultrassom pélvico etc.)',
      'Informar à equipe o uso de qualquer medicamento',
    ],
  },
]

export default function PreparosPage() {
  return (
    <>
      <BreadcrumbJsonLd itens={[{ name: 'Exames', path: '/exames' }, { name: 'Preparos para Exames', path: '/exames/preparos' }]} />
      <PageHero
        tag="Preparos para Exames"
        title={<>Como se <em>preparar</em> para os exames</>}
        desc="Siga as orientações abaixo para garantir a máxima qualidade e precisão nos seus exames. Em caso de dúvida, entre em contato antes do dia agendado."
      />

      <SectionWrapper mist>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Sidebar índice */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-teal/12 rounded-2xl p-6 sticky top-24 shadow-sm">
              <h2 className="text-[0.75rem] font-bold uppercase tracking-[.1em] text-steel/40 mb-4">Exames</h2>

              {/* Download all button */}
              <div className="bg-teal/6 border border-teal/15 rounded-xl p-3.5 mb-4">
                <p className="text-[0.75rem] text-steel/55 mb-2.5 leading-snug">
                  Baixe o preparo de qualquer exame em PDF:
                </p>
                <div className="flex flex-col gap-1.5">
                  {PREPAROS.map(p => (
                    <a
                      key={p.slug}
                      href={p.pdfUrl}
                      download
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[0.75rem] text-teal hover:bg-teal hover:text-white transition-all group"
                    >
                      <Download className="w-3 h-3 shrink-0" />
                      {p.exame}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                {PREPAROS.map(p => (
                  <a key={p.slug} href={`#${p.slug}`}
                    className="flex items-center gap-2 p-2.5 rounded-xl text-[0.88rem] text-steel/55 hover:text-teal hover:bg-teal/5 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal/40" />
                    {p.exame}
                  </a>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-teal/8">
                <p className="text-[0.78rem] text-steel/40 mb-3">Dúvidas sobre o preparo?</p>
                <Link href="/contato" className="btn-ghost w-full justify-center text-[0.88rem] py-2.5">
                  Fale conosco
                </Link>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-6">
            {PREPAROS.map((p, i) => (
              <div
                key={p.slug}
                id={p.slug}
                className={`bg-white border border-teal/10 rounded-2xl p-8 shadow-sm reveal reveal-d${i % 2}`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h2 className="text-[1.1rem] font-semibold text-steel">{p.exame}</h2>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {/* Download PDF */}
                    <a
                      href={p.pdfUrl}
                      download
                      className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-teal bg-teal/8 border border-teal/18 px-3.5 py-2 rounded-lg hover:bg-teal hover:text-white hover:border-teal transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Baixar PDF
                    </a>
                    {/* Extra PDF (e.g. H. pylori) */}
                    {p.pdfExtra && (
                      <a
                        href={p.pdfExtra.url}
                        download
                        className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-gold bg-gold/8 border border-gold/20 px-3.5 py-2 rounded-lg hover:bg-gold hover:text-white hover:border-gold transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {p.pdfExtra.label}
                      </a>
                    )}
                    {p.verExame !== null && (
                      <Link href={p.verExame ?? `/exames/${p.slug}`} className="text-[0.78rem] text-steel/40 hover:text-teal transition-colors flex items-center gap-1">
                        Ver exame <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Steps */}
                <div className="space-y-3">
                  {p.itens.map((item, j) => (
                    <div key={j} className="flex items-start gap-3 text-[0.9rem] text-steel/65">
                      <span className="w-6 h-6 rounded-full bg-teal/12 text-teal text-[0.68rem] font-semibold flex items-center justify-center shrink-0 mt-0.5 border border-teal/18">
                        {j + 1}
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Important notice */}
            <div className="bg-gold/8 border border-gold/25 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <span className="text-gold text-2xl mt-0.5">⚠</span>
                <div>
                  <h3 className="text-[0.95rem] font-semibold text-steel mb-2">Informação importante</h3>
                  <p className="text-[0.88rem] text-steel/65 leading-relaxed">
                    As orientações acima são gerais. Seu médico poderá indicar preparos específicos
                    conforme seu caso clínico. Em caso de dúvida, entre em contato com nossa equipe
                    antes do exame.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <CtaBanner title="Agendar seus exames" desc="Marque seu exame com antecedência e receba as orientações de preparo personalizadas por WhatsApp." />
      </SectionWrapper>
    </>
  )
}
