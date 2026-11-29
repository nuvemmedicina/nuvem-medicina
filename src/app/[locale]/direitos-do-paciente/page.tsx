import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero }       from '@/components/ui/PageHero'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { CONTATO }        from '@/lib/data'
import { compartilhamento } from '@/lib/metadata'
import { BreadcrumbJsonLd } from '@/components/ui/BreadcrumbJsonLd'

const TITULO_PAGINA    = 'Direitos e Deveres do Paciente'
const DESCRICAO_PAGINA = 'Direitos e deveres do paciente na NU.V.E.M Medicina, clínica de gastroenterologia em Belo Horizonte: atendimento, privacidade, consentimento e canais de contato.'

export const metadata: Metadata = {
  alternates:  { canonical: '/direitos-do-paciente' },
  title:       TITULO_PAGINA,
  description: DESCRICAO_PAGINA,
  ...compartilhamento(TITULO_PAGINA, DESCRICAO_PAGINA, '/direitos-do-paciente'),
}

const DIREITOS = [
  {
    letra: 'A',
    titulo: 'Atendimento Humanizado e Identificação',
    cor: 'teal',
    itens: [
      { titulo: 'Identidade', desc: 'Você tem o direito de ser identificado pelo seu nome e sobrenome, nunca pelo nome da sua patologia, número de prontuário ou qualquer outra forma impessoal.' },
      { titulo: 'Respeito', desc: 'Receber atendimento livre de preconceitos de origem, raça, gênero, idade, orientação sexual ou qualquer outra forma de discriminação.' },
      { titulo: 'Dignidade', desc: 'Ter preservada sua privacidade e integridade física durante qualquer consulta, exame ou procedimento realizado na clínica.' },
    ],
    lei: 'Lei nº 14.737/2023',
  },
  {
    letra: 'B',
    titulo: 'Direito a Acompanhante',
    cor: 'teal',
    itens: [
      { titulo: 'Escolha livre', desc: 'É um direito garantido a toda mulher indicar um acompanhante de sua livre escolha para consultas, exames e procedimentos realizados na NU.V.E.M Medicina.' },
      { titulo: 'Procedimentos com sedação', desc: 'Em casos de exames ou procedimentos que exijam sedação, caso a paciente não traga acompanhante, a clínica indicará um profissional de saúde (preferencialmente feminino) para acompanhar todo o ato, garantindo segurança e conforto.' },
      { titulo: 'Transparência', desc: 'Este direito visa assegurar o bem-estar da paciente em todos os momentos dentro de nossa unidade.' },
    ],
    lei: null,
  },
  {
    letra: 'C',
    titulo: 'Informação e Consentimento',
    cor: 'teal',
    itens: [
      { titulo: 'Clareza', desc: 'Receber informações claras, objetivas e compreensíveis sobre diagnósticos, exames e tratamentos, incluindo riscos, benefícios e alternativas disponíveis.' },
      { titulo: 'Consentimento livre e esclarecido', desc: 'Dar ou negar seu consentimento livre e esclarecido antes de qualquer procedimento ou exame, sem pressão ou coerção.' },
      { titulo: 'Acesso ao prontuário', desc: 'Ter acesso ao seu prontuário médico de acordo com as normas do Conselho Federal de Medicina e da LGPD.' },
      { titulo: 'Segunda opinião', desc: 'Buscar uma segunda opinião médica sem que isso prejudique seu atendimento ou relacionamento com a clínica.' },
    ],
    lei: null,
  },
  {
    letra: 'D',
    titulo: 'Privacidade e Dados (LGPD)',
    cor: 'teal',
    itens: [
      { titulo: 'Sigilo médico', desc: 'Seus dados de saúde são protegidos pela Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018). Garantimos que suas informações sensíveis sejam utilizadas estritamente para o seu cuidado médico.' },
      { titulo: 'Não compartilhamento', desc: 'Suas informações nunca serão compartilhadas com terceiros sem sua autorização expressa, exceto quando exigido por lei ou órgão regulador.' },
      { titulo: 'Seus direitos de dados', desc: 'Você pode acessar, corrigir ou solicitar a eliminação dos seus dados a qualquer momento. Consulte nossa Política de Privacidade para detalhes.' },
    ],
    lei: 'LGPD, Lei nº 13.709/2018',
    linkLei: '/politica-de-privacidade',
  },
]

