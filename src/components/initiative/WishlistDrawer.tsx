import React from 'react';
import { X, Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';
import type { Product } from '../../types/product';

interface WishlistDrawerProps {
  onSelectProduct?: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ onSelectProduct }) => {
  const { wishlist, isOpen, closeWishlist, toggleWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isOpen) return null;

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
      <div
        onClick={closeWishlist}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '380px',
          height: '100%',
          backgroundColor: 'var(--color-surface)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 1,
        }}
      >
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
            <Heart size={20} color="var(--color-primary)" fill="var(--color-primary)" />
            <h3 style={{ fontSize: 'var(--font-size-base)', margin: 0 }}>
              Mis Favoritos ({wishlist.length})
            </h3>
          </div>
          <button
            onClick={closeWishlist}
            aria-label="Cerrar favoritos"
            style={{ color: 'var(--color-text-muted)', padding: 'var(--space-1)' }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-4) var(--space-6)' }}>
          {wishlist.length === 0 ? (
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
              }}
            >
              <Heart size={40} color="var(--color-text-muted)" style={{ marginBottom: 'var(--space-2)' }} />
              <h4>No tienes productos guardados</h4>
              <p style={{ fontSize: 'var(--font-size-xs)' }}>
                Haz clic en el corazón de cualquier tarjeta para guardar tus productos preferidos.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {wishlist.map((product) => (
                <div
                  key={product.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-3)',
                    padding: 'var(--space-2) 0',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <img
                    src={product.imagenes[0]}
                    alt={product.nombre}
                    style={{ width: '48px', height: '48px', objectFit: 'contain', backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-sm)' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      onClick={() => {
                        closeWishlist();
                        if (onSelectProduct) onSelectProduct(product);
                      }}
                      style={{
                        fontSize: 'var(--font-size-xs)',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        cursor: 'pointer',
                      }}
                    >
                      {product.nombre}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {formatPrice(product.precio)}
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(product, 1)}
                    disabled={product.stock <= 0}
                    className="btn btn-primary btn-sm"
                    style={{ padding: '4px 8px' }}
                    title="Agregar a cotización"
                  >
                    <ShoppingCart size={14} />
                  </button>

                  <button
                    onClick={() => toggleWishlist(product)}
                    style={{ color: 'var(--color-text-muted)', padding: '4px' }}
                    aria-label="Quitar de favoritos"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              <button
                onClick={clearWishlist}
                style={{
                  fontSize: '11px',
                  color: 'var(--color-danger)',
                  marginTop: 'var(--space-2)',
                  alignSelf: 'flex-end',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Trash2 size={12} /> Limpiar todos
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
