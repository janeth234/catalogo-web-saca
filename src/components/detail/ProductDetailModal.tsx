import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  ShoppingCart,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Truck,
  Heart,
  Scale,
} from 'lucide-react';
import type { Product } from '../../types/product';
import { formatPrice, calculateDiscount } from '../../utils/formatters';
import { getSingleProductQuoteUrl } from '../../utils/whatsapp';
import { ImageGallery } from './ImageGallery';
import { SpecsTable } from './SpecsTable';
import { RelatedProducts } from './RelatedProducts';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectRelated?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onSelectRelated,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();

  if (!product) return null;

  const isFavorite = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);
  const isOutOfStock = product.stock <= 0;
  const discountPercent = calculateDiscount(product.precioAnterior, product.precio);

  const handleIncrement = () => {
    if (quantity < product.stock) setQuantity((q) => q + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity((q) => q - 1);
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWhatsAppQuote = () => {
    const url = getSingleProductQuoteUrl(product, quantity);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-modal)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-4)',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Modal Card */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '900px',
          maxHeight: '92vh',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          overflowY: 'auto',
          zIndex: 1,
          padding: 'var(--space-6)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Cerrar ventana de detalle"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'var(--color-surface-hover)',
            color: 'var(--color-text)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <X size={20} />
        </button>

        {/* Top Grid: Gallery & Info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-8)',
          }}
        >
          {/* Col 1: Galería */}
          <ImageGallery images={product.imagenes} productName={product.nombre} />

          {/* Col 2: Info & CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Header info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
              <span className="badge badge-primary">{product.marca}</span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
                SKU: {product.sku}
              </span>
              {discountPercent && <span className="badge badge-accent">-{discountPercent}% OFF</span>}
            </div>

            <h2 style={{ fontSize: 'var(--font-size-lg)', lineHeight: 1.3, marginBottom: 'var(--space-3)' }}>
              {product.nombre}
            </h2>

            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
              {product.descripcion}
            </p>

            {/* Price Box */}
            <div
              style={{
                backgroundColor: 'var(--color-bg)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                marginBottom: 'var(--space-4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800, color: 'var(--color-primary)' }}>
                  {formatPrice(product.precio)}
                </span>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Precio unitario sugerido</span>
              </div>

              {product.precioMayorista > 0 && (
                <div style={{ marginTop: 'var(--space-2)', paddingTop: 'var(--space-2)', borderTop: '1px dashed var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-secondary)' }}>
                    📦 Precio Mayorista por volumen:
                  </span>
                  <span style={{ fontSize: 'var(--font-size-md)', fontWeight: 800, color: 'var(--color-secondary)' }}>
                    {formatPrice(product.precioMayorista)}
                  </span>
                </div>
              )}
            </div>

            {/* Stock */}
            <div style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-xs)' }}>
              Estado:{' '}
              <strong style={{ color: isOutOfStock ? 'var(--color-danger)' : 'var(--color-success)' }}>
                {isOutOfStock ? 'Agotado temporalmente' : `En stock (${product.stock} unidades disponibles)`}
              </strong>
            </div>

            {/* Quantity Selector & Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600 }}>Cantidad:</span>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1 || isOutOfStock}
                    style={{ padding: '6px 12px' }}
                    aria-label="Disminuir cantidad"
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ padding: '0 12px', fontWeight: 700, fontSize: 'var(--font-size-sm)' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    disabled={quantity >= product.stock || isOutOfStock}
                    style={{ padding: '6px 12px' }}
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="btn btn-outline btn-sm"
                  title="Guardar en favoritos"
                >
                  <Heart size={16} fill={isFavorite ? 'var(--color-primary)' : 'none'} color={isFavorite ? 'var(--color-primary)' : 'currentColor'} />
                </button>

                <button
                  onClick={() => (isCompared ? removeFromCompare(product.id) : addToCompare(product))}
                  className="btn btn-outline btn-sm"
                  title="Comparar producto"
                >
                  <Scale size={16} color={isCompared ? 'var(--color-primary)' : 'currentColor'} />
                </button>
              </div>

              {/* Botones de Compra / Cotización */}
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  {added ? <Check size={18} /> : <ShoppingCart size={18} />}
                  {added ? '¡Añadido a lista!' : 'Agregar a Cotización'}
                </button>

                <button
                  onClick={handleWhatsAppQuote}
                  className="btn btn-whatsapp"
                  style={{ flex: 1 }}
                >
                  <MessageCircle size={18} />
                  Cotizar por WhatsApp
                </button>
              </div>

              {/* Garantía y Despacho */}
              <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-2)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={14} color="var(--color-success)" /> Garantía oficial
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Truck size={14} color="var(--color-secondary)" /> Despacho a provincia
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Especificaciones Técnicas */}
        <SpecsTable especificaciones={product.especificaciones} />

        {/* Productos Relacionados */}
        <RelatedProducts
          categoryId={product.categoria}
          currentProductId={product.id}
          onSelectProduct={(p) => {
            if (onSelectRelated) onSelectRelated(p);
          }}
        />
      </div>
    </div>
  );
};
