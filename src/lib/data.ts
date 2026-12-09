import type { NavItem, Especialidade, Exame, Depoimento } from '@/types'

/**
 * Convênios em destaque para o teaser das páginas de exame: não é a lista
 * completa (essa vive em /convenios-medicos). Existe porque Convênios Médicos
 * está entre as três páginas mais visitadas do site depois da home: a dúvida
 * sobre cobertura do plano surge antes da decisão de agendar, e hoje só é
 * respondida se a pessoa sair da página de exame para procurar por conta própria.
 */

// ─── Navigation ──────────────────────────────────────────────────────────────
// Rótulos vêm de messages/{locale}.json, namespace "nav" (ver Navbar/Footer).
export const NAV_ITEMS: NavItem[] = [
  {
    key: 'clinica',
    href: '/sobre',
    children: [
      { key: 'clinicaSobre',     href: '/sobre' },
      { key: 'clinicaEquipe',    href: '/equipe' },
      { key: 'clinicaQualidade', href: '/gestao-da-qualidade' },
    ],
  },
  {
    key: 'especialidadesLabel',
    href: '/especialidades',
    children: [
      { key: 'gastroenterologia',    href: '/especialidades/gastroenterologia' },
      { key: 'motilidadeDigestiva',  href: '/especialidades/motilidade-digestiva' },
      { key: 'fisioterapiaPelvica',  href: '/especialidades/fisioterapia-pelvica' },
      { key: 'halitose',             href: '/especialidades/halitose' },
      { key: 'pediatria',            href: '/especialidades/pediatria' },
      { key: 'nefrologia',           href: '/especialidades/nefrologia' },
    ],
  },
  {
    key: 'examesLabel',
    href: '/exames',
    children: [
      { key: 'manometriaEsofagica',      href: '/exames/manometria-esofagica' },
      { key: 'manometriaAnorretal',      href: '/exames/manometria-anorretal' },
      { key: 'phmetriaImpedanciometria', href: '/exames/phmetria-impedanciometria' },
      { key: 'testesRespiratorios',      href: '/exames/testes-respiratorios' },
      { key: 'avaliacaoPelvica',         href: '/exames/avaliacao-pelvica' },
      { key: 'preparos',                 href: '/exames/preparos' },
    ],
  },
  { key: 'iso',       href: '/gestao-da-qualidade' },
  { key: 'ensino',    href: '/ensino' },
  { key: 'convenios', href: '/convenios-medicos' },
  { key: 'blog',      href: '/blog' },
]

// ─── Especialidades ───────────────────────────────────────────────────────────
export const ESPECIALIDADES: Especialidade[] = [
  {
    num: '01', slug: 'gastroenterologia',
    title: 'Gastroenterologia',
    desc: 'Equilíbrio intestinal pleno, de sintomas comuns até patologias complexas como SIBO, IMO e DGBI – Distúrbio da Interação Cérebro-Intestino.',
    tags: ['DGBI', 'SIBO / IMO', 'Motilidade'],
    icon: 'Activity',
  },
  {
    num: '02', slug: 'fisioterapia-pelvica',
    title: 'Fisioterapia Pélvica',
    desc: 'Reabilitação do assoalho pélvico, distúrbios da interação cérebro-intestino (DGBI) e incontinência com biofeedback.',
    tags: ['Assoalho Pélvico', 'Biofeedback', 'Reabilitação'],
    icon: 'Globe',
  },
  {
    num: '03', slug: 'halitose',
    title: 'Halitose',
    desc: 'Investigação das causas digestivas do mau hálito, com encaminhamento para odontologia e otorrinolaringologia quando a origem é oral ou nasofaríngea.',
    tags: ['Causas Digestivas', 'Refluxo e SIBO', 'Encaminhamento Integrado'],
    icon: 'Shield',
  },
  {
    num: '04', slug: 'pediatria',
    title: 'Pediatria',
    desc: 'Cuidado integral da saúde digestiva infantil com abordagem acolhedora e integrada à família desde os primeiros anos.',
    tags: ['Saúde Infantil', 'Digestivo', 'Prevenção'],
    icon: 'Users',
  },
  {
    num: '05', slug: 'nefrologia',
    title: 'Nefrologia',
    desc: 'Diagnóstico e tratamento especializado de doenças renais com prevenção e suporte multidisciplinar integrado.',
    tags: ['Saúde Renal', 'Prevenção', 'Suporte Integral'],
    icon: 'Heart',
  },
  {
    num: '06', slug: 'motilidade-digestiva',
    title: 'Motilidade Digestiva',
    desc: 'Avaliação avançada de distúrbios esofágicos e intestinais com manometria, pHmetria e impedanciopHmetria esofágica.',
    tags: ['Distúrbios Esofágicos', 'Refluxo', 'Alta Resolução'],
    icon: 'Star',
  },
]

