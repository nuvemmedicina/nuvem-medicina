/**
 * Conteúdo detalhado de cada exame (página /exames/[slug]), por idioma.
 * pt-BR é a fonte original (movida de
 * src/app/[locale]/exames/[slug]/page.tsx); en/es são traduções por IA.
 *
 * ATENÇÃO: as seções `preparo`/`preparoCards` contêm instruções clínicas
 * (jejum, suspensão de medicamentos, dieta) traduzidas por IA. Recomenda-se
 * revisão da equipe clínica (Dra. Vera Ângelo) antes de considerar
 * definitivas as versões en/es: erros aqui afetam o preparo real do
 * paciente para o exame.
 */
import type { AppLocale } from '@/i18n/routing'

export interface PreparoCard {
  icon:      string
  title:     string
  body:      string
  badge?:    string
  section?:  string
  variant?:  'default' | 'warning' | 'permitted'
}

export interface Faq { pergunta: string; resposta: string }

export interface ExameDetailData {
  indicacoes:    string[]
  preparo:       string[]
  preparoCards?: PreparoCard[]
  photos?:       { src: string; alt: string }[]
  video?:        { embed: string; title: string; short?: boolean }
  espRel:        string[]
  faqs:          Faq[]
}

// ─── Português (fonte original) ───────────────────────────────────────────

