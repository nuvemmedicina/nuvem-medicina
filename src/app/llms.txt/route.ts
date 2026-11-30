import { getAllPosts } from '@/lib/sanity/queries'
import { SITE_URL } from '@/lib/site'
import { EXAMES } from '@/lib/data'
import { ORDEM_EQUIPE, PROFISSIONAIS } from '@/lib/profissionais'
import { especialidadeDeExibicao, formatarRegistro, nomeCompleto } from '@/lib/profissionais-texto'
import { temPaginaPublica } from '@/lib/profissionais-publicacao'

export const revalidate = 3600

/**
 * /llms.txt: resumo factual da clínica para buscadores e assistentes de IA.
 *
 * Regras (Res. CFM nº 2.336/2023): texto neutro, sem adjetivos promocionais,
 * sem avaliações de pacientes, sem preços e sem promessa de resultado. A
 * equipe sai de src/lib/profissionais.ts, a mesma fonte das páginas do site:
 * "especialista" só aparece quando há RQE daquela especialidade.
 *
 * Fica como rota (e não como public/llms.txt) porque a lista da equipe e a
 * dos artigos do blog são geradas: assim não saem de sincronia com o site.
 */
const URL = (path: string) => `${SITE_URL}${path}`

const CABECALHO = `# NU.V.E.M Medicina

> Clínica de gastroenterologia e motilidade digestiva em Santa Efigênia, Belo Horizonte (MG), Brasil. Realiza exames de motilidade digestiva (manometria esofágica, manometria anorretal, pHmetria e impedanciopHmetria esofágica), testes respiratórios, avaliação pélvica e fisioterapia pélvica. Gestão certificada pela norma ABNT NBR ISO 9001:2015.

## Dados da clínica

- Nome: NU.V.E.M Medicina
- Endereço: Rua Ceará, 600 – Sala 101, Santa Efigênia, Belo Horizonte – MG, CEP 30150-310
- Telefone: (31) 2537-3131
- WhatsApp: (31) 99726-1029 (https://wa.me/553197261029)
- Horário: segunda a quinta, 7h–17h30; sexta, 7h–16h30
- Registro da clínica: CRM-MG 20532
- Responsável técnica: Dra. Vera Ângelo · CRM-MG 22284 · RQE 10411 · RQE 22736 · Diretora Técnica
- Site: ${SITE_URL}
- Google Maps: https://maps.google.com/?cid=7531971760716916228
- Instagram: https://www.instagram.com/nuvemmedicina/
- Doctoralia (Dra. Vera Ângelo): https://www.doctoralia.com.br/vera-angelo-andrade/gastroenterologista/belo-horizonte

## Exames que a clínica realiza

${EXAMES.map(ex => `- [${ex.title}](${URL(`/exames/${ex.id}`)}): ${ex.subtitle}`).join('\n')}
- Testes respiratórios disponíveis: SIBO e IMO (H₂, CH₄ e H₂S), H. pylori e intolerâncias alimentares (lactose e frutose).
- [Fisioterapia pélvica](${URL('/especialidades/fisioterapia-pelvica')}): reabilitação do assoalho pélvico com biofeedback.

## Exames que a clínica NÃO realiza

Endoscopia, colonoscopia, ultrassom, halimetria e sialometria. A consulta de gastroenterologia pode investigar causas digestivas do mau hálito (halitose), sem halimetria nem sialometria.

## Áreas de atendimento

- Gastroenterologia: distúrbios da interação cérebro-intestino (DGBI), SIBO, IMO, H. pylori, intolerâncias alimentares
- Motilidade digestiva: disfagia, acalasia, refluxo gastroesofágico
- Fisioterapia pélvica: incontinência urinária e fecal, constipação, disfunções do assoalho pélvico
- Halitose: investigação das causas digestivas na consulta de gastroenterologia
- Pediatria: saúde digestiva infantil
- Nefrologia: doenças renais

## Preparo para os exames

As orientações de preparo de cada exame estão em ${URL('/exames/preparos')}. Medicamentos de uso contínuo: conforme orientação do médico solicitante.`

const PAGINAS = `## Páginas principais

- [Início](${SITE_URL})
- [Sobre a clínica](${URL('/sobre')})
- [Equipe](${URL('/equipe')})
- [Especialidades](${URL('/especialidades')})
- [Exames](${URL('/exames')})
- [Preparos para exames](${URL('/exames/preparos')})
- [Convênios aceitos](${URL('/convenios-medicos')})
- [Gestão da qualidade ISO 9001](${URL('/gestao-da-qualidade')})
- [Agendar](${URL('/agendar')})
- [Contato](${URL('/contato')})
- [Blog](${URL('/blog')})
- [NU.V.E.M Ensino](${URL('/ensino')})`

const RODAPE = `## Aviso

As informações deste site têm caráter informativo e educacional, conforme a Res. CFM nº 2.336/2023, e não substituem a consulta médica. Convênios aceitos variam por profissional e por exame: ver ${URL('/convenios-medicos')}.`

async function secaoEquipe() {
  const porChave = new Map(PROFISSIONAIS.map(p => [p.slugAnamnese, p]))
  const ordenados = ORDEM_EQUIPE.map(c => porChave.get(c)).filter(p => p !== undefined)
  const linhas = await Promise.all(ordenados.map(async p => {
    const partes = [nomeCompleto(p), especialidadeDeExibicao(p).descricao, formatarRegistro(p.registro)]
    if (p.cargo) partes.push(p.cargo)
    const linha = partes.join(' · ')
    return (await temPaginaPublica(p)) ? `- [${linha}](${URL(`/${p.slug}`)})` : `- ${linha}`
  }))
  return `## Equipe\n\n${linhas.join('\n')}`
}

function linhaDoArtigo(titulo: string, slug: string, descricao?: string) {
  const desc = (descricao ?? '').trim().replace(/\s+/g, ' ')
  const link = `[${titulo}](${SITE_URL}/blog/${slug})`
  return desc ? `- ${link}: ${desc}` : `- ${link}`
}

export async function GET() {
  let secaoArtigos = ''
  try {
    const posts = await getAllPosts()
    if (posts.length > 0) {
      const linhas = posts.map(p => linhaDoArtigo(p.title, p.slug.current, p.respostaDireta ?? p.excerpt))
      secaoArtigos = `\n\n## Artigos do blog\n\n${linhas.join('\n')}`
    }
  } catch {
    // Sanity indisponível no momento da requisição: serve o restante do
    // arquivo sem a lista de artigos em vez de derrubar a rota inteira.
    secaoArtigos = ''
  }

  const corpo = `${CABECALHO}\n\n${await secaoEquipe()}\n\n${PAGINAS}${secaoArtigos}\n\n${RODAPE}\n`

  return new Response(corpo, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
