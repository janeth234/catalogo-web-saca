import React, { useState } from 'react';
import { Trash2, Plus, Minus, ImageOff } from 'lucide-react';
import type { CartItem } from '../../types/cart';
import { formatPrice } from '../../utils/formatters';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  const [imageError, setImageError] = useState(false);
  const { product, quantity } = item;
  const isWholesale = product.precioMayorista > 0 && quantity >= 10;
  const unitPrice = isWholesale ? product.precioMayorista : product.precio;
  const itemTotal = unitPrice * quantity;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-3)',
        marginBottom: 'var(--space-2)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--color-surface)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          overflow: 'hidden',
          padding: '2px',
        }}
      >
        {imageError || !product.imagenes || product.imagenes.length === 0 ? (
          <ImageOff size={20} color="var(--color-text-muted)" />
        ) : (
          <img
            src={product.imagenes[0]}
            alt={product.nombre}
            onError={() => setImageError(true)}
            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
          />
        )}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h4
          title={product.nombre}
          style={{
            fontSize: 'var(--font-size-xs)',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginBottom: '2px',
          }}
        >
          {product.nombre}
        </h4>
        <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
          SKU: {product.sku} | {formatPrice(unitPrice)} c/u
          {isWholesale && <span style={{ color: 'var(--color-secondary)', fontWeight: 700 }}> (Mayorista)</span>}
        </div>

        {/* Quantity Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              height: '24px',
            }}
          >
            <button
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              style={{ padding: '2px 6px' }}
              aria-label="Restar 1"
            >
              <Minus size={12} />
            </button>
            <span style={{ padding: '0 8px', fontSize: '11px', fontWeight: 700 }}>
              {quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= product.stock}
              style={{ padding: '2px 6px' }}
              aria-label="Sumar 1"
            >
              <Plus size={12} />
            </button>
          </div>

          <span
            style={{
              fontSize: 'var(--font-size-xs)',
              fontWeight: 700,
              color: 'var(--color-primary)',
              marginLeft: 'auto',
            }}
          >
            {formatPrice(itemTotal)}
          </span>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onRemove(product.id)}
        aria-label="Eliminar producto"
        style={{
          color: 'var(--color-text-muted)',
          padding: '4px',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};
