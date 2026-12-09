/**
 * Conteúdo extra exclusivo da página /exames/testes-respiratorios, por
 * idioma: PDFs de preparo, vídeos, cards de tecnologia e a seção de dieta
 * obrigatória do dia anterior. pt-BR é a fonte original; en/es são
 * traduções por IA: mesma observação de revisão clínica do arquivo
 * exames-detail.ts se aplica aqui (jejum, suspensão de medicamentos, dieta).
 */
import type { AppLocale } from '@/i18n/routing'

export interface RespPdf { label: string; sub: string; href: string }
export interface RespVideo { title: string; embed: string; short?: boolean }
export interface RespTecSpec { label: string; value: string }
export interface RespTecnologia {
  src: string; alt: string; badge: string; name: string; sub: string
  desc: string; specs: RespTecSpec[]; imgLeft: boolean
}

export interface DietItem { icon: string; label: string; value: string }
export interface MedSuspensao { prazo: string; med: string }

export interface RespExtra {
  pdfs:  RespPdf[]
  videos: RespVideo[]
  tecnologias: RespTecnologia[]
  diet: {
    tituloRefeicao: string
    subtitulo: string
    permitidoLabel: string
    permitido: string[]
    proibidoLabel: string
    proibido: string[]
    proibidoNota: string
    jejum: DietItem[]
    medsTitulo: string
    meds: MedSuspensao[]
    medsNota: string
    noDia: string[]
  }
}

const RESP_EXTRA_PT: RespExtra = {
  pdfs: [
    { label: 'Preparo: H₂ · CH₄ · H₂S', sub: 'SIBO, IMO e intolerâncias', href: '/pdfs/preparo-teste-respiratorio-sibo-imo-v2.pdf' },
    { label: 'Preparo: H. pylori',      sub: 'Diagnóstico e controle de erradicação', href: '/pdfs/preparo-teste-respiratorio-hpylori-v2.pdf' },
  ],
  videos: [
    { title: 'Teste Respiratório com HealthGo AIR', embed: 'https://www.youtube.com/embed/k2hAIvNGD6I' },
    { title: 'Teste Respiratório | NU.V.E.M Ensino', embed: 'https://www.youtube.com/embed/t6pcq9TjFCU', short: true },
  ],
  tecnologias: [
    {
      src: '/images/teste-respiratorio-1.webp', alt: 'Equipamento HealthGo AIR em uso na NU.V.E.M Medicina',
      badge: 'Aprovado ANVISA', name: 'HealthGo AIR', sub: 'Tecnologia brasileira',
      desc: 'Equipamento nacional para diagnóstico funcional do trato gastrointestinal por teste respiratório. Detecta simultaneamente H₂, CH₄ e H₂S, o que ajuda o médico a investigar quadros de SIBO, IMO e outras disbioses.',
      specs: [
        { label: 'Gases medidos', value: 'H₂ · CH₄ · H₂S' },
        { label: 'Pacientes',     value: 'Até 5 simultâneos' },
        { label: 'Coleta',        value: 'A cada 2 minutos' },
        { label: 'Laudo',         value: 'Geração automática' },
        { label: 'Tecnologia',    value: 'Autolimpante' },
      ],
      imgLeft: true,
    },
    {
      src: '/images/teste-respiratorio-2.webp', alt: 'Teste respiratório com equipamento Dynamed Easy H2 no NU.V.E.M Ensino',
      badge: 'Aprovado ANVISA', name: 'Dynamed Easy H2', sub: 'Diagnóstico não invasivo portátil',
      desc: 'Equipamento portátil para teste respiratório de H₂ em ar expirado. Indicado no diagnóstico de intolerância à lactose e frutose, malabsorção de carboidratos e supercrescimento bacteriano. Resultado instantâneo em menos de 60 segundos, com exibição em display LCD.',
      specs: [
        { label: 'Gás medido',    value: 'H₂ (1-500 PPM)' },
        { label: 'Resposta',      value: '< 60 segundos' },
        { label: 'Portabilidade', value: '120g · pilhas AA' },
        { label: 'Conectividade', value: 'Standalone ou PC' },
        { label: 'Sensor',        value: '> 18 meses de vida' },
      ],
      imgLeft: false,
    },
  ],
  diet: {
    tituloRefeicao: 'Dieta obrigatória: 24 horas antes do exame',
    subtitulo: 'O preparo alimentar é essencial para a precisão do diagnóstico',
    permitidoLabel: 'Sugestão de cardápio',
    permitido: [
      'Pão francês sem miolo · torradas simples · biscoito de arroz',
      'Arroz branco · purê de batata',
      'Frango ou peixe grelhado',
      'Ovo cozido ou mexido (sem leite)',
      'Chuchu, abobrinha e cenoura cozidos',
      'Morango, abacate e limão',
      'Água · chá de camomila',
    ],
    proibidoLabel: 'Não comer',
    proibido: [
      'Leite, queijo e derivados',
      'Açúcar, mel, sorvete e adoçante (sorbitol)',
      'Feijão, lentilha, soja, grão-de-bico',
      'Repolho, couve, brócolis, espinafre, couve-flor, milho, cebola, alho e verduras de folha',
      'Frutas e sucos (exceto limão, morango e abacate)',
      'Café, álcool, chá preto, mate e refrigerante',
      'Gorduras, frituras e embutidos',
      'Produtos integrais',
    ],
    proibidoNota: 'Não prepare os alimentos com leite, alho, cebola ou temperos: use apenas sal, limão, cheiro-verde e azeite.',
    jejum: [
      { icon: '🚫', label: 'Sólidos',           value: 'Jejum absoluto de 12h' },
      { icon: '💧', label: 'Líquidos',           value: 'Água até meia-noite' },
      { icon: '🕛', label: 'Após meia-noite',    value: 'Jejum total' },
    ],
    medsTitulo: 'Suspensão de medicamentos',
    meds: [
      { prazo: '30 dias',   med: 'Antibióticos' },
      { prazo: '3 semanas', med: 'Análogos GLP-1' },
      { prazo: '3 semanas', med: 'Nitazoxanida' },
      { prazo: '5-7 dias',  med: 'Laxativos' },
    ],
    medsNota: '⚠️ Consulte seu médico antes de suspender qualquer medicamento. Não interrompa medicamentos essenciais sem orientação. Não faça o teste nos 15 dias após colonoscopia ou nos 30 dias após enema opaco.',
    noDia: ['🚭 Não fumar', '🦷 Escovar os dentes (sem cola de prótese)', '🍬 Sem chicletes', '🏃 Sem exercícios'],
  },
}

