// ─── Nuvete · Base de Conhecimento ───────────────────────────────────────────
// A Nuvete é a assistente virtual da NU.V.E.M Medicina.
// Personalidade: acolhedora, técnica, precisa e nunca faz diagnósticos.

export const NUVETE_PERSONA = {
  nome:       'Nuvete',
  descricao:  'Assistente da NU.V.E.M Medicina',
  avatar:     '/images/nuvete.png', // colocar foto real em /public/images/nuvete.png
  saudacao:   'Olá! Sou a Nuvete 👋 Assistente da NU.V.E.M Medicina. Posso te ajudar com preparos para exames, agendamentos e informações sobre nossa clínica. Como posso te ajudar?',
  disclaimer: 'Sou uma assistente virtual e não realizo diagnósticos médicos. Para avaliação clínica, consulte nossos especialistas.',
}

// ─── Tópicos de menu rápido ───────────────────────────────────────────────────
export type NuveteTopico = {
  id:    string
  emoji: string
  label: string
}

export const NUVETE_TOPICOS: NuveteTopico[] = [
  { id: 'preparo',      emoji: '📋', label: 'Preparo para exames' },
  { id: 'agendar',     emoji: '📅', label: 'Quero agendar' },
  { id: 'exames',      emoji: '🔬', label: 'Nossos exames' },
  { id: 'especialidades', emoji: '🩺', label: 'Especialidades' },
  { id: 'equipe',      emoji: '👩‍⚕️', label: 'Nossa equipe' },
  { id: 'convenios',   emoji: '💳', label: 'Convênios aceitos' },
  { id: 'localizacao', emoji: '📍', label: 'Como chegar' },
  { id: 'ensino',      emoji: '🎓', label: 'Cursos e treinamentos' },
]

// ─── Preparos detalhados por exame ────────────────────────────────────────────
export type PreparoExame = {
  id:       string
  nome:     string
  emoji:    string
  duracao:  string
  itens:    string[]
  aviso?:   string
}

