/**
 * Slug das traduções do blog.
 *
 * Cada idioma tem o seu próprio endereço (slug): o campo slug do schema post
 * não aceita o mesmo valor em dois documentos, e o Studio bloqueia o botão
 * Publish quando isso acontece. Por isso os scripts de tradução geram o slug
 * a partir do título traduzido e conferem, antes de gravar, se ele está livre.
 *
 * Exemplo: pt-BR "probioticos-o-que-a-ciencia-mostra-em-numeros",
 * en "probiotics-what-the-science-shows-in-numbers",
 * es "probioticos-lo-que-muestra-la-ciencia-en-numeros".
 */

/** Mesmo formato exigido pela validação do campo slug em src/sanity/schemaTypes/post.ts. */
export const FORMATO_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Gera o slug a partir de um título: minúsculas, sem acento, palavras
 * separadas por hífen. Apóstrofos são removidos ("doesn't" vira "doesnt").
 */
export function gerarSlug(titulo) {
  const slug = String(titulo ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  if (!FORMATO_SLUG.test(slug)) {
    throw new Error(`Não foi possível gerar um slug válido a partir do título "${titulo}".`)
  }
  return slug
}

/**
 * Procura outro artigo (rascunho ou publicado) que já use este slug.
 * `idProprio` é o _id do documento que será gravado (com ou sem "drafts."):
 * ele e a sua outra versão (rascunho/publicado) não contam como conflito.
 * Devolve o documento em conflito ou null.
 */
export async function slugEmUso(client, slug, idProprio) {
  const base = idProprio ? idProprio.replace(/^drafts\./, '') : null
  const ignorar = base ? [base, `drafts.${base}`] : []
  return client.fetch(
    `*[_type == "post" && slug.current == $slug && !(_id in $ignorar)][0]{ _id, title, language }`,
    { slug, ignorar },
    { perspective: 'raw' },
  )
}

/** Texto do aviso quando o slug já está em uso. */
export function avisoSlugEmUso(slug, lang, conflito) {
  return `${lang}: o slug "${slug}" já é usado por "${conflito.title}" (${conflito.language ?? 'pt-BR'}, ${conflito._id}). `
    + 'Cada idioma precisa de um endereço próprio: ajuste o título traduzido ou escolha o slug à mão no Studio. Nada foi gravado para este idioma.'
}

/**
 * Mapa slug pt-BR → slug no idioma `lang`, só com traduções PUBLICADAS
 * (rascunho daria 404 no site). Serve para trocar links internos
 * /blog/<slug-pt> pelo endereço do artigo no idioma de destino.
 */
export async function mapaSlugsPublicados(client, lang) {
  const linhas = await client.fetch(
    `*[_type == "post" && language == $lang && !(_id in path("drafts.**")) && defined(translationOf)]{
      "pt": translationOf->slug.current, "traduzido": slug.current
    }`,
    { lang },
    { perspective: 'raw' },
  )
  return new Map(linhas.filter(l => l.pt && l.traduzido).map(l => [l.pt, l.traduzido]))
}