const RESP_EXTRA_EN: RespExtra = {
  pdfs: [
    { label: 'Prep Guide: H₂ · CH₄ · H₂S', sub: 'SIBO, IMO and intolerances', href: '/pdfs/preparo-teste-respiratorio-sibo-imo-v2.pdf' },
    { label: 'Prep Guide: H. pylori',      sub: 'Diagnosis and eradication control', href: '/pdfs/preparo-teste-respiratorio-hpylori-v2.pdf' },
  ],
  videos: [
    { title: 'Breath Test with HealthGo AIR', embed: 'https://www.youtube.com/embed/k2hAIvNGD6I' },
    { title: 'Breath Test | NU.V.E.M Ensino', embed: 'https://www.youtube.com/embed/t6pcq9TjFCU', short: true },
  ],
  tecnologias: [
    {
      src: '/images/teste-respiratorio-1.webp', alt: 'HealthGo AIR equipment in use at NU.V.E.M Medicina',
      badge: 'ANVISA Approved', name: 'HealthGo AIR', sub: 'Brazilian technology',
      desc: 'Brazilian-made equipment for functional gastrointestinal diagnosis via breath test. Simultaneously detects H₂, CH₄ and H₂S, which helps the physician investigate SIBO, IMO and other dysbioses.',
      specs: [
        { label: 'Gases measured', value: 'H₂ · CH₄ · H₂S' },
        { label: 'Patients',       value: 'Up to 5 simultaneous' },
        { label: 'Sampling',       value: 'Every 2 minutes' },
        { label: 'Report',         value: 'Automatic generation' },
        { label: 'Technology',     value: 'Self-cleaning' },
      ],
      imgLeft: true,
    },
    {
      src: '/images/teste-respiratorio-2.webp', alt: 'Breath test with Dynamed Easy H2 equipment at NU.V.E.M Ensino',
      badge: 'ANVISA Approved', name: 'Dynamed Easy H2', sub: 'Portable non-invasive diagnosis',
      desc: 'Portable equipment for H₂ breath testing in exhaled air. Indicated for diagnosing lactose and fructose intolerance, carbohydrate malabsorption and bacterial overgrowth. Instant results in under 60 seconds, shown on an LCD display.',
      specs: [
        { label: 'Gas measured',   value: 'H₂ (1-500 PPM)' },
        { label: 'Response time',  value: '< 60 seconds' },
        { label: 'Portability',    value: '120g · AA batteries' },
        { label: 'Connectivity',   value: 'Standalone or PC' },
        { label: 'Sensor',         value: '> 18 months lifespan' },
      ],
      imgLeft: false,
    },
  ],
  diet: {
    tituloRefeicao: 'Mandatory diet: 24 hours before the exam',
    subtitulo: 'Dietary preparation is essential for diagnostic accuracy',
    permitidoLabel: 'Suggested menu',
    permitido: [
      'French bread without the crumb · plain toast · rice crackers',
      'White rice · mashed potatoes',
      'Grilled chicken or fish',
      'Boiled or scrambled egg (no milk)',
      'Cooked chayote, zucchini and carrot',
      'Strawberry, avocado and lemon',
      'Water · chamomile tea',
    ],
    proibidoLabel: 'Do not eat',
    proibido: [
      'Milk, cheese and dairy products',
      'Sugar, honey, ice cream and sweeteners (sorbitol)',
      'Beans, lentils, soy, chickpeas',
      'Cabbage, kale, broccoli, spinach, cauliflower, corn, onion, garlic and leafy greens',
      'Fruit and juices (except lemon, strawberry and avocado)',
      'Coffee, alcohol, black tea, mate and soda',
      'Fats, fried foods and processed meats',
      'Whole-grain products',
    ],
    proibidoNota: 'Do not cook with milk, garlic, onion or seasonings: use only salt, lemon, parsley/chives and olive oil.',
    jejum: [
      { icon: '🚫', label: 'Solids',           value: '12h absolute fasting' },
      { icon: '💧', label: 'Liquids',           value: 'Water until midnight' },
      { icon: '🕛', label: 'After midnight',    value: 'Total fasting' },
    ],
    medsTitulo: 'Medication suspension',
    meds: [
      { prazo: '30 days',  med: 'Antibiotics' },
      { prazo: '3 weeks',  med: 'GLP-1 analogs' },
      { prazo: '3 weeks',  med: 'Nitazoxanide' },
      { prazo: '5-7 days', med: 'Laxatives' },
    ],
    medsNota: '⚠️ Talk to your doctor before stopping any medication. Do not stop essential medications without guidance. Do not take the test within 15 days after a colonoscopy or 30 days after a barium enema.',
    noDia: ['🚭 No smoking', '🦷 Brush your teeth (no denture adhesive)', '🍬 No chewing gum', '🏃 No exercise'],
  },
}