const DETAIL_PT: Record<string, ExameDetailData> = {
  'manometria-esofagica': {
    indicacoes: [
      'Disfagia (dificuldade de deglutição)',
      'Suspeita de acalasia ou outros distúrbios motores esofágicos',
      'Refluxo gastroesofágico refratário ao tratamento',
      'Avaliação pré e pós-operatória de cirurgia antirrefluxo',
      'Dor torácica de causa não cardíaca',
      'Suspeita de espasmo difuso do esôfago',
    ],
    faqs: [
      { pergunta: 'O que é a manometria esofágica?', resposta: 'É um exame que mede a pressão e a coordenação dos movimentos musculares do esôfago durante a deglutição, avaliando se os músculos e o esfíncter esofágico inferior funcionam corretamente.' },
      { pergunta: 'A manometria esofágica dói?', resposta: 'Não é um exame doloroso, mas pode causar desconforto leve durante a passagem do cateter fino pelo nariz até o esôfago. A maioria dos pacientes tolera bem o procedimento.' },
      { pergunta: 'Quanto tempo dura o exame?', resposta: 'O exame dura de 10 a 20 minutos. Contando a recepção e o preparo, a permanência na clínica é de cerca de 2 horas.' },
      { pergunta: 'Precisa de sedação ou anestesia?', resposta: 'Não. O exame é realizado sem sedação, em ambiente ambulatorial, com aplicação apenas de um gel anestésico local no nariz para maior conforto.' },
      { pergunta: 'Quando o médico costuma solicitar esse exame?', resposta: 'É indicado em casos de dificuldade para engolir, suspeita de acalasia, refluxo persistente sem resposta ao tratamento, dor torácica sem causa cardíaca e antes de cirurgias antirrefluxo.' },
      { pergunta: 'Onde fazer manometria esofágica em Belo Horizonte?', resposta: 'A NU.V.E.M Medicina realiza manometria esofágica de alta resolução e convencional na Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. O agendamento é feito pelo telefone (31) 2537-3131 ou pelo WhatsApp (31) 99726-1029, com o pedido médico em mãos. Antes do exame, siga as orientações de preparo desta página.' },
    ],
    preparo: [
      'Jejum absoluto (inclusive de água) a partir das 22h da noite anterior ao exame',
      'Suspender Bromoprida, Domperidona, Metoclopramida ou similares 48 horas antes (com orientação médica)',
      'Usar roupa confortável',
      'Comparecer com o pedido médico, a guia do convênio e exames anteriores',
    ],
    preparoCards: [
      { section: 'Suspensão de Medicamentos', icon: '💊', badge: '48h antes',        title: 'Procinéticos',           body: 'Suspender Bromoprida, Domperidona e Metoclopramida. Se houver dor torácica, suspender também Dilacoron, Isordil, Cardizem e Diltiazem; consulte seu médico.' },
      { section: 'Suspensão de Medicamentos', icon: '✅', badge: 'Véspera até 22h',   title: 'Medicamentos Permitidos', body: 'IBPs (Omeprazol, Pantoprazol, Lansoprazol), antiácidos, Sucrafilm e Lufta Gastro Pro podem ser usados na véspera, até as 22h.', variant: 'permitted' },
      { section: 'Suspensão de Medicamentos', icon: '⚠️',                             title: 'Uso Contínuo',           body: 'Medicamentos para hipertensão, diabetes, problemas pulmonares e cardiológicos podem ser tomados normalmente.', variant: 'warning' },
      { section: 'Preparação para o Jejum',   icon: '🍽️', badge: 'A partir das 22h', title: 'Jejum Absoluto',         body: 'Jejum absoluto a partir das 22h da noite anterior ao exame, inclusive água.' },
      { section: 'Preparação para o Jejum',   icon: '🩺',                             title: 'Casos Especiais',        body: 'Para crianças, idosos e diabéticos, o tempo de jejum será avaliado individualmente no agendamento.' },
      { section: 'No Dia do Exame',           icon: '🆔',                             title: 'Documentação',           body: 'Traga documento com foto, pedido médico original, carteirinha e a guia ou o número de autorização do convênio.' },
      { section: 'No Dia do Exame',           icon: '📄',                             title: 'Exames Anteriores',      body: 'Leve resultado da última endoscopia digestiva ou Raio-X contrastado do esôfago, se possuir.' },
      { section: 'No Dia do Exame',           icon: '👕',                             title: 'Vestimenta',             body: 'Use roupas confortáveis com abertura frontal. Evite camisas de gola alta.' },
      { section: 'No Dia do Exame',           icon: '⏰',                             title: 'Horário',                body: 'Chegue com 15 minutos de antecedência para os trâmites de cadastro e recepção.' },
    ],
    video: { embed: 'https://www.youtube.com/embed/0CS9j6SrcXU', title: 'Manometria Esofágica | NU.V.E.M Medicina', short: true },
    espRel: ['motilidade-digestiva', 'gastroenterologia'],
  },
  'manometria-anorretal': {
    indicacoes: [
      'Incontinência fecal',
      'Constipação crônica refratária',
      'Distúrbios do assoalho pélvico',
      'Suspeita de doença de Hirschsprung',
      'Avaliação pré e pós-operatória de cirurgia anorretal',
      'Complementar à avaliação pélvica funcional',
    ],
    preparo: [
      'Aplicar 02 MINILAX (microenema de uso retal) 2 horas antes do exame',
      'Não é necessário jejum; prefira uma refeição leve algumas horas antes',
      'Usar roupa confortável e calça que possa ser abaixada',
      'Comparecer com o pedido médico, a guia do convênio e exames anteriores',
      'Continuar os medicamentos de uso contínuo, salvo orientação do seu médico',
    ],
    preparoCards: [
      { icon: '🚿', badge: '2h antes',     title: 'Preparo Intestinal', body: 'Aplique 02 MINILAX (microenema de uso retal) 2 horas antes do exame. Fique próximo a um banheiro: a evacuação geralmente ocorre em poucos minutos.' },
      { icon: '🍽️', title: 'Sem Jejum',    body: 'Não é necessário jejum. Sugere-se uma refeição leve algumas horas antes, evitando alimentos que causem gases ou desconforto intestinal.' },
      { icon: '👕', title: 'Vestimenta',    body: 'Use roupa confortável e calça que possa ser abaixada com facilidade.' },
      { icon: '📋', title: 'Documentos',    body: 'Traga o pedido médico e exames anteriores disponíveis (ultrassom pélvico, manometria prévia).' },
      { icon: '💊', title: 'Medicamentos',  body: 'Continue os medicamentos de uso contínuo, a menos que seu médico oriente o contrário, e informe à equipe todos os medicamentos em uso.' },
    ],
    faqs: [
      { pergunta: 'O que é a manometria anorretal?', resposta: 'É um exame que mede a força e a coordenação dos músculos do ânus e do reto, avaliando a função dos esfíncteres durante o repouso e a evacuação.' },
      { pergunta: 'A manometria anorretal dói?', resposta: 'Não é dolorosa, apenas desconfortável durante a introdução de um cateter fino e flexível no canal anal. A maioria dos pacientes relata boa tolerância.' },
      { pergunta: 'Quanto tempo dura o exame?', resposta: 'O exame dura entre 40 e 60 minutos, incluindo a avaliação da pressão de repouso, contração voluntária e esforço evacuatório. Contando a recepção e o preparo, a permanência na clínica é de cerca de 2 horas.' },
      { pergunta: 'Preciso fazer algum preparo especial?', resposta: 'Sim. Aplique 02 MINILAX (microenema de uso retal, vendido sem receita) 2 horas antes do exame. Não é necessário jejum.' },
      { pergunta: 'Para que serve esse exame?', resposta: 'É usado para investigar incontinência fecal, constipação crônica refratária, distúrbios do assoalho pélvico e suspeita de doença de Hirschsprung.' },
      { pergunta: 'Onde fazer manometria anorretal em Belo Horizonte?', resposta: 'A NU.V.E.M Medicina realiza manometria anorretal na Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. O agendamento é feito pelo telefone (31) 2537-3131 ou pelo WhatsApp (31) 99726-1029, com o pedido médico em mãos. Antes do exame, siga as orientações de preparo desta página.' },
    ],
    espRel: ['motilidade-digestiva', 'fisioterapia-pelvica'],
  },
  'phmetria-impedanciometria': {
    indicacoes: [
      'Suspeita de DRGE refratária ao tratamento',
      'Sintomas atípicos de refluxo (tosse, rouquidão)',
      'Avaliação pré e pós-operatória antirrefluxo',
      'Refluxo não ácido suspeito',
      'Correlação de sintomas com eventos de refluxo',
    ],
    preparo: [
      'Suspender medicamentos para refluxo (IBPs) 10 dias antes, com orientação médica',
      'Suspender Bromoprida, Domperidona ou similares 48 horas antes',
      'Antiácidos comuns (Sucrafilm, Lufta Gastro Pro) podem ser usados até as 22h da véspera',
      'Jejum absoluto: pHmetria, de 6 a 8 horas antes da instalação; impedanciopHmetria, a partir das 22h da véspera',
      'Manter atividade normal durante o monitoramento',
    ],
    preparoCards: [
      { icon: '💊', badge: '10 dias antes', title: 'Protetores Gástricos', body: 'Suspender IBPs (Omeprazol, Pantoprazol, Lansoprazol, Esomeprazol) somente com orientação do médico solicitante. Como alternativa, podem ser usados antiácidos comuns (Sucrafilm ou Lufta Gastro Pro).' },
      { icon: '💊', badge: '48h antes',     title: 'Procinéticos',         body: 'Suspender Bromoprida, Domperidona ou medicamentos similares.' },
      { icon: '✅', badge: 'Até 22h',       title: 'Antiácidos',           body: 'Antiácidos comuns (Sucrafilm ou Lufta Gastro Pro) podem ser usados, no máximo até as 22h da véspera.', variant: 'permitted' },
      { icon: '🍽️', title: 'Jejum Absoluto',  body: 'pHmetria: jejum absoluto (inclusive de água) de 6 a 8 horas antes da instalação. ImpedanciopHmetria: jejum absoluto a partir das 22h da véspera. Após a instalação, alimente-se normalmente.' },
      { icon: '📋', title: 'Manometria Prévia', body: 'Para a impedanciopHmetria, é obrigatório ter feito a manometria esofágica antes. A pHmetria pelo convênio precisa da autorização prévia (guia).' },
      { icon: '🚿', title: 'Banho',          body: 'Tome banho antes de ir para a clínica: depois da colocação do aparelho, não é permitido tomar banho nem molhar o aparelho.' },
      { icon: '👕', title: 'Vestimenta',    body: 'Use blusa de botão frontal: o gravador portátil ficará preso ao seu corpo durante as 24 horas de monitoramento.' },
      { icon: '🏠', title: 'Rotina Normal', body: 'Mantenha sua rotina habitual de trabalho e atividades domésticas durante todo o exame.' },
      { icon: '📝', title: 'Diário do Exame', body: 'Registre sintomas, horários das refeições e posições no diário fornecido pela clínica: é essencial para o laudo.' },
    ],
    photos: [
      { src: '/images/phmetria-1.webp', alt: 'Equipamentos AL-3 e AL-4 ZpH para pHmetria e impedânciometria' },
      { src: '/images/phmetria-2.webp', alt: 'Paciente utilizando o gravador portátil durante o monitoramento de 24h' },
    ],
    faqs: [
      { pergunta: 'O que é a pHmetria e impedânciometria?', resposta: 'É um monitoramento ambulatorial de 24 horas que registra episódios de refluxo ácido e não ácido através de um cateter fino, correlacionando os eventos com os sintomas relatados pelo paciente.' },
      { pergunta: 'É incômodo usar o aparelho por 24 horas?', resposta: 'Pode causar um leve desconforto na garganta nas primeiras horas, mas o gravador é portátil e permite manter as atividades normais do dia a dia durante todo o monitoramento.' },
      { pergunta: 'Preciso ficar internado durante o exame?', resposta: 'Não. O exame é totalmente ambulatorial: o paciente volta para casa com o gravador portátil e retorna à clínica no dia seguinte para a retirada do equipamento.' },
      { pergunta: 'Quando esse exame é indicado?', resposta: 'É indicado em casos de refluxo refratário ao tratamento, sintomas atípicos como tosse crônica e rouquidão, e na avaliação pré e pós-operatória de cirurgia antirrefluxo.' },
      { pergunta: 'Preciso de preparo para a pHmetria?', resposta: 'Sim. Na pHmetria, o jejum absoluto é de 6 a 8 horas antes da instalação; na impedanciopHmetria, a partir das 22h da véspera. Os protetores gástricos (IBPs) são suspensos 10 dias antes, conforme orientação do médico solicitante. As orientações completas estão na seção de preparo desta página e nos PDFs de preparo.' },
      { pergunta: 'A pHmetria pode ser feita em crianças?', resposta: 'Sim. A NU.V.E.M Medicina realiza a pHmetria esofágica pediátrica de 24 horas em crianças a partir de 4 meses. É preciso pedido médico, e o responsável legal acompanha a criança durante todo o exame. A instalação é feita às 8h, de segunda a quinta-feira. O preparo pediátrico está no PDF desta página.' },
      { pergunta: 'Onde fazer pHmetria e impedanciopHmetria em Belo Horizonte?', resposta: 'A NU.V.E.M Medicina realiza pHmetria e impedanciopHmetria esofágica de 24 horas na Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. O agendamento é feito pelo telefone (31) 2537-3131 ou pelo WhatsApp (31) 99726-1029, com o pedido médico em mãos.' },
    ],
    espRel: ['motilidade-digestiva', 'gastroenterologia', 'pediatria'],
  },
  'testes-respiratorios': {
    indicacoes: [
      'Suspeita de SIBO (supercrescimento bacteriano no intestino delgado)',
      'Suspeita de IMO (supercrescimento de metanogênicos)',
      'Intolerância à lactose ou frutose',
      'Diagnóstico de infecção por H. pylori',
      'Síndrome do intestino irritável para investigação etiológica',
      'Confirmação de erradicação após antibioticoterapia',
      'Investigação de gases intestinais (H₂, CH₄, H₂S)',
    ],
    preparo: [
      'SIBO, IMO e intolerâncias: jejum absoluto de 12 horas (água até a meia-noite)',
      'Dieta específica nas 24 horas anteriores ao exame',
      'Suspender antibióticos 30 dias antes e análogos de GLP-1 e Nitazoxanida 3 semanas antes (com orientação médica)',
      'Não fumar, não mascar chiclete e não fazer exercícios no dia do exame',
      'H. pylori: jejum de 2 horas, inclusive de água',
    ],
    faqs: [
      { pergunta: 'O que é o teste respiratório?', resposta: 'É um exame não invasivo que mede a concentração de gases (hidrogênio, metano e gás sulfídrico) no ar exalado para diagnosticar SIBO, IMO, intolerâncias alimentares e infecção por H. pylori.' },
      { pergunta: 'O teste respiratório dói?', resposta: 'Não. Não há agulhas, cortes ou desconforto: o paciente apenas sopra em um bocal a intervalos regulares durante o exame.' },
      { pergunta: 'Quanto tempo dura o teste respiratório?', resposta: 'O teste para SIBO e IMO dura cerca de 2 horas; o de intolerâncias, cerca de 3 horas. A permanência na clínica pode chegar a 4 horas. O teste para H. pylori dura cerca de 30 minutos.' },
      { pergunta: 'Quais doenças o teste respiratório consegue detectar?', resposta: 'O exame detecta SIBO (supercrescimento bacteriano no intestino delgado), IMO, intolerância à lactose e frutose, e infecção por H. pylori, entre outras condições.' },
      { pergunta: 'Preciso de algum preparo antes do exame?', resposta: 'Sim. Para SIBO, IMO e intolerâncias, jejum absoluto de 12 horas e dieta específica nas 24 horas anteriores. Para H. pylori, jejum de 2 horas, inclusive de água. Os guias completos de preparo estão disponíveis em PDF para download.' },
      { pergunta: 'Onde fazer teste respiratório em Belo Horizonte?', resposta: 'A NU.V.E.M Medicina realiza testes respiratórios para investigação de SIBO, IMO, H. pylori e intolerâncias alimentares na Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. O agendamento é feito pelo telefone (31) 2537-3131 ou pelo WhatsApp (31) 99726-1029, com o pedido médico em mãos.' },
    ],
    espRel: ['gastroenterologia', 'pediatria'],
  },
  'avaliacao-pelvica': {
    indicacoes: [
      'Incontinência urinária ou fecal',
      'Disfunção do assoalho pélvico',
      'Constipação obstrutiva',
      'Dor pélvica crônica',
      'Pré e pós-operatório pélvico',
      'Complementar à manometria anorretal',
    ],
    preparo: [
      'Usar roupa confortável',
      'Não é necessário jejum',
      'Comparecer com exames anteriores se houver',
      'Informar uso de medicamentos',
    ],
    preparoCards: [
      { icon: '🍽️', title: 'Sem Jejum',        body: 'Não é necessário jejum. Pode se alimentar normalmente antes do exame.' },
      { icon: '👕', title: 'Vestimenta',        body: 'Use roupa confortável e de fácil remoção para facilitar a avaliação.' },
      { icon: '🚿', title: 'Higiene',           body: 'Realize higiene íntima normal no dia do exame. Não é necessário nenhum preparo especial.' },
      { icon: '📋', title: 'Exames Anteriores', body: 'Traga exames anteriores se houver (manometria anorretal, ultrassom pélvico, urodinâmica).' },
      { icon: '💊', title: 'Medicamentos',      body: 'Informe à equipe o uso de qualquer medicamento, especialmente os que afetam a musculatura.' },
    ],
    faqs: [
      { pergunta: 'O que é a avaliação pélvica?', resposta: 'É um exame funcional do assoalho pélvico realizado com biofeedback eletromiográfico, que mede a atividade muscular durante o repouso, contração e esforço.' },
      { pergunta: 'A avaliação pélvica dói?', resposta: 'Não. É um exame indolor e não invasivo, conduzido com sensores externos ou internos de baixa complexidade.' },
      { pergunta: 'Quanto tempo dura o exame?', resposta: 'A avaliação pélvica completa dura entre 40 e 60 minutos.' },
      { pergunta: 'Para quem é indicada essa avaliação?', resposta: 'É indicada para pacientes com incontinência urinária ou fecal, disfunção do assoalho pélvico, constipação obstrutiva e dor pélvica crônica.' },
      { pergunta: 'Preciso de algum preparo especial?', resposta: 'Não. Basta usar roupas confortáveis; não é necessário jejum nem preparo intestinal.' },
      { pergunta: 'Onde fazer avaliação pélvica em Belo Horizonte?', resposta: 'A NU.V.E.M Medicina realiza a avaliação do assoalho pélvico com biofeedback na Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte, integrada à fisioterapia pélvica da clínica. O agendamento é feito pelo telefone (31) 2537-3131 ou pelo WhatsApp (31) 99726-1029, com o pedido médico em mãos.' },
    ],
    espRel: ['fisioterapia-pelvica'],
  },
}

