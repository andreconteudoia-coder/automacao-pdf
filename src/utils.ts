/**
 * Formata o telefone para o padrão brasileiro 55 + DDD + Número
 * Exemplo: (11) 99999-9999 -> 5511999999999
 */
export function formatPhone(numero: string): string {
  return numero
    .replace(/\D/g, '')
    .replace(/^0/, '')
    .replace(/^(\d{2})(\d+)/, '55$1$2');
}

/**
 * Mapeamento de produtos para links de PDF
 */
export const productMap: Record<string, string> = {
  'ebook_oracao': 'https://drive.google.com/SEU_LINK_ORACAO',
  'ebook_emagrecimento': 'https://drive.google.com/SEU_LINK_EMAGRECIMENTO'
};