// ─── PDF por exame ────────────────────────────────────────────────────────────
export const EXAM_PDFS: Record<string, string> = {
  'manometria-esofagica':      '/pdfs/preparo-manometria-esofagica-v2.pdf',
  'manometria-anorretal':      '/pdfs/preparo-manometria-anorretal-v2.pdf',
  'phmetria-impedanciometria': '/pdfs/preparo-phmetria-esofagica-v2.pdf',
  'testes-respiratorios':      '/pdfs/preparo-teste-respiratorio-sibo-imo-v2.pdf',
  'avaliacao-pelvica':         '/pdfs/preparo-avaliacao-pelvica-v2.pdf',
}

/** Exame com mais de um preparo na mesma página: o PDF principal e os outros, com o nome de cada um. */
type NomePdf = string | { 'pt-BR': string; en: string; es: string }
export const EXAM_PDFS_EXTRA: Record<string, { nomePrincipal: NomePdf; outros: { nome: NomePdf; href: string }[] }> = {
  'phmetria-impedanciometria': {
    nomePrincipal: 'pHmetria',
    outros: [
      { nome: 'ImpedanciopHmetria', href: '/pdfs/preparo-impedanciophmetria-v2.pdf' },
      { nome: { 'pt-BR': 'Pediátrica', en: 'Pediatric', es: 'Pediátrica' }, href: '/pdfs/preparo-phmetria-pediatrica-v2.pdf' },
    ],
  },
}

export function nomePdf(nome: NomePdf | undefined, locale: 'pt-BR' | 'en' | 'es'): string | undefined {
  return typeof nome === 'string' || nome === undefined ? nome : nome[locale]
}

// ─── Exames ───────────────────────────────────────────────────────────────────
export const EXAMES: Exame[] = [
  {
    id: 'manometria-esofagica', num: '01',
    title: 'Manometria Esofágica',
    subtitle: 'Alta Resolução e Convencional · Esôfago',
    tag: 'Alta Resolução',
    seoTitle: 'Manometria Esofágica em Belo Horizonte',
    seoDescription: 'Manometria esofágica de alta resolução e convencional em Belo Horizonte, sem sedação. Diagnóstico de acalasia, disfagia e refluxo. Certificação ISO 9001.',
    desc: [
      'Avalia com precisão a motilidade do esôfago e a função do esfíncter esofágico inferior, sendo essencial no diagnóstico de acalasia, disfagia e refluxo gastroesofágico.',
      'Realizada em alta resolução (24 canais) ou pelo método convencional (8 canais), conforme a indicação médica. Equipamentos atualizados com mapeamento da pressão esofágica. Laudos emitidos em clínica com gestão certificada pela norma ISO 9001.',
    ],
    info: [
      { icon: 'Clock',   text: 'Duração: 10 a 20 minutos (cerca de 2 h na clínica)' },
      { icon: 'Shield',  text: 'Certificação ISO 9001, padrão internacional' },
      { icon: 'Check',   text: 'Preparo específico · sem sedação' },
    ],
  },
  {
    id: 'manometria-anorretal', num: '02',
    title: 'Manometria Anorretal',
    subtitle: 'Alta Resolução · Canal Anal',
    tag: 'Alta Resolução',
    seoTitle: 'Manometria Anorretal em Belo Horizonte',
    seoDescription: 'Manometria anorretal em Belo Horizonte para incontinência fecal, constipação crônica e avaliação do assoalho pélvico. Certificação ISO 9001.',
    desc: [
      'Avalia a função dos esfíncteres do canal anal e reto, sendo fundamental no diagnóstico de incontinência fecal, constipação crônica e distúrbios do assoalho pélvico.',
      'Protocolo completo com biofeedback integrado. Equipamentos atualizados e laudos emitidos em clínica com gestão certificada pela norma ISO 9001.',
    ],
    info: [
      { icon: 'Clock',   text: 'Duração: 40 a 60 minutos' },
      { icon: 'Shield',  text: 'Certificação ISO 9001, padrão internacional' },
      { icon: 'Check',   text: 'Preparo com enema · sem sedação' },
    ],
  },
  {
    id: 'phmetria-impedanciometria', num: '03',
    title: 'pHmetria e ImpedanciopHmetria Esofágica',
    subtitle: 'Monitoramento 24h',
    tag: 'Monitoramento 24h',
    seoTitle: 'pHmetria e ImpedanciopHmetria Esofágica em Belo Horizonte',
    seoDescription: 'pHmetria esofágica e impedanciopHmetria esofágica (24h) em Belo Horizonte. Diagnóstico de refluxo ácido e não ácido refratário ao tratamento.',
    desc: [
      'Monitoramento ambulatorial que registra episódios de refluxo ácido e não-ácido ao longo de 24 horas, correlacionando sintomas com eventos de refluxo em atividade normal.',
      'A impedanciopHmetria detecta refluxo independente do pH, sendo essencial nos casos de refluxo refratário ao tratamento convencional.',
    ],
    info: [
      { icon: 'Clock',  text: 'Monitoramento ambulatorial de 24 horas' },
      { icon: 'Check',  text: 'Atividade normal durante todo o exame' },
    ],
  },
  {
    id: 'testes-respiratorios', num: '04',
    title: 'Testes Respiratórios',
    subtitle: 'H₂ · CH₄ · H₂S · H. pylori',
    tag: 'Não Invasivo',
    seoTitle: 'Testes Respiratórios: SIBO e H. Pylori em Belo Horizonte',
    seoDescription: 'Testes respiratórios não invasivos em Belo Horizonte para SIBO, IMO, H. pylori e intolerâncias alimentares. Sem sedação, resultado em um único exame.',
    desc: [
      'Diagnóstico de SIBO, IMO, intolerâncias alimentares e H. pylori por análise do ar exalado. Sem coleta de sangue.',
      'Os testes medem H₂, CH₄ e H₂S no ar expirado e ajudam o médico a investigar SIBO, IMO, intolerâncias e infecção por H. pylori.',
    ],
    info: [
      { icon: 'Check',  text: 'Sem coleta de sangue · sem sedação' },
      { icon: 'Clock',  text: 'Duração: 2-3 horas conforme substrato' },
    ],
  },
  {
    id: 'avaliacao-pelvica', num: '05',
    title: 'Avaliação Pélvica',
    subtitle: 'Biofeedback e Eletromiografia',
    tag: 'Especialidade Integrada',
    seoTitle: 'Avaliação Pélvica com Biofeedback em Belo Horizonte',
    seoDescription: 'Avaliação do assoalho pélvico com biofeedback e eletromiografia em Belo Horizonte. Integração entre gastroenterologia e fisioterapia pélvica.',
    desc: [
      'Avaliação funcional completa do assoalho pélvico com biofeedback eletromiográfico para diagnóstico e reabilitação de disfunções pélvicas, incontinência e constipação obstrutiva.',
    ],
    info: [
      { icon: 'Check', text: 'Integração GI + Fisioterapia Pélvica' },
      { icon: 'Check', text: 'Abordagem não invasiva e humanizada' },
    ],
  },
]