// ─── English ───────────────────────────────────────────────────────────────

const DETAIL_EN: Record<string, ExameDetailData> = {
  'manometria-esofagica': {
    indicacoes: [
      'Dysphagia (difficulty swallowing)',
      'Suspected achalasia or other esophageal motor disorders',
      'Gastroesophageal reflux refractory to treatment',
      'Pre- and post-operative evaluation of anti-reflux surgery',
      'Chest pain with no cardiac cause',
      'Suspected diffuse esophageal spasm',
    ],
    faqs: [
      { pergunta: 'What is esophageal manometry?', resposta: 'It’s an exam that measures the pressure and coordination of the esophagus’s muscular movements during swallowing, evaluating whether the muscles and lower esophageal sphincter work correctly.' },
      { pergunta: 'Does esophageal manometry hurt?', resposta: 'It’s not a painful exam, but it can cause mild discomfort while the thin catheter passes through the nose into the esophagus. Most patients tolerate the procedure well.' },
      { pergunta: 'How long does the exam take?', resposta: 'The exam takes 10 to 20 minutes. Including check-in and preparation, you will spend about 2 hours at the clinic.' },
      { pergunta: 'Do I need sedation or anesthesia?', resposta: 'No. The exam is performed without sedation, in an outpatient setting, with only a local anesthetic gel applied to the nose for comfort.' },
      { pergunta: 'When does a doctor usually order this exam?', resposta: 'It’s indicated for difficulty swallowing, suspected achalasia, persistent reflux unresponsive to treatment, chest pain with no cardiac cause, and before anti-reflux surgery.' },
      { pergunta: 'Where can I have esophageal manometry in Belo Horizonte?', resposta: 'NU.V.E.M Medicina performs high-resolution and conventional esophageal manometry at Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. Appointments can be booked by phone at +55 31 2537-3131 or on WhatsApp at +55 31 99726-1029, with the medical referral at hand. Before the exam, follow the preparation instructions on this page.' },
    ],
    preparo: [
      'Absolute fasting (including water) from 10pm the night before the exam',
      'Suspend Bromopride, Domperidone, Metoclopramide or similar 48 hours before (with medical guidance)',
      'Wear comfortable clothing',
      'Bring your medical referral, insurance authorization and previous exams',
    ],
    preparoCards: [
      { section: 'Medication Suspension', icon: '💊', badge: '48h before',            title: 'Prokinetics',           body: 'Suspend Bromopride, Domperidone and Metoclopramide. If you have chest pain, also suspend Dilacoron, Isordil, Cardizem and Diltiazem; consult your doctor.' },
      { section: 'Medication Suspension', icon: '✅', badge: 'Night before, until 10pm', title: 'Allowed Medications', body: 'PPIs (Omeprazole, Pantoprazole, Lansoprazole), antacids, Sucrafilm and Lufta Gastro Pro can be used the night before, until 10pm.', variant: 'permitted' },
      { section: 'Medication Suspension', icon: '⚠️',                                   title: 'Ongoing Use',         body: 'Medications for hypertension, diabetes, lung and heart conditions can be taken normally.', variant: 'warning' },
      { section: 'Fasting Preparation',   icon: '🍽️', badge: 'From 10pm',            title: 'Absolute Fasting',      body: 'Absolute fasting from 10pm the night before the exam, including water.' },
      { section: 'Fasting Preparation',   icon: '🩺',                                   title: 'Special Cases',       body: 'For children, elderly patients and diabetics, fasting time will be assessed individually when scheduling.' },
      { section: 'On Exam Day',           icon: '🆔',                                   title: 'Documentation',       body: 'Bring a photo ID, the original medical referral, your insurance card and the insurance authorization (guide or number).' },
      { section: 'On Exam Day',           icon: '📄',                                   title: 'Previous Exams',      body: 'Bring the result of your last upper endoscopy or contrast esophagram, if you have one.' },
      { section: 'On Exam Day',           icon: '👕',                                   title: 'Clothing',            body: 'Wear comfortable clothing with a front opening. Avoid high-neck shirts.' },
      { section: 'On Exam Day',           icon: '⏰',                                   title: 'Arrival Time',        body: 'Arrive 15 minutes early for registration and check-in.' },
    ],
    video: { embed: 'https://www.youtube.com/embed/0CS9j6SrcXU', title: 'Esophageal Manometry | NU.V.E.M Medicina', short: true },
    espRel: ['motilidade-digestiva', 'gastroenterologia'],
  },
  'manometria-anorretal': {
    indicacoes: [
      'Fecal incontinence',
      'Refractory chronic constipation',
      'Pelvic floor disorders',
      'Suspected Hirschsprung’s disease',
      'Pre- and post-operative evaluation of anorectal surgery',
      'Complementary to functional pelvic assessment',
    ],
    preparo: [
      'Apply 2 MINILAX (rectal micro-enema) 2 hours before the exam',
      'Fasting is not required; a light meal a few hours before is suggested',
      'Wear comfortable clothing and pants that can be easily lowered',
      'Bring your medical referral, insurance authorization and previous exams',
      'Keep taking your regular medications, unless your doctor says otherwise',
    ],
    preparoCards: [
      { icon: '🚿', badge: '2h before',   title: 'Bowel Preparation', body: 'Apply 2 MINILAX (rectal micro-enema) 2 hours before the exam. Stay close to a bathroom: evacuation usually happens within a few minutes.' },
      { icon: '🍽️', title: 'No Fasting',  body: 'Fasting is not required. A light meal a few hours before is suggested, avoiding foods that cause gas or bowel discomfort.' },
      { icon: '👕', title: 'Clothing',     body: 'Wear comfortable clothing and pants that can be easily lowered.' },
      { icon: '📋', title: 'Documents',    body: 'Bring your medical referral and any available previous exams (pelvic ultrasound, prior manometry).' },
      { icon: '💊', title: 'Medications',  body: 'Keep taking your regular medications unless your doctor says otherwise, and inform staff of all medications in use.' },
    ],
    faqs: [
      { pergunta: 'What is anorectal manometry?', resposta: 'It’s an exam that measures the strength and coordination of the anal and rectal muscles, evaluating sphincter function at rest and during evacuation.' },
      { pergunta: 'Does anorectal manometry hurt?', resposta: 'It’s not painful, only uncomfortable during the introduction of a thin, flexible catheter into the anal canal. Most patients report good tolerance.' },
      { pergunta: 'How long does the exam take?', resposta: 'The exam takes between 40 and 60 minutes, including the assessment of resting pressure, voluntary contraction and evacuation effort. Including check-in and preparation, you will spend about 2 hours at the clinic.' },
      { pergunta: 'Do I need any special preparation?', resposta: 'Yes. Apply 2 MINILAX (a rectal micro-enema sold without prescription) 2 hours before the exam. Fasting is not required.' },
      { pergunta: 'What is this exam used for?', resposta: 'It’s used to investigate fecal incontinence, refractory chronic constipation, pelvic floor disorders and suspected Hirschsprung’s disease.' },
      { pergunta: 'Where can I have anorectal manometry in Belo Horizonte?', resposta: 'NU.V.E.M Medicina performs anorectal manometry at Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. Appointments can be booked by phone at +55 31 2537-3131 or on WhatsApp at +55 31 99726-1029, with the medical referral at hand. Before the exam, follow the preparation instructions on this page.' },
    ],
    espRel: ['motilidade-digestiva', 'fisioterapia-pelvica'],
  },
  'phmetria-impedanciometria': {
    indicacoes: [
      'Suspected GERD refractory to treatment',
      'Atypical reflux symptoms (cough, hoarseness)',
      'Pre- and post-operative anti-reflux evaluation',
      'Suspected non-acid reflux',
      'Correlating symptoms with reflux events',
    ],
    preparo: [
      'Suspend reflux medications (PPIs) 10 days before, with medical guidance',
      'Suspend Bromopride, Domperidone or similar 48 hours before',
      'Common antacids (Sucrafilm, Lufta Gastro Pro) can be used until 10pm the night before',
      'Absolute fasting: pH monitoring, 6 to 8 hours before placement; impedance-pH monitoring, from 10pm the night before',
      'Maintain normal activity during monitoring',
    ],
    preparoCards: [
      { icon: '💊', badge: '10 days before', title: 'Gastric Protectors', body: 'Suspend PPIs (Omeprazole, Pantoprazole, Lansoprazole, Esomeprazole) only with guidance from the referring physician. As an alternative, common antacids (Sucrafilm or Lufta Gastro Pro) can be used.' },
      { icon: '💊', badge: '48h before',    title: 'Prokinetics',        body: 'Suspend Bromopride, Domperidone or similar medications.' },
      { icon: '✅', badge: 'Until 10pm',    title: 'Antacids',           body: 'Common antacids (Sucrafilm or Lufta Gastro Pro) can be used until 10pm the night before at the latest.', variant: 'permitted' },
      { icon: '🍽️', title: 'Absolute Fasting', body: 'pH monitoring: absolute fasting (including water) 6 to 8 hours before placement. Impedance-pH monitoring: absolute fasting from 10pm the night before. After placement, eat normally.' },
      { icon: '📋', title: 'Prior Manometry', body: 'Impedance-pH monitoring requires a prior esophageal manometry. pH monitoring through insurance requires prior authorization.' },
      { icon: '🚿', title: 'Shower',          body: 'Shower before coming to the clinic: after the device is placed, showering or getting the device wet is not allowed.' },
      { icon: '👕', title: 'Clothing',      body: 'Wear a front-button shirt: the portable recorder will be attached to your body throughout the 24-hour monitoring.' },
      { icon: '🏠', title: 'Normal Routine',body: 'Keep your usual work and household routine throughout the exam.' },
      { icon: '📝', title: 'Exam Diary',    body: 'Record symptoms, meal times and positions in the diary provided by the clinic: it’s essential for the report.' },
    ],
    photos: [
      { src: '/images/phmetria-1.webp', alt: 'AL-3 and AL-4 ZpH equipment for pH monitoring and impedance testing' },
      { src: '/images/phmetria-2.webp', alt: 'Patient using the portable recorder during 24h monitoring' },
    ],
    faqs: [
      { pergunta: 'What is pH and impedance monitoring?', resposta: 'It’s a 24-hour ambulatory monitoring that records acid and non-acid reflux episodes through a thin catheter, correlating events with symptoms reported by the patient.' },
      { pergunta: 'Is it uncomfortable to wear the device for 24 hours?', resposta: 'It may cause mild throat discomfort in the first few hours, but the recorder is portable and allows you to keep your normal daily activities throughout monitoring.' },
      { pergunta: 'Do I need to be hospitalized during the exam?', resposta: 'No. The exam is fully ambulatory: the patient goes home with the portable recorder and returns to the clinic the next day to have the equipment removed.' },
      { pergunta: 'When is this exam indicated?', resposta: 'It’s indicated for reflux refractory to treatment, atypical symptoms such as chronic cough and hoarseness, and pre- and post-operative evaluation of anti-reflux surgery.' },
      { pergunta: 'Do I need to prepare for pH monitoring?', resposta: 'Yes. For pH monitoring, absolute fasting starts 6 to 8 hours before placement; for impedance-pH monitoring, from 10pm the night before. Gastric protectors (PPIs) are stopped 10 days before, as advised by the referring physician. Full instructions are in the preparation section of this page and in the preparation PDFs.' },
      { pergunta: 'Can pH monitoring be done in children?', resposta: 'Yes. NU.V.E.M Medicina performs 24-hour pediatric esophageal pH monitoring in children from 4 months of age. A medical referral is required, and the legal guardian stays with the child throughout the exam. Placement is at 8am, Monday to Thursday. The pediatric preparation guide is in the PDF on this page.' },
      { pergunta: 'Where can I have pH and impedance-pH monitoring in Belo Horizonte?', resposta: 'NU.V.E.M Medicina performs 24-hour esophageal pH and impedance-pH monitoring at Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. Appointments can be booked by phone at +55 31 2537-3131 or on WhatsApp at +55 31 99726-1029, with the medical referral at hand.' },
    ],
    espRel: ['motilidade-digestiva', 'gastroenterologia', 'pediatria'],
  },
  'testes-respiratorios': {
    indicacoes: [
      'Suspected SIBO (small intestinal bacterial overgrowth)',
      'Suspected IMO (methanogen overgrowth)',
      'Lactose or fructose intolerance',
      'Diagnosis of H. pylori infection',
      'Irritable bowel syndrome for etiological investigation',
      'Confirmation of eradication after antibiotic therapy',
      'Investigation of intestinal gases (H₂, CH₄, H₂S)',
    ],
    preparo: [
      'SIBO, IMO and intolerances: 12-hour absolute fasting (water until midnight)',
      'Specific diet in the 24 hours before the exam',
      'Suspend antibiotics 30 days before and GLP-1 analogues and Nitazoxanide 3 weeks before (with medical guidance)',
      'No smoking, chewing gum or exercise on the day of the exam',
      'H. pylori: 2-hour fasting, including water',
    ],
    faqs: [
      { pergunta: 'What is the breath test?', resposta: 'It’s a non-invasive exam that measures the concentration of gases (hydrogen, methane and hydrogen sulfide) in exhaled breath to diagnose SIBO, IMO, food intolerances and H. pylori infection.' },
      { pergunta: 'Does the breath test hurt?', resposta: 'No. There are no needles, cuts or discomfort: the patient simply blows into a mouthpiece at regular intervals during the exam.' },
      { pergunta: 'How long does the breath test take?', resposta: 'The SIBO and IMO test takes about 2 hours; the intolerance test, about 3 hours. You may stay up to 4 hours at the clinic. The H. pylori test takes about 30 minutes.' },
      { pergunta: 'What conditions can the breath test detect?', resposta: 'The exam detects SIBO (small intestinal bacterial overgrowth), IMO, lactose and fructose intolerance, and H. pylori infection, among other conditions.' },
      { pergunta: 'Do I need any preparation before the exam?', resposta: 'Yes. For SIBO, IMO and intolerances, a 12-hour absolute fast and a specific diet in the previous 24 hours. For H. pylori, a 2-hour fast, including water. The complete prep guides are available as downloadable PDFs.' },
      { pergunta: 'Where can I have a breath test in Belo Horizonte?', resposta: 'NU.V.E.M Medicina performs breath tests to investigate SIBO, IMO, H. pylori and food intolerances at Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. Appointments can be booked by phone at +55 31 2537-3131 or on WhatsApp at +55 31 99726-1029, with the medical referral at hand.' },
    ],
    espRel: ['gastroenterologia', 'pediatria'],
  },
  'avaliacao-pelvica': {
    indicacoes: [
      'Urinary or fecal incontinence',
      'Pelvic floor dysfunction',
      'Obstructive constipation',
      'Chronic pelvic pain',
      'Pre- and post-operative pelvic evaluation',
      'Complementary to anorectal manometry',
    ],
    preparo: [
      'Wear comfortable clothing',
      'Fasting is not required',
      'Bring previous exams, if any',
      'Inform staff of any medications in use',
    ],
    preparoCards: [
      { icon: '🍽️', title: 'No Fasting',      body: 'Fasting is not required. You may eat normally before the exam.' },
      { icon: '👕', title: 'Clothing',         body: 'Wear comfortable, easily removable clothing to facilitate the assessment.' },
      { icon: '🚿', title: 'Hygiene',          body: 'Perform normal personal hygiene on the day of the exam. No special preparation is required.' },
      { icon: '📋', title: 'Previous Exams',   body: 'Bring previous exams if available (anorectal manometry, pelvic ultrasound, urodynamics).' },
      { icon: '💊', title: 'Medications',      body: 'Inform staff of any medications in use, especially those that affect muscle function.' },
    ],
    faqs: [
      { pergunta: 'What is the pelvic floor assessment?', resposta: 'It’s a functional pelvic floor exam performed with electromyographic biofeedback, which measures muscle activity at rest, during contraction and during straining.' },
      { pergunta: 'Does the pelvic floor assessment hurt?', resposta: 'No. It’s a painless, non-invasive exam, conducted with low-complexity external or internal sensors.' },
      { pergunta: 'How long does the exam take?', resposta: 'The complete pelvic floor assessment takes between 40 and 60 minutes.' },
      { pergunta: 'Who is this assessment recommended for?', resposta: 'It’s recommended for patients with urinary or fecal incontinence, pelvic floor dysfunction, obstructive constipation and chronic pelvic pain.' },
      { pergunta: 'Do I need any special preparation?', resposta: 'No. Just wear comfortable clothing; fasting or bowel prep is not required.' },
      { pergunta: 'Where can I have a pelvic floor assessment in Belo Horizonte?', resposta: 'NU.V.E.M Medicina performs pelvic floor assessment with biofeedback at Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte, integrated with the clinic’s pelvic physical therapy. Appointments can be booked by phone at +55 31 2537-3131 or on WhatsApp at +55 31 99726-1029, with the medical referral at hand.' },
    ],
    espRel: ['fisioterapia-pelvica'],
  },
}

