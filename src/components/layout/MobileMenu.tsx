import React from 'react';
import { Link } from 'react-router-dom';
import { X, Phone, MessageCircle, Heart, Moon, Sun, ShoppingBag } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, openCart } = useCart();
  const { wishlist, openWishlist } = useWishlist();

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-drawer)',
        display: 'flex',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: 'relative',
          width: '85%',
          maxWidth: '320px',
          backgroundColor: 'var(--color-surface)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 1,
          padding: 'var(--space-6)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 'var(--space-6)',
            paddingBottom: 'var(--space-4)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <img src="/brand/logo.svg" alt="Chamo Import" style={{ height: '36px' }} />
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar menú"
            style={{
              padding: 'var(--space-2)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-text-muted)',
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Links */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <Link
            to="/"
            onClick={onClose}
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--font-size-base)',
            }}
          >
            Inicio
          </Link>
          <Link
            to="/catalogo"
            onClick={onClose}
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--font-size-base)',
            }}
          >
            Catálogo Completo
          </Link>
          <a
            href="/#categorias"
            onClick={onClose}
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--font-size-base)',
            }}
          >
            Categorías
          </a>
          <a
            href="/#marcas"
            onClick={onClose}
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--font-size-base)',
            }}
          >
            Marcas Oficiales
          </a>
          <a
            href="/#faq"
            onClick={onClose}
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--font-size-base)',
            }}
          >
            Preguntas Frecuentes
          </a>
          <a
            href="/#contacto"
            onClick={onClose}
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--font-size-base)',
            }}
          >
            Contacto Mayorista
          </a>
        </nav>

        {/* Acciones Rápidas */}
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-3)',
            paddingTop: 'var(--space-4)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              onClick={() => {
                onClose();
                openCart();
              }}
              className="btn btn-outline"
              style={{ flex: 1 }}
            >
              <ShoppingBag size={18} />
              Cotización ({totalItems})
            </button>
            <button
              onClick={() => {
                onClose();
                openWishlist();
              }}
              className="btn btn-outline"
              aria-label="Ver favoritos"
            >
              <Heart size={18} />
              ({wishlist.length})
            </button>
            <button
              onClick={toggleTheme}
              className="btn btn-outline"
              aria-label="Cambiar tema"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ width: '100%' }}
          >
            <MessageCircle size={18} />
            Cotizar por WhatsApp
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', justifyContent: 'center' }}>
            <Phone size={14} /> Central: +51 987 654 321
          </div>
        </div>
      </div>
    </div>
  );
};
