import { CONTATO, ESPECIALIDADES, EXAMES, EXAM_PDFS } from '@/lib/data'
import { SITE_URL } from '@/lib/site'
import { confirmado, profissionalPorSlug, type Foto, type Profissional, type Registro } from '@/lib/profissionais'
import { especialidadeDeExibicao, formatarRegistro, nomeCompleto, rotuloProfissao } from '@/lib/profissionais-texto'

const BASE_URL = SITE_URL

// ─── Clínica (entidade principal) ─────────────────────────────────────────────
/**
 * @id estável da clínica. Todos os outros schemas (exames, profissionais,
 * artigos do blog) apontam para ele. Não trocar: o valor já está publicado e
 * é citado pelos posts do Sanity e pelas páginas dos profissionais.
 */
export const CLINICA_ID = `${BASE_URL}/#organization`

/** @id de cada exame: o mesmo na lista da clínica e na página do exame. */
export const exameId = (id: string) => `${BASE_URL}/exames/${id}#exame`

const ENDERECO = {
  '@type':             'PostalAddress',
  streetAddress:       'Rua Ceará, 600, Sala 101',
  addressNeighborhood: 'Santa Efigênia',
  addressLocality:     'Belo Horizonte',
  addressRegion:       'MG',
  postalCode:          '30150-310',
  addressCountry:      'BR',
}

/**
 * Valores aceitos em schema.org/MedicalSpecialty (enumeração). Halitose e
 * motilidade digestiva são atendidas dentro da gastroenterologia.
 */
const ESPECIALIDADE_SCHEMA: Record<string, string> = {
  'gastroenterologia':    'Gastroenterologic',
  'motilidade-digestiva': 'Gastroenterologic',
  'halitose':             'Gastroenterologic',
  'fisioterapia-pelvica': 'Physiotherapy',
  'pediatria':            'Pediatric',
  'nefrologia':           'Renal',
}

/**
 * Exames e terapias que a clínica REALIZA (lista oficial). A clínica não
 * realiza endoscopia, colonoscopia, ultrassom, halimetria nem sialometria:
 * nada disso pode entrar aqui.
 */
const SERVICOS_DISPONIVEIS = [
  ...EXAMES.map(ex => ({
    '@type': 'MedicalProcedure',
    '@id':   exameId(ex.id),
    name:    ex.title,
    url:     `${BASE_URL}/exames/${ex.id}`,
  })),
  {
    '@type': 'PhysicalTherapy',
    '@id':   `${BASE_URL}/especialidades/fisioterapia-pelvica#terapia`,
    name:    'Fisioterapia Pélvica',
    url:     `${BASE_URL}/especialidades/fisioterapia-pelvica`,
  },
]

export const organizationSchema = {
  '@context':    'https://schema.org',
  // MedicalClinic já é MedicalOrganization e LocalBusiness no schema.org: a
  // mesma entidade serve para a busca local e para os resultados de IA.
  '@type':       'MedicalClinic',
  '@id':         CLINICA_ID,
  name:          'NU.V.E.M Medicina',
  alternateName: 'Nuvem Medicina',
  url:           BASE_URL,
  logo:          `${BASE_URL}/images/logo.svg`,
  image:         `${BASE_URL}/images/vera-eliane.jpg`,
  description:   'Clínica de gastroenterologia e motilidade digestiva em Santa Efigênia, Belo Horizonte (MG). Realiza manometria esofágica, manometria anorretal, pHmetria e impedanciopHmetria esofágica, testes respiratórios, avaliação pélvica e fisioterapia pélvica. Gestão certificada pela norma ISO 9001.',
  telephone:     '+55-31-2537-3131',
  email:         CONTATO.email,
  foundingDate:  '2018',
  taxID:         CONTATO.cnpj,
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'CRM-MG', name: 'Registro da clínica no CRM-MG', value: '20532' },
  ],
  medicalSpecialty: [...new Set(Object.values(ESPECIALIDADE_SCHEMA))],
  availableService: SERVICOS_DISPONIVEIS,
  hasCredential: {
    '@type':            'EducationalOccupationalCredential',
    name:               'ISO 9001',
    description:        'Certificação de Sistema de Gestão da Qualidade (ABNT NBR ISO 9001:2015)',
    credentialCategory: 'Certification',
  },
  address: ENDERECO,
  // Mesmos valores das meta tags geo.position / ICBM do layout.
  geo: {
    '@type':   'GeoCoordinates',
    latitude:  '-19.9245',
    longitude: '-43.9352',
  },
  hasMap: CONTATO.maps,
  openingHoursSpecification: [
    {
      '@type':   'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens:     '07:00',
      closes:    '17:30',
    },
    {
      '@type':   'OpeningHoursSpecification',
      dayOfWeek: ['Friday'],
      opens:     '07:00',
      closes:    '16:30',
    },
  ],
  // TODO [A CONFIRMAR]: URL do perfil da clínica no Google (Maps / Perfil da
  // Empresa), no formato https://www.google.com/maps/place/... ou ?cid=...
  // O link curto de hasMap não serve como sameAs. O perfil da Doctoralia é da
  // Dra. Vera (pessoa), por isso entra no sameAs dela, e não no da clínica.
  sameAs: [
    CONTATO.instagram,
    CONTATO.youtube,
  ],
  contactPoint: [
    {
      '@type':           'ContactPoint',
      telephone:         '+55-31-2537-3131',
      contactType:       'customer service',
      availableLanguage: 'Portuguese',
    },
    {
      '@type':           'ContactPoint',
      name:              'WhatsApp',
      telephone:         '+55-31-99726-1029',
      url:               CONTATO.whatsappUrl,
      contactType:       'customer service',
      availableLanguage: 'Portuguese',
    },
  ],
}