// ─── Español ───────────────────────────────────────────────────────────────

const DETAIL_ES: Record<string, ExameDetailData> = {
  'manometria-esofagica': {
    indicacoes: [
      'Disfagia (dificultad para tragar)',
      'Sospecha de acalasia u otros trastornos motores esofágicos',
      'Reflujo gastroesofágico refractario al tratamiento',
      'Evaluación pre y posoperatoria de cirugía antirreflujo',
      'Dolor torácico sin causa cardíaca',
      'Sospecha de espasmo esofágico difuso',
    ],
    faqs: [
      { pergunta: '¿Qué es la manometría esofágica?', resposta: 'Es un examen que mide la presión y la coordinación de los movimientos musculares del esófago durante la deglución, evaluando si los músculos y el esfínter esofágico inferior funcionan correctamente.' },
      { pergunta: '¿La manometría esofágica duele?', resposta: 'No es un examen doloroso, pero puede causar molestias leves durante el paso del catéter fino por la nariz hasta el esófago. La mayoría de los pacientes tolera bien el procedimiento.' },
      { pergunta: '¿Cuánto dura el examen?', resposta: 'El examen dura de 10 a 20 minutos. Contando la recepción y la preparación, la permanencia en la clínica es de unas 2 horas.' },
      { pergunta: '¿Necesita sedación o anestesia?', resposta: 'No. El examen se realiza sin sedación, en ambiente ambulatorio, aplicando solo un gel anestésico local en la nariz para mayor comodidad.' },
      { pergunta: '¿Cuándo suele solicitar este examen el médico?', resposta: 'Se indica en casos de dificultad para tragar, sospecha de acalasia, reflujo persistente sin respuesta al tratamiento, dolor torácico sin causa cardíaca y antes de cirugías antirreflujo.' },
      { pergunta: '¿Dónde hacer manometría esofágica en Belo Horizonte?', resposta: 'NU.V.E.M Medicina realiza manometría esofágica de alta resolución y convencional en Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. La cita se agenda por teléfono al +55 31 2537-3131 o por WhatsApp al +55 31 99726-1029, con la solicitud médica en mano. Antes del examen, siga las indicaciones de preparación de esta página.' },
    ],
    preparo: [
      'Ayuno absoluto (incluida el agua) desde las 22h de la noche anterior al examen',
      'Suspender Bromoprida, Domperidona, Metoclopramida o similares 48 horas antes (con orientación médica)',
      'Usar ropa cómoda',
      'Presentarse con la orden médica, la autorización del seguro y exámenes anteriores',
    ],
    preparoCards: [
      { section: 'Suspensión de Medicamentos', icon: '💊', badge: '48h antes',              title: 'Procinéticos',            body: 'Suspender Bromoprida, Domperidona y Metoclopramida. Si hay dolor torácico, suspender también Dilacoron, Isordil, Cardizem y Diltiazem; consulte a su médico.' },
      { section: 'Suspensión de Medicamentos', icon: '✅', badge: 'Víspera hasta las 22h',   title: 'Medicamentos Permitidos', body: 'Los IBP (Omeprazol, Pantoprazol, Lansoprazol), antiácidos, Sucrafilm y Lufta Gastro Pro pueden usarse la víspera, hasta las 22h.', variant: 'permitted' },
      { section: 'Suspensión de Medicamentos', icon: '⚠️',                                   title: 'Uso Continuo',            body: 'Los medicamentos para hipertensión, diabetes, problemas pulmonares y cardiológicos pueden tomarse normalmente.', variant: 'warning' },
      { section: 'Preparación para el Ayuno',  icon: '🍽️', badge: 'Desde las 22h',          title: 'Ayuno Absoluto',          body: 'Ayuno absoluto desde las 22h de la noche anterior al examen, incluida el agua.' },
      { section: 'Preparación para el Ayuno',  icon: '🩺',                                   title: 'Casos Especiales',        body: 'En niños, adultos mayores y diabéticos, el tiempo de ayuno se evaluará individualmente al momento de agendar.' },
      { section: 'El Día del Examen',          icon: '🆔',                                   title: 'Documentación',           body: 'Traiga documento con foto, orden médica original, carné del seguro y la autorización (guía o número).' },
      { section: 'El Día del Examen',          icon: '📄',                                   title: 'Exámenes Anteriores',     body: 'Traiga el resultado de su última endoscopia digestiva o radiografía contrastada del esófago, si tiene.' },
      { section: 'El Día del Examen',          icon: '👕',                                   title: 'Vestimenta',              body: 'Use ropa cómoda con abertura frontal. Evite camisas de cuello alto.' },
      { section: 'El Día del Examen',          icon: '⏰',                                   title: 'Horario',                 body: 'Llegue con 15 minutos de anticipación para los trámites de registro.' },
    ],
    video: { embed: 'https://www.youtube.com/embed/0CS9j6SrcXU', title: 'Manometría Esofágica | NU.V.E.M Medicina', short: true },
    espRel: ['motilidade-digestiva', 'gastroenterologia'],
  },
  'manometria-anorretal': {
    indicacoes: [
      'Incontinencia fecal',
      'Estreñimiento crónico refractario',
      'Trastornos del piso pélvico',
      'Sospecha de enfermedad de Hirschsprung',
      'Evaluación pre y posoperatoria de cirugía anorrectal',
      'Complementaria a la evaluación pélvica funcional',
    ],
    preparo: [
      'Aplicar 2 MINILAX (microenema de uso rectal) 2 horas antes del examen',
      'No es necesario ayuno; se sugiere una comida ligera algunas horas antes',
      'Usar ropa cómoda y pantalón que pueda bajarse con facilidad',
      'Presentarse con la orden médica, la autorización del seguro y exámenes anteriores',
      'Continuar los medicamentos de uso continuo, salvo indicación de su médico',
    ],
    preparoCards: [
      { icon: '🚿', badge: '2h antes',   title: 'Preparación Intestinal', body: 'Aplique 2 MINILAX (microenema de uso rectal) 2 horas antes del examen. Quédese cerca de un baño: la evacuación suele ocurrir en pocos minutos.' },
      { icon: '🍽️', title: 'Sin Ayuno',  body: 'No es necesario el ayuno. Se sugiere una comida ligera algunas horas antes, evitando alimentos que causen gases o molestias intestinales.' },
      { icon: '👕', title: 'Vestimenta',  body: 'Use ropa cómoda y pantalón que pueda bajarse con facilidad.' },
      { icon: '📋', title: 'Documentos',  body: 'Traiga la orden médica y exámenes anteriores disponibles (ecografía pélvica, manometría previa).' },
      { icon: '💊', title: 'Medicamentos', body: 'Continúe los medicamentos de uso continuo, salvo indicación contraria de su médico, e informe al equipo todos los medicamentos en uso.' },
    ],
    faqs: [
      { pergunta: '¿Qué es la manometría anorrectal?', resposta: 'Es un examen que mide la fuerza y la coordinación de los músculos del ano y el recto, evaluando la función de los esfínteres en reposo y durante la evacuación.' },
      { pergunta: '¿La manometría anorrectal duele?', resposta: 'No es dolorosa, solo incómoda durante la introducción de un catéter fino y flexible en el canal anal. La mayoría de los pacientes reporta buena tolerancia.' },
      { pergunta: '¿Cuánto dura el examen?', resposta: 'El examen dura entre 40 y 60 minutos, incluyendo la evaluación de la presión en reposo, la contracción voluntaria y el esfuerzo evacuatorio. Contando la recepción y la preparación, la permanencia en la clínica es de unas 2 horas.' },
      { pergunta: '¿Necesito alguna preparación especial?', resposta: 'Sí. Aplique 2 MINILAX (microenema de uso rectal, de venta sin receta) 2 horas antes del examen. No es necesario el ayuno.' },
      { pergunta: '¿Para qué sirve este examen?', resposta: 'Se usa para investigar incontinencia fecal, estreñimiento crónico refractario, trastornos del piso pélvico y sospecha de enfermedad de Hirschsprung.' },
      { pergunta: '¿Dónde hacer manometría anorrectal en Belo Horizonte?', resposta: 'NU.V.E.M Medicina realiza manometría anorrectal en Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. La cita se agenda por teléfono al +55 31 2537-3131 o por WhatsApp al +55 31 99726-1029, con la solicitud médica en mano. Antes del examen, siga las indicaciones de preparación de esta página.' },
    ],
    espRel: ['motilidade-digestiva', 'fisioterapia-pelvica'],
  },
  'phmetria-impedanciometria': {
    indicacoes: [
      'Sospecha de ERGE refractaria al tratamiento',
      'Síntomas atípicos de reflujo (tos, ronquera)',
      'Evaluación pre y posoperatoria antirreflujo',
      'Sospecha de reflujo no ácido',
      'Correlación de síntomas con eventos de reflujo',
    ],
    preparo: [
      'Suspender los medicamentos para el reflujo (IBP) 10 días antes, con orientación médica',
      'Suspender Bromoprida, Domperidona o similares 48 horas antes',
      'Los antiácidos comunes (Sucrafilm, Lufta Gastro Pro) pueden usarse hasta las 22h de la víspera',
      'Ayuno absoluto: pHmetría, de 6 a 8 horas antes de la colocación; impedanciopHmetría, desde las 22h de la víspera',
      'Mantener actividad normal durante el monitoreo',
    ],
    preparoCards: [
      { icon: '💊', badge: '10 días antes', title: 'Protectores Gástricos', body: 'Suspender los IBP (Omeprazol, Pantoprazol, Lansoprazol, Esomeprazol) solo con orientación del médico derivante. Como alternativa, pueden usarse antiácidos comunes (Sucrafilm o Lufta Gastro Pro).' },
      { icon: '💊', badge: '48h antes',    title: 'Procinéticos',          body: 'Suspender Bromoprida, Domperidona o medicamentos similares.' },
      { icon: '✅', badge: 'Hasta las 22h', title: 'Antiácidos',           body: 'Los antiácidos comunes (Sucrafilm o Lufta Gastro Pro) pueden usarse, como máximo, hasta las 22h de la víspera.', variant: 'permitted' },
      { icon: '🍽️', title: 'Ayuno Absoluto', body: 'pHmetría: ayuno absoluto (incluida el agua) de 6 a 8 horas antes de la colocación. ImpedanciopHmetría: ayuno absoluto desde las 22h de la víspera. Después de la colocación, aliméntese normalmente.' },
      { icon: '📋', title: 'Manometría Previa', body: 'Para la impedanciopHmetría es obligatorio haber hecho antes la manometría esofágica. La pHmetría por el seguro requiere autorización previa.' },
      { icon: '🚿', title: 'Baño',          body: 'Báñese antes de ir a la clínica: después de colocar el equipo no se permite bañarse ni mojar el equipo.' },
      { icon: '👕', title: 'Vestimenta',   body: 'Use una blusa con botones al frente: el grabador portátil quedará sujeto a su cuerpo durante las 24 horas de monitoreo.' },
      { icon: '🏠', title: 'Rutina Normal',body: 'Mantenga su rutina habitual de trabajo y actividades domésticas durante todo el examen.' },
      { icon: '📝', title: 'Diario del Examen', body: 'Registre síntomas, horarios de comidas y posiciones en el diario proporcionado por la clínica: es esencial para el informe.' },
    ],
    photos: [
      { src: '/images/phmetria-1.webp', alt: 'Equipos AL-3 y AL-4 ZpH para pHmetría e impedancia' },
      { src: '/images/phmetria-2.webp', alt: 'Paciente usando el grabador portátil durante el monitoreo de 24h' },
    ],
    faqs: [
      { pergunta: '¿Qué es la pHmetría e impedancia?', resposta: 'Es un monitoreo ambulatorio de 24 horas que registra episodios de reflujo ácido y no ácido mediante un catéter fino, correlacionando los eventos con los síntomas relatados por el paciente.' },
      { pergunta: '¿Es incómodo usar el equipo durante 24 horas?', resposta: 'Puede causar una leve molestia en la garganta en las primeras horas, pero el grabador es portátil y permite mantener las actividades normales del día a día durante todo el monitoreo.' },
      { pergunta: '¿Necesito estar hospitalizado durante el examen?', resposta: 'No. El examen es totalmente ambulatorio: el paciente regresa a casa con el grabador portátil y vuelve a la clínica al día siguiente para retirar el equipo.' },
      { pergunta: '¿Cuándo se indica este examen?', resposta: 'Se indica en casos de reflujo refractario al tratamiento, síntomas atípicos como tos crónica y ronquera, y en la evaluación pre y posoperatoria de cirugía antirreflujo.' },
      { pergunta: '¿Necesito preparación para la pHmetría?', resposta: 'Sí. En la pHmetría, el ayuno absoluto es de 6 a 8 horas antes de la colocación; en la impedanciopHmetría, desde las 22h de la víspera. Los protectores gástricos (IBP) se suspenden 10 días antes, según la indicación del médico solicitante. Las indicaciones completas están en la sección de preparación de esta página y en los PDF de preparación.' },
      { pergunta: '¿La pHmetría se puede hacer en niños?', resposta: 'Sí. NU.V.E.M Medicina realiza la pHmetría esofágica pediátrica de 24 horas en niños a partir de los 4 meses. Se necesita orden médica, y el responsable legal acompaña al niño durante todo el examen. La colocación es a las 8h, de lunes a jueves. La preparación pediátrica está en el PDF de esta página.' },
      { pergunta: '¿Dónde hacer pHmetría e impedanciopHmetría en Belo Horizonte?', resposta: 'NU.V.E.M Medicina realiza pHmetría e impedanciopHmetría esofágica de 24 horas en Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. La cita se agenda por teléfono al +55 31 2537-3131 o por WhatsApp al +55 31 99726-1029, con la solicitud médica en mano.' },
    ],
    espRel: ['motilidade-digestiva', 'gastroenterologia', 'pediatria'],
  },
  'testes-respiratorios': {
    indicacoes: [
      'Sospecha de SIBO (sobrecrecimiento bacteriano del intestino delgado)',
      'Sospecha de IMO (sobrecrecimiento de metanógenos)',
      'Intolerancia a la lactosa o la fructosa',
      'Diagnóstico de infección por H. pylori',
      'Síndrome del intestino irritable para investigación etiológica',
      'Confirmación de erradicación después de antibioticoterapia',
      'Investigación de gases intestinales (H₂, CH₄, H₂S)',
    ],
    preparo: [
      'SIBO, IMO e intolerancias: ayuno absoluto de 12 horas (agua hasta la medianoche)',
      'Dieta específica en las 24 horas anteriores al examen',
      'Suspender antibióticos 30 días antes y análogos de GLP-1 y Nitazoxanida 3 semanas antes (con orientación médica)',
      'No fumar, no masticar chicle ni hacer ejercicio el día del examen',
      'H. pylori: ayuno de 2 horas, incluida el agua',
    ],
    faqs: [
      { pergunta: '¿Qué es la prueba respiratoria?', resposta: 'Es un examen no invasivo que mide la concentración de gases (hidrógeno, metano y sulfuro de hidrógeno) en el aire exhalado para diagnosticar SIBO, IMO, intolerancias alimentarias e infección por H. pylori.' },
      { pergunta: '¿La prueba respiratoria duele?', resposta: 'No. No hay agujas, cortes ni molestias: el paciente solo sopla en una boquilla a intervalos regulares durante el examen.' },
      { pergunta: '¿Cuánto dura la prueba respiratoria?', resposta: 'La prueba para SIBO e IMO dura unas 2 horas; la de intolerancias, unas 3 horas. La permanencia en la clínica puede llegar a 4 horas. La prueba para H. pylori dura unos 30 minutos.' },
      { pergunta: '¿Qué enfermedades puede detectar la prueba respiratoria?', resposta: 'El examen detecta SIBO (sobrecrecimiento bacteriano del intestino delgado), IMO, intolerancia a la lactosa y la fructosa, e infección por H. pylori, entre otras condiciones.' },
      { pergunta: '¿Necesito alguna preparación antes del examen?', resposta: 'Sí. Para SIBO, IMO e intolerancias, ayuno absoluto de 12 horas y dieta específica en las 24 horas anteriores. Para H. pylori, ayuno de 2 horas, incluida el agua. Las guías completas de preparación están disponibles en PDF para descargar.' },
      { pergunta: '¿Dónde hacer una prueba respiratoria en Belo Horizonte?', resposta: 'NU.V.E.M Medicina realiza pruebas respiratorias para investigar SIBO, IMO, H. pylori e intolerancias alimentarias en Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte. La cita se agenda por teléfono al +55 31 2537-3131 o por WhatsApp al +55 31 99726-1029, con la solicitud médica en mano.' },
    ],
    espRel: ['gastroenterologia', 'pediatria'],
  },
  'avaliacao-pelvica': {
    indicacoes: [
      'Incontinencia urinaria o fecal',
      'Disfunción del piso pélvico',
      'Estreñimiento obstructivo',
      'Dolor pélvico crónico',
      'Evaluación pre y posoperatoria pélvica',
      'Complementaria a la manometría anorrectal',
    ],
    preparo: [
      'Usar ropa cómoda',
      'No es necesario el ayuno',
      'Traer exámenes anteriores, si los tiene',
      'Informar el uso de medicamentos',
    ],
    preparoCards: [
      { icon: '🍽️', title: 'Sin Ayuno',        body: 'No es necesario el ayuno. Puede alimentarse normalmente antes del examen.' },
      { icon: '👕', title: 'Vestimenta',        body: 'Use ropa cómoda y fácil de quitar para facilitar la evaluación.' },
      { icon: '🚿', title: 'Higiene',           body: 'Realice su higiene íntima habitual el día del examen. No se requiere ninguna preparación especial.' },
      { icon: '📋', title: 'Exámenes Anteriores', body: 'Traiga exámenes anteriores si los tiene (manometría anorrectal, ecografía pélvica, urodinamia).' },
      { icon: '💊', title: 'Medicamentos',      body: 'Informe al equipo el uso de cualquier medicamento, especialmente los que afectan la musculatura.' },
    ],
    faqs: [
      { pergunta: '¿Qué es la evaluación pélvica?', resposta: 'Es un examen funcional del piso pélvico realizado con biofeedback electromiográfico, que mide la actividad muscular en reposo, durante la contracción y el esfuerzo.' },
      { pergunta: '¿La evaluación pélvica duele?', resposta: 'No. Es un examen indoloro y no invasivo, realizado con sensores externos o internos de baja complejidad.' },
      { pergunta: '¿Cuánto dura el examen?', resposta: 'La evaluación pélvica completa dura entre 40 y 60 minutos.' },
      { pergunta: '¿Para quién está indicada esta evaluación?', resposta: 'Está indicada para pacientes con incontinencia urinaria o fecal, disfunción del piso pélvico, estreñimiento obstructivo y dolor pélvico crónico.' },
      { pergunta: '¿Necesito alguna preparación especial?', resposta: 'No. Basta con usar ropa cómoda; no se requiere ayuno ni preparación intestinal.' },
      { pergunta: '¿Dónde hacer una evaluación del piso pélvico en Belo Horizonte?', resposta: 'NU.V.E.M Medicina realiza la evaluación del piso pélvico con biofeedback en Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte, integrada a la fisioterapia pélvica de la clínica. La cita se agenda por teléfono al +55 31 2537-3131 o por WhatsApp al +55 31 99726-1029, con la solicitud médica en mano.' },
    ],
    espRel: ['fisioterapia-pelvica'],
  },
}

export function getExameDetail(locale: AppLocale, slug: string): ExameDetailData | undefined {
  const table = locale === 'en' ? DETAIL_EN : locale === 'es' ? DETAIL_ES : DETAIL_PT
  return table[slug]
}