const DEVERES = [
  { num: '01', titulo: 'Informação verídica', desc: 'Fornecer informações precisas e completas sobre seu histórico de saúde, uso de medicamentos e alergias, informação essencial para um diagnóstico seguro.' },
  { num: '02', titulo: 'Comprometimento com o preparo', desc: 'Seguir rigorosamente as recomendações de preparo para exames e as orientações médicas pós-atendimento. O preparo correto garante a precisão do diagnóstico.' },
  { num: '03', titulo: 'Respeito mútuo', desc: 'Tratar com cortesia e respeito todos os profissionais, colaboradores e demais pacientes da clínica. O respeito é a base de um ambiente seguro e acolhedor.' },
  { num: '04', titulo: 'Pontualidade', desc: 'Comparecer aos horários agendados ou avisar com antecedência mínima de 24 horas em caso de cancelamento, permitindo que outra pessoa seja atendida.' },
  { num: '05', titulo: 'Documentação', desc: 'Apresentar documentos necessários (pedido médico, carteirinha do convênio, documento de identidade) no dia do atendimento ou exame.' },
]

export default function DireitosPacientePage() {
  return (
    <>
      <BreadcrumbJsonLd itens={[{ name: 'Direitos do Paciente', path: '/direitos-do-paciente' }]} />
      <PageHero
        tag="Transparência e Cuidado"
        title={<>Direitos e Deveres <em>do Paciente</em></>}
        desc="Na NU.V.E.M Medicina acreditamos que a base de um bom atendimento é o respeito mútuo e a clareza nas informações. Conheça seus direitos e como colaboramos para sua segurança."
      />

      <SectionWrapper dark>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 border border-teal/20 rounded-xl px-6 py-4 mb-8 reveal" style={{ background: 'rgba(203,228,230,0.25)' }}>
            <span className="text-2xl">⚖️</span>
            <p className="text-[0.88rem] text-teal font-medium">Seu cuidado começa pelo respeito aos seus direitos</p>
          </div>
          <p className="text-[0.9rem] font-light text-steel/65 leading-[1.9] reveal reveal-d1">
            Estes direitos são garantidos pela legislação brasileira, pelo Conselho Federal de Medicina e pelos valores que fundamentam o atendimento da NU.V.E.M Medicina. Conhecê-los é o primeiro passo para uma relação de confiança e cuidado mútuo.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="text-center mb-14">
          <p className="sec-tag justify-center reveal">Seus Direitos</p>
          <h2 className="sec-title reveal reveal-d1">Pilares do atendimento <em>humanizado</em></h2>
        </div>
        <div className="space-y-6 max-w-4xl mx-auto">
          {DIREITOS.map((d, di) => (
            <div key={d.letra} className={`bg-white border border-teal/10 rounded-2xl overflow-hidden shadow-sm reveal reveal-d${di % 2}`}>
              <div className="px-8 py-5 flex items-center gap-4" style={{ background: 'rgba(203,228,230,0.18)' }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-[1rem] font-bold shrink-0 bg-teal/10 border border-teal/20 text-teal">
                  {d.letra}
                </div>
                <div className="flex-1">
                  <h3 className="text-[1rem] font-semibold text-steel">{d.titulo}</h3>
                  {d.lei && (
                    <span className="text-[0.68rem] font-medium text-steel/45">
                      {(d as any).linkLei ? <Link href={(d as any).linkLei} className="hover:text-teal transition-colors">{d.lei} ↗</Link> : d.lei}
                    </span>
                  )}
                </div>
              </div>
              <div className="px-8 pb-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {d.itens.map((item) => (
                  <div key={item.titulo} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-teal" />
                    <div>
                      <p className="text-[0.85rem] font-semibold text-steel mb-1">{item.titulo}</p>
                      <p className="text-[0.8rem] font-light text-steel/60 leading-[1.7]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper dark>
        <div className="text-center mb-12">
          <p className="sec-tag justify-center reveal">Seus Deveres</p>
          <h2 className="sec-title reveal reveal-d1">Para um cuidado <em>completo</em></h2>
          <p className="text-[0.88rem] text-steel/65 mt-3 max-w-lg mx-auto reveal reveal-d2">A colaboração do paciente é fundamental para garantir a qualidade e a precisão do atendimento.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {DEVERES.map((d, i) => (
            <div key={d.num} className={`bg-white border border-teal/10 rounded-xl p-7 hover:border-teal/25 shadow-sm transition-all reveal reveal-d${i % 3}`}>
              <span className="font-serif text-[3rem] font-light text-teal/10 leading-none block mb-4">{d.num}</span>
              <h3 className="text-[0.92rem] font-semibold text-steel mb-3">{d.titulo}</h3>
              <p className="text-[0.8rem] font-light text-steel/60 leading-[1.75]">{d.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-4xl block mb-6">💬</span>
          <p className="sec-tag justify-center reveal">Queremos te ouvir</p>
          <h2 className="sec-title reveal reveal-d1 mb-4">Algo não foi como <em>esperado?</em></h2>
          <p className="text-[0.88rem] font-light text-steel/65 leading-[1.85] mb-8 reveal reveal-d2">
            Se você sente que algum destes direitos não foi respeitado, ou tem sugestões para melhorarmos nossa experiência, entre em contato. Sua opinião é parte essencial do nosso Sistema de Gestão da Qualidade ISO 9001.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 reveal reveal-d3">
            <a href={CONTATO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 bg-white border border-teal/10 rounded-xl p-5 hover:border-teal/25 shadow-sm transition-all">
              <span className="text-2xl">📱</span>
              <span className="text-[0.82rem] font-semibold text-steel">{CONTATO.whatsapp}</span>
              <span className="text-[0.7rem] text-steel/45">WhatsApp</span>
            </a>
            <a href={`tel:${CONTATO.telefone.replace(/\D/g,'')}`} className="flex flex-col items-center gap-2 bg-white border border-teal/10 rounded-xl p-5 hover:border-teal/25 shadow-sm transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-[0.82rem] font-semibold text-steel">{CONTATO.telefone}</span>
              <span className="text-[0.7rem] text-steel/45">Telefone</span>
            </a>
            <a href={`mailto:${CONTATO.email}`} className="flex flex-col items-center gap-2 bg-white border border-teal/10 rounded-xl p-5 hover:border-teal/25 shadow-sm transition-all">
              <span className="text-2xl">✉️</span>
              <span className="text-[0.82rem] font-semibold text-steel truncate w-full text-center">{CONTATO.email}</span>
              <span className="text-[0.7rem] text-steel/45">E-mail</span>
            </a>
          </div>
          <div className="bg-white border border-teal/10 shadow-sm rounded-xl p-6 text-left reveal reveal-d4">
            <p className="text-[0.68rem] font-bold uppercase tracking-[.1em] text-steel/45 mb-4">Responsáveis Técnicos</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Link href="/dra-vera-angelo" className="text-[0.85rem] font-semibold text-steel hover:text-teal transition-colors">Dra. Vera Ângelo</Link>
                <p className="text-[0.72rem] text-steel/45 mt-0.5">CRM 22284 MG · RQE 10411 · RQE 22736</p>
                <p className="text-[0.72rem] text-steel/60 mt-0.5">Diretora Técnica</p>
              </div>
              <div>
                <Link href="/dra-eliane-basques" className="text-[0.85rem] font-semibold text-steel hover:text-teal transition-colors">Dra. Eliane Basques Moura</Link>
                <p className="text-[0.72rem] text-steel/45 mt-0.5">CRM 27601 MG · RQE 9324</p>
                <p className="text-[0.72rem] text-steel/60 mt-0.5">Diretora Técnica Substituta</p>
              </div>
            </div>
            <p className="text-[0.7rem] text-steel/40 mt-4 pt-4 border-t border-teal/10">Inscrita sob CRM n° 0020532-MG · CNPJ 42.678.705/0001-02</p>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