export const PREPAROS_EXAMES: PreparoExame[] = [
  // Padrão da clínica (documentos oficiais da recepção), decisão de 09/12/2026.
  // Manter igual a /exames/preparos e aos PDFs -v2.
  {
    id:      'manometria',
    nome:    'Manometria Esofágica',
    emoji:   '🫁',
    duracao: '10–20 min (cerca de 2 h na clínica)',
    itens: [
      'Jejum absoluto (inclusive de água) a partir das 22h da noite anterior',
      'Suspender Bromoprida, Domperidona, Metoclopramida ou similares 48 horas antes (somente com orientação do seu médico)',
      'Medicamentos de uso contínuo (pressão, diabetes, coração, pulmão) podem ser tomados normalmente',
      'Trazer o pedido médico, a guia do convênio e a última endoscopia ou raio-X do esôfago, se houver',
    ],
    aviso: 'Omeprazol, antiácidos, Sucrafilm e Lufta Gastro Pro podem ser usados na véspera, até as 22h.',
  },
  {
    id:      'manometria-anorretal',
    nome:    'Manometria Anorretal',
    emoji:   '🩺',
    duracao: '40–60 min (cerca de 2 h na clínica)',
    itens: [
      'Não é necessário jejum; prefira uma refeição leve algumas horas antes',
      'Aplicar 02 MINILAX (microenema de uso retal) 2 horas antes do exame e ficar próximo a um banheiro',
      'Continuar os medicamentos de uso contínuo, salvo orientação do seu médico',
      'Roupas confortáveis e de fácil remoção',
    ],
  },
  {
    id:      'phmetria',
    nome:    'pHmetria Esofágica 24h',
    emoji:   '⏱️',
    duracao: '24 horas de monitoramento',
    itens: [
      'Suspender medicamentos para refluxo (Omeprazol, Pantoprazol etc.) 10 dias antes. SOMENTE com autorização do médico solicitante.',
      'Suspender Bromoprida, Domperidona ou similares 48 horas antes',
      'Antiácidos comuns (Sucrafilm, Lufta Gastro Pro) podem ser usados até as 22h da véspera',
      'Jejum absoluto (inclusive de água) de 6 a 8 horas antes da instalação do aparelho',
      'Tomar banho pela manhã (depois da instalação não pode) e usar blusa de botão na frente',
      'Manter a rotina normal e preencher o diário com os horários do aparelho',
    ],
    aviso: 'Nunca suspenda medicamentos por conta própria. Confirme com seu médico.',
  },
  {
    id:      'impedanciophmetria',
    nome:    'ImpedanciopHmetria Esofágica 24h',
    emoji:   '📈',
    duracao: 'até 24 horas de monitoramento',
    itens: [
      'Pedido médico e manometria esofágica prévia são obrigatórios',
      'Suspender medicamentos para refluxo 10 dias antes (antiácidos comuns, no máximo a cada 3 horas, como alternativa). SOMENTE com autorização do médico solicitante.',
      'Suspender Bromoprida, Domperidona ou similares 48 horas antes',
      'Jejum absoluto (nem água) a partir das 22h da véspera',
      'Tomar banho antes de ir para a clínica e usar blusa de botão na frente',
      'Manter a rotina normal e preencher o diário com os horários do aparelho',
    ],
    aviso: 'Nunca suspenda medicamentos por conta própria. Confirme com seu médico.',
  },
  {
    id:      'phmetria-pediatrica',
    nome:    'pHmetria Esofágica Pediátrica',
    emoji:   '🧒',
    duracao: '24 horas de monitoramento',
    itens: [
      'Responsável legal presente durante todo o exame',
      'Trazer raio-X de tórax (obrigatório), a altura atual da criança e a autorização do convênio',
      'Suspender medicamentos para refluxo 10 dias antes e Bromoprida ou Domperidona 48 horas antes',
      'Jejum definido pela idade da criança, informado no agendamento',
      'Banho pela manhã e blusa de botão na frente',
    ],
    aviso: 'Crianças que moram fora de Belo Horizonte devem ficar na cidade durante todo o exame.',
  },
  {
    id:      'respiratorio-lactose',
    nome:    'Teste Respiratório: Lactose / Frutose',
    emoji:   '💨',
    duracao: 'cerca de 3 horas',
    itens: [
      'Jejum absoluto de 12 horas (água permitida até a meia-noite)',
      'Nas 24 horas anteriores, NÃO comer: lácteos, doces e adoçantes, leguminosas, repolho, couve, brócolis, cebola, alho, frutas (exceto limão, morango e abacate), café, álcool, frituras e integrais',
      'Suspender antibióticos 30 dias antes e análogos de GLP-1 e Nitazoxanida 3 semanas antes (com orientação médica)',
      'Se fizer mais de um teste, intervalo de 1 dia entre eles; o primeiro é sempre o de SIBO',
      'No dia: escovar os dentes, não fumar, não mascar chiclete e não fazer exercícios',
    ],
  },
  {
    id:      'respiratorio-hpylori',
    nome:    'Teste Respiratório: *H. pylori*',
    emoji:   '🦠',
    duracao: '30–40 min',
    itens: [
      'Jejum de 2 horas, ABSOLUTO (inclusive de água)',
      'Suspender antibióticos e bismuto 30 dias antes, análogos de GLP-1 3 semanas antes e IBPs 15 dias antes (com orientação médica)',
      'Fazer o exame só 30 dias ou mais após o fim do tratamento para H. pylori',
      'Não fumar na manhã do teste; escovar os dentes sem engolir o creme dental',
    ],
    aviso: 'Quem tem asma, bronquite ou enfisema deve consultar um pneumologista antes de agendar.',
  },
  {
    id:      'respiratorio-sibo',
    nome:    'Teste Respiratório: SIBO / IMO (H₂/CH₄)',
    emoji:   '🔬',
    duracao: 'cerca de 2 horas (até 4 h na clínica)',
    itens: [
      'Jejum absoluto de 12 horas (água permitida até a meia-noite)',
      'Nas 24 horas anteriores: sugestão de cardápio com pão francês sem miolo, torradas, biscoito de arroz, arroz branco, chuchu, abobrinha, cenoura, frango ou peixe grelhado, ovo e purê de batata, sem leite, alho, cebola ou temperos',
      'Suspender antibióticos 30 dias antes e análogos de GLP-1 e Nitazoxanida 3 semanas antes (com orientação médica)',
      'Não fazer o teste nos 15 dias após colonoscopia ou nos 30 dias após enema opaco',
      'No dia: escovar os dentes (sem cola de prótese), não fumar, não mascar chiclete e não fazer exercícios',
    ],
    aviso: 'A dieta das 24 horas anteriores é essencial para a precisão do resultado.',
  },
  {
    id:      'pelvico',
    nome:    'Avaliação Pélvica (Biofeedback/EMG)',
    emoji:   '🧘',
    duracao: '40–60 min',
    itens: [
      'Não é necessário jejum',
      'Higiene íntima normal no dia',
      'Roupa confortável e de fácil remoção',
      'Trazer exames anteriores se houver (manometria anorretal, ultrassom pélvico)',
      'Informar todos os medicamentos em uso',
    ],
  },
]