// ─── Website ──────────────────────────────────────────────────────────────────
// Sem SearchAction: o site não tem página de busca (/busca responderia 404).
export const websiteSchema = {
  '@context':  'https://schema.org',
  '@type':     'WebSite',
  '@id':       `${BASE_URL}/#website`,
  url:         BASE_URL,
  name:        'NU.V.E.M Medicina',
  description: 'Clínica de gastroenterologia e motilidade digestiva em Belo Horizonte, com gestão certificada pela norma ISO 9001',
  publisher:   { '@id': CLINICA_ID },
  inLanguage:  'pt-BR',
}

// ─── BreadcrumbList factory ────────────────────────────────────────────────────
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context':  'https://schema.org',
    '@type':     'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type':   'ListItem',
      position:  i + 1,
      name:      item.name,
      item:      item.url,
    })),
  }
}

// ─── Exame (MedicalProcedure) ─────────────────────────────────────────────────
/**
 * O schema.org não tem `provider` em MedicalProcedure (o validador acusa
 * propriedade desconhecida). A ligação com a clínica é feita pelo @id: a
 * clínica lista este mesmo @id em `availableService`, e o procedimento aponta
 * de volta para ela em `location` e na página publicada por ela (`subjectOf`).
 */
export function examSchema(exam: typeof EXAMES[number]) {
  const url = `${BASE_URL}/exames/${exam.id}`
  const pdf = EXAM_PDFS[exam.id]
  return {
    '@context':  'https://schema.org',
    '@type':     'MedicalProcedure',
    '@id':       exameId(exam.id),
    name:        exam.title,
    description: exam.desc[0],
    url,
    ...(pdf && { preparation: `Orientações de preparo: ${BASE_URL}${pdf}` }),
    relevantSpecialty: 'Gastroenterologic',
    location:    { '@id': CLINICA_ID },
    subjectOf: {
      '@type':   'MedicalWebPage',
      '@id':     `${url}#webpage`,
      url,
      publisher: { '@id': CLINICA_ID },
      isPartOf:  { '@id': `${BASE_URL}/#website` },
    },
  }
}

// ─── Página de especialidade (MedicalWebPage) ─────────────────────────────────
// MedicalSpecialty é uma enumeração no schema.org, não uma entidade com
// propriedades: por isso a página é descrita como MedicalWebPage, com a
// especialidade em `specialty` e a clínica como assunto e publicadora.
export function especialidadeSchema(esp: typeof ESPECIALIDADES[number]) {
  const url = `${BASE_URL}/especialidades/${esp.slug}`
  const especialidade = ESPECIALIDADE_SCHEMA[esp.slug]
  return {
    '@context':  'https://schema.org',
    '@type':     'MedicalWebPage',
    '@id':       `${url}#webpage`,
    url,
    name:        esp.title,
    description: esp.desc,
    ...(especialidade && { specialty: `https://schema.org/${especialidade}` }),
    about:       { '@id': CLINICA_ID },
    publisher:   { '@id': CLINICA_ID },
    isPartOf:    { '@id': `${BASE_URL}/#website` },
  }
}