// ─── Depoimentos ─────────────────────────────────────────────────────────────
export const DEPOIMENTOS: Depoimento[] = [
  {
    id: '1', initials: 'VR', stars: 5, name: 'Vinnie Riego', role: 'Paciente da clínica',
    text: 'Atendimento excelente do início ao fim. A estrutura da clínica é moderna, bem equipada e transmite bastante confiança. São especialistas que realmente buscam a causa do problema, não só os sintomas.',
  },
  {
    id: '2', initials: 'DM', stars: 5, name: 'Débora Melo', role: 'Profissional de saúde · Curso Hands-On',
    text: 'A clínica Nuvem conta com uma estrutura incrível e o curso de teste respiratório foi maravilhoso, sem defeitos! Obrigada Dra. Vera e equipe pela recepção e acolhimento!',
  },
  {
    id: '3', initials: 'FC', stars: 5, name: 'Fernando Covezzi', role: 'Médico · Treinamento NU.V.E.M Ensino',
    text: 'Dra. Vera é extremamente didática e prática. Vale a pena o investimento e o deslocamento para BH. Se você pretende trabalhar com testes respiratórios, precisa desse curso.',
  },
  {
    id: '4', initials: 'HM', stars: 5, name: 'Heitor Maciel', role: 'Paciente',
    text: 'Ótimo atendimento, bem humanos. Só tenho a agradecer à Dra. Vera e toda a equipe pela atenção e cuidado durante todo o atendimento.',
  },
  {
    id: '5', initials: 'JC', stars: 5, name: 'Jéssica Cronemberger', role: 'Profissional · Ensino',
    text: 'Excelente curso e muito completo, tanto na parte teórica quanto na prática. A estrutura da clínica é impecável e a didática da Dra. Vera faz toda a diferença.',
  },
  {
    id: '6', initials: 'SN', stars: 5, name: 'Suzete Notaroberto', role: 'Profissional de saúde',
    text: 'Minha experiência foi excelente em todos os sentidos. Aulas maravilhosas, atualizadas, didáticas e práticas. Voltarei com certeza!',
  },
]

// ─── Contato ──────────────────────────────────────────────────────────────────
export const CONTATO = {
  telefone:    '(31) 2537-3131',
  whatsapp:    '(31) 99726-1029',
  whatsappUrl: 'https://wa.me/553197261029',
  email:       'contato@nuvemmedicina.com.br',
  endereco:    'Rua Ceará, 600 – Sala 101',
  bairro:      'Santa Efigênia, Belo Horizonte – MG',
  cep:         'CEP 30150-310',
  horario:     'Segunda a quinta, das 7h às 17h30 · Sexta, das 7h às 16h30',
  maps:        'https://goo.gl/maps/BELYyu7yUHd41gdc8',
  // Perfil da clínica no Google (Perfil da Empresa / Maps), endereço estável pelo
  // ID do lugar. Usado no sameAs e no hasMap do JSON-LD e no llms.txt.
  googlePerfil: 'https://maps.google.com/?cid=7531971760716916228',
  instagram:   'https://www.instagram.com/nuvemmedicina/',
  youtube:     'https://www.youtube.com/@NuvemMedicina',
  crmClinica:  'CRM-MG 20532',
  cnpj:        '42.678.705/0001-02',
  diretora: {
    nome: 'Dra. Vera Ângelo',
    crm:  'CRM-MG 22284',
    rqe:  'RQE 10411 · RQE 22736',
  },
}