// ─── Respostas automáticas por intenção ───────────────────────────────────────
export type NuveteResposta = {
  gatilhos:  string[]   // palavras-chave que ativam a resposta
  resposta:  string
  botoes?:   { label: string; acao: string }[]
}

export const NUVETE_RESPOSTAS: NuveteResposta[] = [

  // ── Médicas e equipe ─────────────────────────────────────────────────────────
  {
    gatilhos: ['dra vera', 'vera ângelo', 'vera angelo', 'dr vera', 'diretora técnica', 'fundadora', 'vera'],
    resposta: '👩‍⚕️ **Dra. Vera Ângelo**\nGastroenterologista · Sócia Fundadora da NU.V.E.M\n\n🎓 Mestre e Doutora em Patologia pela UFMG\n📜 Título de Especialista pela Federação Brasileira de Gastroenterologia\n📚 Professora convidada do Hospital Israelita Albert Einstein\n✍️ Autora de diversas obras pela Editora Rubio\n🔬 Atua em SIBO/IMO, testes respiratórios, motilidade digestiva e DGBI\n\n**CRM-MG 22284 · RQE 10411 · RQE 22736**',
    botoes: [
      { label: '👩‍⚕️ Ver perfil completo', acao: 'link:/dra-vera-angelo' },
      { label: '📅 Agendar com a Dra. Vera', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['dra eliane', 'eliane', 'basques', 'cirurgia pediátrica', 'diretora substituta'],
    resposta: '👩‍⚕️ **Dra. Eliane Basques Moura**\nCirurgiã Pediátrica · Diretora Técnica Substituta\n\nEspecialista em cirurgia pediátrica (RQE 9324) e cirurgia geral (RQE 70957). Atende crianças e adolescentes e atua em manometria anorretal e disfunções do assoalho pélvico na NU.V.E.M.\n\n**CRM-MG 27601 · RQE 9324 · RQE 70957**',
    botoes: [
      { label: '👩‍⚕️ Ver perfil completo', acao: 'link:/dra-eliane-basques' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['gabriel', 'dr. gabriel', 'dr gabriel', 'gabriel fernandes', 'gabriel de souza'],
    resposta: '👨‍⚕️ **Dr. Gabriel de Souza Fernandes Filho**\nGastroenterologia\n\nIntegra a equipe da NU.V.E.M com foco em gastroenterologia clínica. Atende particular e convênio.\n\nPara saber quais convênios, fale com a recepção pelo WhatsApp.',
    botoes: [
      { label: '👥 Ver toda a equipe', acao: 'link:/equipe' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['amanda', 'dra. amanda', 'dra amanda', 'amanda araújo', 'amanda araujo'],
    resposta: '👩‍⚕️ **Dra. Amanda Araújo**\nGastroenterologia e Motilidade Digestiva\n\nIntegra a equipe da NU.V.E.M com foco em gastroenterologia e motilidade digestiva. Atende particular e convênio.\n\nPara saber quais convênios, fale com a recepção pelo WhatsApp.',
    botoes: [
      { label: '👥 Ver toda a equipe', acao: 'link:/equipe' },
      { label: '💬 Falar com a recepção', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['anna karoline', 'anna', 'karoline', 'fisioterapeuta'],
    resposta: '👩‍⚕️ **Dra. Anna Karoline**\nFisioterapia Pélvica\n\nAtua em assoalho pélvico, biofeedback eletromiográfico e tratamento de incontinência. Realiza avaliações completas com equipamentos de EMG de superfície.',
    botoes: [
      { label: '🩺 Saiba mais sobre Fisioterapia Pélvica', acao: 'link:/especialidades/fisioterapia-pelvica' },
      { label: '📅 Agendar avaliação', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['claudia utsch', 'claudia', 'danielle martins', 'danielle'],
    resposta: '👩‍⚕️ **Equipe de Gastroenterologia:**\n\n- **Dra. Claudia Utsch**: Gastroenterologia Clínica\n- **Dra. Danielle Martins**: Gastroenterologia e DGBI\n\nAtuam em conjunto com a Dra. Vera Ângelo no atendimento de doenças digestivas.',
    botoes: [
      { label: '👥 Ver perfis completos', acao: 'link:/equipe' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['camilla mendes', 'camilla', 'clínica médica', 'clinica medica'],
    resposta: '👩‍⚕️ **Dra. Camilla Mendes**\nClínica Médica e Medicina Interna\n\nAtua no acompanhamento clínico integrado dos pacientes da NU.V.E.M.',
    botoes: [
      { label: '👥 Ver toda a equipe', acao: 'link:/equipe' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['luiza auarek', 'luiza', 'nefrologista'],
    resposta: '👩‍⚕️ **Dra. Luiza Auarek**\nNefrologia\n\nNefrologista responsável pelo cuidado da saúde renal integrado ao acompanhamento digestivo. Atende casos de doença renal crônica, nefrolitíase, hipertensão renal e alterações em exames.',
    botoes: [
      { label: '🩺 Saiba mais sobre Nefrologia', acao: 'link:/especialidades/nefrologia' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['mariana fernandes', 'mariana'],
    resposta: '👩‍⚕️ **Dra. Mariana Fernandes**\nPediatria\n\nPediatra com atuação em saúde digestiva infantil. Atende crianças e adolescentes com constipação, dor abdominal recorrente, refluxo e problemas alimentares.',
    botoes: [
      { label: '🩺 Saiba mais sobre Pediatria', acao: 'link:/especialidades/pediatria' },
      { label: '📅 Agendar consulta pediátrica', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['adrianna buzatti', 'adrianna', 'raissa dalat', 'raissa', 'cirurgiã pediátrica', 'cirurgia pediatrica'],
    resposta: '👩‍⚕️ **Cirurgia Pediátrica:**\n\n- **Dra. Raissa Dalat**: Cirurgia Pediátrica\n- **Dra. Adrianna Buzatti Viana**: Cirurgia Pediátrica (afastada no momento; para cirurgia pediátrica, a consulta é com a Dra. Raissa Dalat)\n- **Dra. Eliane Basques Moura**: Diretora Técnica Substituta, com atuação em manometria anorretal\n\nA equipe de cirurgia pediátrica atua de forma integrada com gastroenterologia e fisioterapia.',
    botoes: [
      { label: '👥 Ver toda a equipe', acao: 'link:/equipe' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['equipe', 'médicos', 'medicos', 'especialistas', 'quem atende', 'profissionais'],
    resposta: '👩‍⚕️ **Nossa Equipe Multidisciplinar:**\n\n**Sócias Fundadoras:**\n- Dra. Vera Ângelo: Gastroenterologia e Motilidade\n- Dra. Eliane Basques Moura: Cirurgia Pediátrica\n\n**Especialistas:**\n- Dra. Amanda Araújo: Gastroenterologia e Motilidade Digestiva\n- Dr. Gabriel de Souza Fernandes Filho: Gastroenterologia\n- Dra. Anna Karoline: Fisioterapia Pélvica\n- Dra. Claudia Utsch: Gastroenterologia\n- Dra. Danielle Martins: Gastroenterologia\n- Dra. Camilla Mendes: Clínica Médica\n- Dra. Luiza Auarek: Nefrologia\n- Dra. Mariana Fernandes: Pediatria\n- Dra. Adrianna Buzatti Viana: Cirurgia Pediátrica (afastada no momento)\n- Dra. Raissa Dalat: Cirurgia Pediátrica\n\nTodos atuam de forma integrada sob gestão ISO 9001 💙',
    botoes: [
      { label: '👥 Conhecer toda a equipe', acao: 'link:/equipe' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },

  // ── Especialidades ───────────────────────────────────────────────────────────
  {
    gatilhos: ['especialidade', 'especialidades', 'o que vocês tratam', 'o que voces tratam', 'que doenças', 'que doencas'],
    resposta: '🩺 **Especialidades da NU.V.E.M:**\n\n🔹 **Gastroenterologia**: doenças do aparelho digestivo\n🔹 **Fisioterapia Pélvica**: assoalho pélvico e constipação\n🔹 **Halitose**: diagnóstico e tratamento do mau hálito\n🔹 **Pediatria**: saúde digestiva infantil\n🔹 **Nefrologia**: saúde renal\n🔹 **Motilidade Digestiva**: exames funcionais avançados\n\nQuer saber mais sobre alguma especialidade específica?',
    botoes: [
      { label: '🩺 Ver todas as especialidades', acao: 'link:/especialidades' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['dgbi', 'doenças funcionais', 'doencas funcionais', 'intestino-cérebro', 'intestino-cerebro', 'cérebro-intestino', 'cerebro-intestino', 'exames normais', 'exame normal'],
    resposta: '🧠 **DGBI: Distúrbios da Interação Intestino-Cérebro**\n\nÉ o nome atual (critérios de Roma) para o que antes se chamava "doenças funcionais digestivas", como a síndrome do intestino irritável, a dispepsia funcional e o inchaço abdominal funcional.\n\nOs sintomas são reais, mesmo quando os exames de rotina vêm normais: envolvem a comunicação entre o intestino e o sistema nervoso, a sensibilidade visceral e a motilidade.\n\nNa NU.V.E.M, a avaliação é feita pela gastroenterologia, com apoio de exames funcionais (manometria, testes respiratórios) quando indicados.\n\n📖 Temos um artigo sobre isso: **Exames normais, mas a barriga continua incomodando? Entenda o que é um DGBI**',
    botoes: [
      { label: '📖 Ler o artigo', acao: 'link:/blog/o-que-e-dgbi-disturbio-interacao-intestino-cerebro' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['gastroenterologia', 'gastro', 'digestivo', 'intestino', 'estômago', 'estomago', 'cólon', 'colon', 'gastrite', 'colite', 'crohn', 'celiaca', 'celíaca'],
    resposta: '🔹 **Gastroenterologia**\n\nA NU.V.E.M atua no diagnóstico e no cuidado das doenças do aparelho digestivo:\n\n- Doença do refluxo (DRGE)\n- Acalasia e distúrbios motores esofágicos\n- Síndrome do intestino irritável (SII)\n- Doença de Crohn e retocolite\n- Doença celíaca\n- Gastrite e *H. pylori*\n- SIBO e disbiose intestinal\n- Constipação crônica\n- DGBI: distúrbios da interação intestino-cérebro (antigas "doenças funcionais digestivas")',
    botoes: [
      { label: '🩺 Saiba mais', acao: 'link:/especialidades/gastroenterologia' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['fisioterapia pélvica', 'pelvico', 'pélvico', 'assoalho pélvico', 'assoalho pelvico', 'incontinência', 'incontinencia', 'bexiga', 'constipação', 'constipacao'],
    resposta: '🔹 **Fisioterapia Pélvica**\n\nEspecialidade que cuida do assoalho pélvico, indicada para:\n\n- Incontinência urinária ou fecal\n- Constipação funcional\n- Disfunções do assoalho pélvico\n- Dor pélvica crônica\n- Preparação e recuperação pós-parto\n- Prolapso de órgãos pélvicos\n\nRealizamos avaliação com biofeedback e eletromiografia (EMG) de superfície.',
    botoes: [
      { label: '🩺 Saiba mais', acao: 'link:/especialidades/fisioterapia-pelvica' },
      { label: '📅 Agendar avaliação', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['pediatria', 'criança', 'crianca', 'bebê', 'bebe', 'infantil', 'filho', 'pediatra'],
    resposta: '🔹 **Pediatria**\n\nAtendemos crianças e adolescentes com queixas digestivas e funcionais:\n\n- Constipação infantil\n- Dor abdominal recorrente\n- Refluxo em crianças\n- Problemas alimentares\n- Avaliação do crescimento e saúde intestinal\n\nA Dra. Eliane Basques Moura, cirurgiã pediátrica, integra nossa equipe para os casos cirúrgicos.',
    botoes: [
      { label: '🩺 Saiba mais', acao: 'link:/especialidades/pediatria' },
      { label: '📅 Agendar consulta pediátrica', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['nefrologia', 'rim', 'rins', 'renal', 'nefro'],
    resposta: '🔹 **Nefrologia**\n\nA NU.V.E.M conta com nefrologista para cuidar da saúde renal de forma integrada com o acompanhamento digestivo:\n\n- Doença renal crônica\n- Pedras nos rins (nefrolitíase)\n- Hipertensão de causa renal\n- Alterações em exames de urina e sangue',
    botoes: [
      { label: '🩺 Saiba mais', acao: 'link:/especialidades/nefrologia' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['motilidade', 'motilidade digestiva', 'funcional'],
    resposta: '🔹 **Motilidade Digestiva**\n\nAvaliação dos movimentos e da função do aparelho digestivo com exames de alta precisão:\n\n- Manometria Esofágica de Alta Resolução\n- Manometria Anorretal\n- pHmetria e impedanciopHmetria esofágica (24h)\n- Testes Respiratórios (H₂, CH₄, H₂S)\n\nA Dra. Vera Ângelo, Diretora Técnica da clínica, atua nessa área.',
    botoes: [
      { label: '🩺 Saiba mais', acao: 'link:/especialidades/motilidade-digestiva' },
      { label: '📅 Agendar exame', acao: 'whatsapp' },
    ],
  },

  // ── Exames ───────────────────────────────────────────────────────────────────
  {
    gatilhos: ['exames', 'que exames', 'quais exames', 'exame disponível', 'exame disponivel'],
    resposta: '🔬 **Exames disponíveis na NU.V.E.M:**\n\n- 🫁 Manometria Esofágica (alta resolução e convencional)\n- 🩺 Manometria Anorretal\n- ⏱️ pHmetria e impedanciopHmetria esofágica (24h)\n- 💨 Testes Respiratórios (Lactose, Frutose, SIBO, *H. pylori*)\n- 🧘 Avaliação Pélvica (Biofeedback/EMG)\n\nQuer saber o preparo para algum exame?',
    botoes: [
      { label: '🔬 Ver todos os exames', acao: 'link:/exames' },
      { label: '📋 Ver preparos', acao: 'link:/exames/preparos' },
      { label: '📅 Agendar exame', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['laudo', 'resultado', 'quando fica pronto', 'prazo'],
    resposta: '📄 **Prazos dos laudos na NU.V.E.M:**\n\n- Manometria: até 3 dias úteis\n- pHmetria: alguns dias após a devolução do equipamento\n- Testes Respiratórios: até 3 dias úteis\n\nOs laudos seguem os processos da gestão certificada pela norma ISO 9001. Estruturados, detalhados e entregues no prazo. 💙',
    botoes: [
      { label: '📅 Agendar exame', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['encaminhamento', 'pedido médico', 'pedido medico', 'precisa de pedido', 'precisa de encaminhamento'],
    resposta: '📋 **Pedido médico:**\n\nPara a maioria dos **exames**, é necessário um pedido médico.\n\nPara **consultas**, não é necessário encaminhamento. Você pode agendar diretamente conosco!\n\nEm dúvida sobre seu caso? Nossa equipe te orienta pelo WhatsApp. 💙',
    botoes: [
      { label: '📱 Falar pelo WhatsApp', acao: 'whatsapp' },
    ],
  },

  // ── Respostas gerais ─────────────────────────────────────────────────────────
  {
    gatilhos: ['agendar', 'marcar', 'consulta', 'appointment', 'vaga'],
    resposta: 'Para agendar uma consulta na NU.V.E.M, você pode:\n\n📱 **WhatsApp:** (31) 99726-1029\n📞 **Telefone:** (31) 2537-3131\n🌐 **Online:** pelo nosso formulário de agendamento\n\nAtendemos de segunda a quinta, das 7h às 17h30, e sexta até 16h30.',
    botoes: [
      { label: '📱 Abrir WhatsApp', acao: 'whatsapp' },
      { label: '📋 Formulário online', acao: 'link:/agendar' },
    ],
  },
  {
    gatilhos: ['convenio', 'convênio', 'plano', 'saúde', 'unimed', 'amil'],
    resposta: 'Os convênios dependem do profissional e do exame. Todos os profissionais também atendem particular, com recibo para reembolso.\n\nPela Unimed (Unipart, Unimax, Uniplan), os exames feitos por convênio são pHmetria esofágica, manometria esofágica convencional e manometria anorretal. Os demais exames são particulares.\n\nOs testes respiratórios não são feitos por convênio. Se o seu plano for de uma seguradora de saúde, você pode pedir o reembolso à seguradora com o recibo da clínica. A Unimed não faz reembolso desses testes.\n\nA lista por profissional está na página de convênios. Se tiver dúvida sobre o seu plano, a recepção confirma pelo WhatsApp.',
    botoes: [
      { label: '💳 Ver convênios por profissional', acao: 'link:/convenios-medicos' },
    ],
  },
  {
    gatilhos: ['endereço', 'endereco', 'localização', 'localizacao', 'onde fica', 'como chegar', 'santa efigênia'],
    resposta: '📍 **NU.V.E.M Medicina**\nRua Ceará, 600 – Sala 101\nSanta Efigênia, Belo Horizonte – MG\n\n🚇 Próximo ao metrô Santa Efigênia\n🚌 Várias linhas de ônibus passam pela Rua Ceará\n🚗 Estacionamentos privados nas proximidades',
    botoes: [
      { label: '🗺️ Abrir no Maps', acao: 'link:https://goo.gl/maps/BELYyu7yUHd41gdc8' },
    ],
  },
  {
    gatilhos: ['horário', 'horario', 'funciona', 'aberto', 'atende'],
    resposta: '🕐 **Horário de Atendimento:**\nSegunda a quinta: 7h às 17h30\nSexta: 7h às 16h30\nSábado e domingo: fechado\n\n📞 (31) 2537-3131\n📱 (31) 99726-1029',
  },
  {
    gatilhos: ['teste respiratório', 'teste respiratorio', 'preparo respiratório', 'preparo respiratorio', 'exame respiratório', 'exame respiratorio'],
    resposta: '💨 **Testes Respiratórios na NU.V.E.M:**\n\nRealizamos os seguintes testes, todos não invasivos e sem coleta de sangue:\n\n- 🔬 **SIBO** (H₂/CH₄/H₂S): supercrescimento bacteriano\n- 🦠 ***H. pylori*** (UREA): diagnóstico da bactéria\n- 💨 **Lactose**: intolerância à lactose\n- 💨 **Frutose**: intolerância à frutose\n\nOs testes não são feitos por convênio. Se o seu plano for de uma seguradora de saúde, você pode pedir o reembolso com o recibo da clínica. A Unimed não reembolsa esses testes.\n\nPara qual exame você gostaria de ver o preparo?',
    botoes: [
      { label: '🔬 Preparo SIBO', acao: 'preparo:respiratorio-sibo' },
      { label: '🦠 Preparo H. pylori', acao: 'preparo:respiratorio-hpylori' },
      { label: '💨 Preparo Lactose/Frutose', acao: 'preparo:respiratorio-lactose' },
      { label: '📅 Agendar exame', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['sibo', 'supercrescimento', 'imo', 'libo'],
    resposta: 'A NU.V.E.M realiza testes respiratórios para investigação de SIBO (supercrescimento bacteriano intestinal) e IMO (supercrescimento de metanogênicos).\n\nO teste mede H₂, CH₄ e H₂S no ar expirado, sem coleta de sangue.\n\nGostaria de saber sobre o preparo para o teste respiratório?',
    botoes: [
      { label: '📋 Ver preparo SIBO', acao: 'preparo:respiratorio-sibo' },
      { label: '📅 Agendar exame', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['ensino', 'curso', 'treinamento', 'hands-on', 'capacitação'],
    resposta: 'O **NU.V.E.M Ensino** oferece formação especializada para médicos e profissionais de saúde:\n\n🎓 Aperfeiçoamento Teórico (~R$ 450)\n🔬 Imersão Hands-On (R$ 2.200–5.000)\n📜 Certificação ISO 9001 inclusa no Hands-On\n\nTrilhas: Gastroenterologia & Motilidade · Saúde Pélvica · Halitose\n\n📱 Informações sobre os cursos: WhatsApp (31) 97229-1029',
    botoes: [
      { label: '🎓 Ver programas de ensino', acao: 'link:/ensino' },
      { label: '📧 Solicitar informações', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['iso', '9001', 'certificação', 'certificado', 'qualidade'],
    resposta: 'A NU.V.E.M é uma clínica com certificação ISO 9001.\n\nIsso significa que cada processo, do agendamento ao diagnóstico, é padronizado, auditado e continuamente melhorado conforme padrões internacionais de qualidade.',
    botoes: [
      { label: '🏆 Saiba mais sobre a ISO 9001', acao: 'link:/gestao-da-qualidade' },
    ],
  },
  {
    gatilhos: ['h pylori', 'pylori', 'helicobacter'],
    resposta: 'O diagnóstico de *H. pylori* na NU.V.E.M é feito pelo **teste respiratório com ureia marcada**: não invasivo e sem endoscopia.\n\nGostaria de saber como se preparar para o exame?',
    botoes: [
      { label: '📋 Preparo H. pylori', acao: 'preparo:respiratorio-hpylori' },
      { label: '📅 Agendar', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['halitose', 'mau hálito', 'mau halito', 'hálito'],
    resposta: 'Na NU.V.E.M, a consulta de gastroenterologia investiga as causas digestivas da halitose (mau hálito), como refluxo, SIBO e H. pylori.\n\nA clínica não realiza halimetria nem sialometria. Quando a causa provável é oral, a orientação é procurar um dentista.\n\nGostaria de agendar uma consulta?',
    botoes: [
      { label: '🩺 Saiba mais', acao: 'link:/especialidades/halitose' },
      { label: '📅 Agendar consulta', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['manometria', 'esôfago', 'esofago', 'acalasia', 'disfagia'],
    resposta: 'A manometria de alta resolução avalia a motilidade do esôfago e os esfíncteres, sendo essencial no diagnóstico de acalasia, disfagia e refluxo.\n\nGostaria de saber como se preparar?',
    botoes: [
      { label: '📋 Preparo manometria', acao: 'preparo:manometria' },
      { label: '📅 Agendar', acao: 'whatsapp' },
    ],
  },
  {
    gatilhos: ['phmetria', 'ph', 'refluxo', 'azia', 'drge'],
    resposta: 'A pHmetria monitora o refluxo esofágico por 24 horas em ambiente ambulatorial. Você faz suas atividades normais enquanto o exame registra os episódios de refluxo.\n\nGostaria de ver o preparo?',
    botoes: [
      { label: '📋 Preparo pHmetria', acao: 'preparo:phmetria' },
    ],
  },
]

// ─── Perguntas frequentes ──────────────────────────────────────────────────────
export const NUVETE_FAQ = [
  {
    pergunta: 'Quanto tempo dura uma consulta na NU.V.E.M?',
    resposta: 'Consultas médicas têm duração média de 30 a 50 minutos. Já os exames variam: testes respiratórios levam 2–3 horas; manometria 30–60 min; pHmetria 24 horas de monitoramento.',
  },
  {
    pergunta: 'A clínica aceita planos de saúde?',
    resposta: 'Depende do profissional e do exame. Todos os profissionais também atendem particular, com recibo para reembolso. A lista por profissional está na página de convênios.',
  },
  {
    pergunta: 'Preciso de encaminhamento médico para os exames?',
    resposta: 'Para a maioria dos exames, sim. Um pedido médico é necessário. Para consultas, não é preciso encaminhamento. Nossa equipe pode orientar caso a caso.',
  },
  {
    pergunta: 'Os resultados ficam prontos no mesmo dia?',
    resposta: 'Depende do exame. Alguns laudos são emitidos em até 3 dias úteis. Para exames de 24h como a pHmetria, o laudo fica pronto em alguns dias após a devolução do equipamento.',
  },
]