// ─── Profissionais (Person) ───────────────────────────────────────────────────
/**
 * Profissional da clínica como Person. Não usamos Physician: no schema.org ele
 * é um tipo de estabelecimento (LocalBusiness), não de pessoa, e não aceita
 * hasCredential. Os registros (CRM/RQE ou Crefito) vão em hasCredential e o
 * local de trabalho é a clínica (@id /#organization), com endereço.
 *
 * O @id é /#<slug> (ex.: /#dra-vera-angelo), o mesmo que os artigos do blog
 * citam como autor ou revisor.
 */
const CONSELHO = {
  CRM:     (uf: string | null) => uf
    ? { name: `Conselho Regional de Medicina do Estado de ${uf === 'MG' ? 'Minas Gerais' : uf}`, alternateName: `CRM-${uf}` }
    : { name: 'Conselho Regional de Medicina' },
  Crefito: (regiao: string) => ({ name: `Conselho Regional de Fisioterapia e Terapia Ocupacional da ${regiao}ª Região`, alternateName: `Crefito-${regiao}` }),
}

function credenciais(r: Registro) {
  if (r.conselho === 'Crefito') {
    return [{
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Registro profissional',
      name: formatarRegistro(r),
      identifier: `${r.regiao}/${r.numero}`,
      recognizedBy: { '@type': 'Organization', ...CONSELHO.Crefito(r.regiao) },
    }]
  }
  const uf = confirmado(r.uf)
  const conselho = { '@type': 'Organization', ...CONSELHO.CRM(uf) }
  return [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Registro profissional',
      name: uf ? `CRM-${uf} ${r.numero}` : `CRM ${r.numero}`,
      identifier: r.numero,
      recognizedBy: conselho,
    },
    ...r.rqes.map(rqe => {
      const esp = confirmado(rqe.especialidade)
      return {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Registro de Qualificação de Especialista (RQE)',
        name: esp ? `RQE ${rqe.numero} · ${esp}` : `RQE ${rqe.numero}`,
        identifier: rqe.numero,
        recognizedBy: conselho,
      }
    }),
  ]
}

/**
 * Perfis externos que não aparecem como botão na página do profissional, mas
 * identificam a mesma pessoa para buscadores e IAs.
 */
const PERFIS_EXTERNOS: Record<string, string[]> = {
  'dra-vera-angelo': ['https://www.doctoralia.com.br/vera-angelo-andrade/gastroenterologista/belo-horizonte'],
}

function sameAsDe(p: Profissional): string[] {
  return [...(p.redes ?? []).map(r => r.href), ...(PERFIS_EXTERNOS[p.slug] ?? [])]
}

export function profissionalSchema(p: Profissional, opcoes: { foto?: Foto | null; comPagina?: boolean } = {}) {
  const esp = especialidadeDeExibicao(p)
  return {
    '@context': 'https://schema.org',
    '@type':    'Person',
    '@id':      `${BASE_URL}/#${p.slug}`,
    name:       nomeCompleto(p),
    honorificPrefix: p.tratamento,
    jobTitle:   p.cargo ? `${esp.descricao} · ${p.cargo}` : esp.descricao,
    hasOccupation: { '@type': 'Occupation', name: rotuloProfissao(p) },
    hasCredential: credenciais(p.registro),
    knowsAbout: p.areasDeAtuacao,
    worksFor:   { '@id': CLINICA_ID },
    workLocation: {
      '@type': 'MedicalClinic',
      '@id':   CLINICA_ID,
      name:    'NU.V.E.M Medicina',
      address: {
        '@type':         'PostalAddress',
        streetAddress:   'Rua Ceará, 600, Sala 101',
        addressLocality: 'Belo Horizonte',
        addressRegion:   'MG',
        postalCode:      '30150-310',
        addressCountry:  'BR',
      },
    },
    ...(opcoes.comPagina && { url: `${BASE_URL}/${p.slug}` }),
    ...(sameAsDe(p).length > 0 && { sameAs: sameAsDe(p) }),
    ...(opcoes.foto && { image: `${BASE_URL}${opcoes.foto.src}` }),
  }
}

