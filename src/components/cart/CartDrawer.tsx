import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartItemRow } from './CartItemRow';
import { formatPrice } from '../../utils/formatters';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    totalItems,
    sendWhatsAppQuote,
  } = useCart();

  const [customerName, setCustomerName] = useState('');

  if (!isOpen) return null;

  const handleSend = () => {
    sendWhatsAppQuote(customerName);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-drawer)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Drawer Panel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '420px',
          height: '100%',
          backgroundColor: 'var(--color-surface)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: 'var(--space-4) var(--space-6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <ShoppingBag size={20} color="var(--color-primary)" />
            <h3 style={{ fontSize: 'var(--font-size-base)', margin: 0 }}>
              Lista de Cotización ({totalItems})
            </h3>
          </div>
          <button
            onClick={closeCart}
            aria-label="Cerrar panel de cotización"
            style={{
              padding: 'var(--space-1)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--color-text-muted)',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-6)' }}>
          {items.length === 0 ? (
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'var(--space-8) 0',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--color-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 'var(--space-3)',
                }}
              >
                <ShoppingBag size={32} color="var(--color-text-muted)" />
              </div>
              <h4 style={{ marginBottom: 'var(--space-1)' }}>Tu lista está vacía</h4>
              <p style={{ fontSize: 'var(--font-size-xs)', marginBottom: 'var(--space-4)' }}>
                Explora el catálogo y agrega productos para generar tu proforma mayorista.
              </p>
              <button onClick={closeCart} className="btn btn-secondary btn-sm">
                Explorar Catálogo <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-3)' }}>
                <button
                  onClick={clearCart}
                  style={{
                    fontSize: '11px',
                    color: 'var(--color-danger)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Trash2 size={12} /> Vaciar lista
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer with Subtotal and WhatsApp Action */}
        {items.length > 0 && (
          <div
            style={{
              padding: 'var(--space-4) var(--space-6)',
              borderTop: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            {/* Input nombre cliente opcional */}
            <div>
              <label style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '2px' }}>
                Tu Nombre o Razón Social (Opcional):
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej. Ferretería Central / Juan Pérez"
                style={{ width: '100%', fontSize: 'var(--font-size-xs)', padding: '6px 10px' }}
              />
            </div>

            {/* Subtotal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>Total Estimado:</span>
              <span
                style={{
                  fontSize: 'var(--font-size-lg)',
                  fontWeight: 800,
                  color: 'var(--color-primary)',
                }}
              >
                {formatPrice(subtotal)}
              </span>
            </div>

            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: 1.3 }}>
              * Los precios son referenciales. Un asesor confirmará descuentos adicionales por volumen y plazo de entrega.
            </p>

            {/* Send WhatsApp CTA */}
            <button
              onClick={handleSend}
              className="btn btn-whatsapp"
              style={{ width: '100%', padding: 'var(--space-3)' }}
            >
              <MessageCircle size={20} />
              Enviar Cotización por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
