import type { MetadataRoute } from 'next'
import { SITE_URL as BASE } from '@/lib/site'

/**
 * Rotas privadas, bloqueadas para todos os robôs.
 *
 * - /studio: painel do Sanity.
 * - /api: rotas internas.
 * - /avaliacao: pesquisa de satisfação (NPS) de quem já é paciente.
 * - /anamnese-ia: ferramenta interna dos profissionais. Já tem noindex, mas
 *   robôs de IA nem sempre leem a meta tag; o bloqueio aqui garante que o
 *   conteúdo não seja coletado.
 *
 * Paths com prefixo de idioma (/en, /es) precisam do próprio disallow: o
 * bloqueio de /avaliacao/ não cobre /en/avaliacao/.
 *
 * /obrigado e /links NÃO entram aqui de propósito: as páginas já declaram
 * noindex no próprio HTML, e bloqueá-las impediria o Google de rastreá-las
 * para ler esse noindex (continuariam indexáveis por links externos).
 */
const PRIVADAS = ['/api/', '/studio/', '/avaliacao/', '/anamnese-ia/']
const DISALLOW = PRIVADAS.flatMap(p =>
  p === '/api/' || p === '/studio/' ? [p] : [p, `/en${p}`, `/es${p}`],
)

/**
 * Buscadores e robôs de IA liberados de forma explícita. Cada grupo de
 * user-agent substitui o grupo "*" para aquele robô (regra do robots.txt), por
 * isso todos repetem a mesma lista de bloqueio. Antes, os grupos de IA só
 * bloqueavam /api/ e podiam rastrear /studio e /avaliacao.
 */
const ROBOS = [
  'Googlebot',        // Google Search
  'Bingbot',          // Bing (também alimenta o ChatGPT Search e o Copilot)
  'GPTBot',           // OpenAI, treinamento
  'OAI-SearchBot',    // OpenAI, busca do ChatGPT
  'ChatGPT-User',     // OpenAI, acesso a pedido do usuário
  'ClaudeBot',        // Anthropic, treinamento
  'Claude-SearchBot', // Anthropic, busca
  'Claude-User',      // Anthropic, acesso a pedido do usuário
  'PerplexityBot',    // Perplexity
  'Google-Extended',  // Gemini / IA do Google
  'Bytespider',       // ByteDance
  'CCBot',            // Common Crawl
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      ...ROBOS.map(userAgent => ({ userAgent, allow: '/', disallow: DISALLOW })),
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host:    BASE,
  }
}