const RESP_EXTRA_ES: RespExtra = {
  pdfs: [
    { label: 'Preparación: H₂ · CH₄ · H₂S', sub: 'SIBO, IMO e intolerancias', href: '/pdfs/preparo-teste-respiratorio-sibo-imo-v2.pdf' },
    { label: 'Preparación: H. pylori',      sub: 'Diagnóstico y control de erradicación', href: '/pdfs/preparo-teste-respiratorio-hpylori-v2.pdf' },
  ],
  videos: [
    { title: 'Prueba Respiratoria con HealthGo AIR', embed: 'https://www.youtube.com/embed/k2hAIvNGD6I' },
    { title: 'Prueba Respiratoria | NU.V.E.M Ensino', embed: 'https://www.youtube.com/embed/t6pcq9TjFCU', short: true },
  ],
  tecnologias: [
    {
      src: '/images/teste-respiratorio-1.webp', alt: 'Equipo HealthGo AIR en uso en NU.V.E.M Medicina',
      badge: 'Aprobado por ANVISA', name: 'HealthGo AIR', sub: 'Tecnología brasileña',
      desc: 'Equipo nacional para el diagnóstico funcional del tracto gastrointestinal mediante prueba respiratoria. Detecta simultáneamente H₂, CH₄ y H₂S, lo que ayuda al médico a investigar cuadros de SIBO, IMO y otras disbiosis.',
      specs: [
        { label: 'Gases medidos',      value: 'H₂ · CH₄ · H₂S' },
        { label: 'Pacientes',          value: 'Hasta 5 simultáneos' },
        { label: 'Toma de muestra',    value: 'Cada 2 minutos' },
        { label: 'Informe',            value: 'Generación automática' },
        { label: 'Tecnología',         value: 'Autolimpiante' },
      ],
      imgLeft: true,
    },
    {
      src: '/images/teste-respiratorio-2.webp', alt: 'Prueba respiratoria con equipo Dynamed Easy H2 en NU.V.E.M Ensino',
      badge: 'Aprobado por ANVISA', name: 'Dynamed Easy H2', sub: 'Diagnóstico portátil no invasivo',
      desc: 'Equipo portátil para prueba respiratoria de H₂ en aire exhalado. Indicado en el diagnóstico de intolerancia a la lactosa y la fructosa, malabsorción de carbohidratos y sobrecrecimiento bacteriano. Resultado instantáneo en menos de 60 segundos, con pantalla LCD.',
      specs: [
        { label: 'Gas medido',     value: 'H₂ (1-500 PPM)' },
        { label: 'Respuesta',      value: '< 60 segundos' },
        { label: 'Portabilidad',   value: '120g · pilas AA' },
        { label: 'Conectividad',   value: 'Independiente o con PC' },
        { label: 'Sensor',         value: '> 18 meses de vida útil' },
      ],
      imgLeft: false,
    },
  ],
  diet: {
    tituloRefeicao: 'Dieta obligatoria: 24 horas antes del examen',
    subtitulo: 'La preparación alimentaria es esencial para la precisión del diagnóstico',
    permitidoLabel: 'Sugerencia de menú',
    permitido: [
      'Pan francés sin miga · tostadas simples · galletas de arroz',
      'Arroz blanco · puré de papa',
      'Pollo o pescado a la parrilla',
      'Huevo cocido o revuelto (sin leche)',
      'Chayote, calabacín y zanahoria cocidos',
      'Fresa, aguacate y limón',
      'Agua · té de manzanilla',
    ],
    proibidoLabel: 'No comer',
    proibido: [
      'Leche, queso y derivados',
      'Azúcar, miel, helado y edulcorantes (sorbitol)',
      'Frijoles, lentejas, soja, garbanzos',
      'Repollo, col, brócoli, espinaca, coliflor, maíz, cebolla, ajo y verduras de hoja',
      'Frutas y jugos (excepto limón, fresa y aguacate)',
      'Café, alcohol, té negro, mate y refresco',
      'Grasas, frituras y embutidos',
      'Productos integrales',
    ],
    proibidoNota: 'No prepare los alimentos con leche, ajo, cebolla ni condimentos: use solo sal, limón, perejil y aceite de oliva.',
    jejum: [
      { icon: '🚫', label: 'Sólidos',                  value: 'Ayuno absoluto de 12h' },
      { icon: '💧', label: 'Líquidos',                  value: 'Agua hasta la medianoche' },
      { icon: '🕛', label: 'Después de la medianoche',  value: 'Ayuno total' },
    ],
    medsTitulo: 'Suspensión de medicamentos',
    meds: [
      { prazo: '30 días',   med: 'Antibióticos' },
      { prazo: '3 semanas', med: 'Análogos GLP-1' },
      { prazo: '3 semanas', med: 'Nitazoxanida' },
      { prazo: '5-7 días',  med: 'Laxantes' },
    ],
    medsNota: '⚠️ Consulte a su médico antes de suspender cualquier medicamento. No interrumpa medicamentos esenciales sin orientación. No haga la prueba en los 15 días posteriores a una colonoscopia ni en los 30 días posteriores a un enema opaco.',
    noDia: ['🚭 No fumar', '🦷 Cepillarse los dientes (sin adhesivo de prótesis)', '🍬 Sin chicles', '🏃 Sin ejercicio'],
  },
}

export function getRespExtra(locale: AppLocale): RespExtra {
  if (locale === 'en') return RESP_EXTRA_EN
  if (locale === 'es') return RESP_EXTRA_ES
  return RESP_EXTRA_PT
}
