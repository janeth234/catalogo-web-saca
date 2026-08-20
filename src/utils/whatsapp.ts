import type { Product } from '../types/product';
import type { CartItem } from '../types/cart';
import { formatPrice } from './formatters';

export const WHATSAPP_PHONE = '51987654321'; // Número de atención Chamo Import

export function getGeneralWhatsAppUrl(): string {
  const message = '¡Hola Chamo Import! Quisiera recibir información y asesoría sobre el catálogo mayorista.';
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function getSingleProductQuoteUrl(product: Product, quantity = 1): string {
  const message = [
    '¡Hola Chamo Import! Deseo cotizar el siguiente producto:',
    `📦 *${product.nombre}*`,
    `🔖 *SKU:* ${product.sku}`,
    `🏷️ *Marca:* ${product.marca}`,
    `🔢 *Cantidad:* ${quantity} unidad(es)`,
    `💰 *Precio Referencial:* ${formatPrice(product.precio)}`,
    product.precioMayorista > 0 ? `📦 *Precio Mayorista:* ${formatPrice(product.precioMayorista)} (a partir de volumen)` : '',
    '\n¿Tienen disponibilidad para despacho inmediato y cotización formal? Gracias.',
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function getCartQuoteUrl(items: CartItem[], subtotal: number, customerName?: string): string {
  const lines = [
    '¡Hola Chamo Import! Deseo solicitar una *Cotización Mayorista* para los siguientes productos:',
    customerName ? `👤 *Cliente:* ${customerName}` : '',
    '--------------------------------------',
    ...items.map((item, idx) => {
      const p = item.product;
      const itemSubtotal = (p.precioMayorista > 0 && item.quantity >= 10 ? p.precioMayorista : p.precio) * item.quantity;
      return `${idx + 1}. *${p.nombre}*\n   - SKU: ${p.sku} | Marca: ${p.marca}\n   - Cantidad: ${item.quantity} unids.\n   - Subtotal est.: ${formatPrice(itemSubtotal)}`;
    }),
    '--------------------------------------',
    `📊 *TOTAL ESTIMADO:* ${formatPrice(subtotal)}`,
    '\nPor favor confirmar disponibilidad, descuentos adicionales por volumen y plazo de entrega.',
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
}
