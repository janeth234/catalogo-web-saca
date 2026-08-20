/**
 * Utilidades de formateo para el catálogo web
 * Precios en soles peruanos (PEN) mediante Intl.NumberFormat("es-PE")
 */

const penFormatter = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(amount: number): string {
  if (typeof amount !== 'number' || isNaN(amount)) return 'S/ 0.00';
  return penFormatter.format(amount);
}

export function calculateDiscount(originalPrice: number | null, currentPrice: number): number | null {
  if (!originalPrice || originalPrice <= currentPrice) return null;
  const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  return discount > 0 ? discount : null;
}

export function normalizeText(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
