import React, { useState } from 'react';
import { ShoppingCart, Heart, Scale, ImageOff, Check } from 'lucide-react';
import type { Product } from '../../types/product';
import { formatPrice, calculateDiscount } from '../../utils/formatters';
import { getSingleProductQuoteUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';

interface ProductCardProps {
  product: Product;
  onSelectProduct?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const [imageError, setImageError] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();

  const isFavorite = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);
  const isOutOfStock = product.stock <= 0;
  const discountPercent = calculateDiscount(product.precioAnterior, product.precio);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  const handleWhatsAppQuote = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = getSingleProductQuoteUrl(product, 1);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  return (
    <article
      onClick={() => onSelectProduct && onSelectProduct(product)}
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
        transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
    >
      {/* Badges de Estado Superior */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {isOutOfStock ? (
          <span className="badge badge-danger">Agotado</span>
        ) : discountPercent ? (
          <span className="badge badge-primary">-{discountPercent}% Oferta</span>
        ) : product.destacado ? (
          <span className="badge badge-accent">Destacado</span>
        ) : product.etiquetas.includes('nuevo') ? (
          <span className="badge badge-success">Nuevo</span>
        ) : null}
      </div>

      {/* Botones Flotantes Superiores (Favorito / Comparar) */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <button
          onClick={handleWishlist}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--color-surface)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isFavorite ? 'var(--color-primary)' : 'var(--color-text-muted)',
          }}
        >
          <Heart size={16} fill={isFavorite ? 'var(--color-primary)' : 'none'} />
        </button>

        <button
          onClick={handleCompare}
          aria-label={isCompared ? 'Quitar de comparador' : 'Agregar al comparador'}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: isCompared ? 'var(--color-secondary)' : 'var(--color-surface)',
            color: isCompared ? '#FFFFFF' : 'var(--color-text-muted)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          title="Comparar especificaciones"
        >
          <Scale size={15} />
        </button>
      </div>

      {/* Imagen del Producto con Fallback */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1/1',
          backgroundColor: '#FFFFFF',
          padding: 'var(--space-4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        {imageError || !product.imagenes || product.imagenes.length === 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-muted)',
              gap: 'var(--space-2)',
            }}
          >
            <ImageOff size={40} color="var(--color-border)" />
            <span style={{ fontSize: '11px' }}>Imagen no disponible</span>
          </div>
        ) : (
          <img
            src={product.imagenes[0]}
            alt={product.nombre}
            loading="lazy"
            onError={() => setImageError(true)}
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
              transition: 'transform var(--transition-normal)',
            }}
          />
        )}
      </div>

      {/* Información del Producto */}
      <div
        style={{
          padding: 'var(--space-4)',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}
      >
        {/* Marca y SKU */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 'var(--font-size-xs)',
            marginBottom: 'var(--space-1)',
          }}
        >
          <span style={{ color: 'var(--color-primary)', fontWeight: 700, textTransform: 'uppercase' }}>
            {product.marca}
          </span>
          <span style={{ color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
            SKU: {product.sku}
          </span>
        </div>

        {/* Nombre con manejo de texto largo */}
        <h4
          title={product.nombre}
          style={{
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            lineHeight: 1.4,
            marginBottom: 'var(--space-3)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.8em',
          }}
        >
          {product.nombre}
        </h4>

        {/* Precios (Unitario y Mayorista) */}
        <div style={{ marginTop: 'auto', marginBottom: 'var(--space-3)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)' }}>
            <span
              style={{
                fontSize: 'var(--font-size-md)',
                fontWeight: 800,
                color: 'var(--color-primary)',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {formatPrice(product.precio)}
            </span>
            {product.precioAnterior && (
              <span
                style={{
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-text-muted)',
                  textDecoration: 'line-through',
                }}
              >
                {formatPrice(product.precioAnterior)}
              </span>
            )}
          </div>

          {product.precioMayorista > 0 && (
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              Mayorista: <strong style={{ color: 'var(--color-secondary)' }}>{formatPrice(product.precioMayorista)}</strong> (x volumen)
            </div>
          )}
        </div>

        {/* Estado de Stock */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            marginBottom: 'var(--space-3)',
            color: isOutOfStock ? 'var(--color-danger)' : product.stock < 10 ? 'var(--color-warning)' : 'var(--color-success)',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: isOutOfStock ? 'var(--color-danger)' : product.stock < 10 ? 'var(--color-warning)' : 'var(--color-success)',
            }}
          />
          {isOutOfStock ? 'Sin stock disponible' : product.stock < 10 ? `¡Últimas ${product.stock} unids!` : `En stock (${product.stock} unids)`}
        </div>

        {/* Botones de Acción */}
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            title="Agregar al carrito de cotización"
          >
            {addedAnimation ? <Check size={16} /> : <ShoppingCart size={16} />}
            <span>{addedAnimation ? '¡Agregado!' : 'Cotizar'}</span>
          </button>

          <button
            onClick={handleWhatsAppQuote}
            className="btn btn-whatsapp btn-sm"
            title="Cotizar directo por WhatsApp"
            style={{ padding: '0 var(--space-2)' }}
            aria-label="Cotizar por WhatsApp"
          >
            <WhatsAppIcon size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};