// Diretora técnica, emitida em todas as páginas pelo layout. Sem foto: a foto
// só entra no schema quando aprovada, junto com a página nova.
export const directorSchema = profissionalSchema(profissionalPorSlug('dra-vera-angelo')!, { comPagina: true })

// ─── Article/MedicalWebPage schema factory ────────────────────────────────────
interface PessoaParaSchema {
  name:       string
  slug?:      string
  crm?:       string
  rqe?:       string[]
  titulacao?: string
  image?:     string
}

interface PostParaSchema {
  title:         string
  slug:          string
  description?:  string
  datePublished?: string
  dataRevisao?:  string
  image?:        string
  author?:       PessoaParaSchema
  revisadoPor?:  PessoaParaSchema
  citations?:    string[]
}

/**
 * A Dra. Vera Ângelo já é emitida globalmente como Person em directorSchema
 * (ver mais abaixo). Quando o autor/revisor do artigo é ela, referenciamos a
 * mesma entidade via @id em vez de duplicar um Person novo: é o padrão
 * correto do schema.org para reaproveitar uma entidade já declarada na página.
 */
function pessoaOuReferencia(pessoa?: PessoaParaSchema) {
  if (!pessoa) return undefined
  if (pessoa.slug === 'dra-vera-angelo') return { '@id': `${BASE_URL}/#dra-vera-angelo` }

  const identifier = []
  if (pessoa.crm) identifier.push({ '@type': 'PropertyValue', name: 'CRM', value: pessoa.crm })
  for (const rqe of pessoa.rqe ?? []) identifier.push({ '@type': 'PropertyValue', name: 'RQE', value: rqe })

  return {
    '@type': 'Person',
    name:    pessoa.name,
    ...(identifier.length > 0 && { identifier }),
    ...(pessoa.titulacao && { honorificSuffix: pessoa.titulacao }),
    ...(pessoa.image && { image: pessoa.image }),
  }
}

export function postSchema(post: PostParaSchema) {
  const author = pessoaOuReferencia(post.author)
  const reviewedBy = pessoaOuReferencia(post.revisadoPor)

  return {
    '@context': 'https://schema.org',
    '@type':    ['MedicalWebPage', 'Article'],
    '@id':      `${BASE_URL}/blog/${post.slug}#article`,
    url:        `${BASE_URL}/blog/${post.slug}`,
    headline:   post.title,
    ...(post.description && { description: post.description }),
    ...(post.datePublished && { datePublished: post.datePublished }),
    dateModified: post.dataRevisao ?? post.datePublished,
    ...(post.image && { image: post.image }),
    isPartOf:  { '@id': `${BASE_URL}/#website` },
    publisher: { '@id': CLINICA_ID },
    ...(author && { author }),
    ...(reviewedBy && { reviewedBy, lastReviewed: post.dataRevisao }),
    ...(post.citations && post.citations.length > 0 && { citation: post.citations }),
  }
}

// ─── FAQPage schema factory ────────────────────────────────────────────────────
type BlocoTextoFaq = { _type?: string; children?: { text?: string }[] }

// O Google exige texto puro no JSON-LD de FAQ: nada de negrito, itálico ou
// marcadores de lista, mesmo quando a resposta é salva como texto formatado.
function textoSimplesDaResposta(resposta: string | BlocoTextoFaq[]): string {
  if (typeof resposta === 'string') return resposta
  return resposta
    .map(bloco => (bloco._type === 'block' ? (bloco.children ?? []).map(c => c.text ?? '').join('') : ''))
    .filter(Boolean)
    .join('\n')
}

export function faqSchema(faqs: { pergunta: string; resposta: string | BlocoTextoFaq[] }[]) {
  return {
    '@context': 'https://schema.org',
    '@type':    'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type':          'Question',
      name:             f.pergunta,
      acceptedAnswer: {
        '@type': 'Answer',
        text:    textoSimplesDaResposta(f.resposta),
      },
    })),
  }
}

// Sem aggregateRating e sem review: a Res. CFM nº 2.336/2023 não permite usar
// avaliações de pacientes (Google, Doctoralia) como publicidade, e o markup
// também não pode trazê-las. O antigo localBusinessSchema (@id /#local) foi
// incorporado ao organizationSchema, que já é MedicalClinic (LocalBusiness).
