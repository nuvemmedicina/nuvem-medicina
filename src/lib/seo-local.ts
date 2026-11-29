import type { AppLocale } from '@/i18n/routing'

/**
 * Complemento de cidade para o H1 das páginas de serviço. Entra dentro do H1
 * como texto acessível (`sr-only`): leitores de tela e buscadores leem
 * "Manometria Esofágica em Belo Horizonte", e o visual do título não muda.
 */
export const EM_BH: Record<AppLocale, string> = {
  'pt-BR': ' em Belo Horizonte',
  en:      ' in Belo Horizonte',
  es:      ' en Belo Horizonte',
}
