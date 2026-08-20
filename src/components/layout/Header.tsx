import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Menu,
  Moon,
  Sun,
  Heart,
  Scale,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCompare } from '../../context/CompareContext';
import { useTheme } from '../../context/ThemeContext';
import { MobileMenu } from './MobileMenu';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems, openCart } = useCart();
  const { wishlist, openWishlist } = useWishlist();
  const { compareList, openCompare } = useCompare();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalogo?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/catalogo');
    }
  };

  const isCurrent = (path: string) => location.pathname === path;

  return (
    <>
      {/* Barra superior de anuncios mayoristas */}
      <div
        style={{
          backgroundColor: 'var(--color-secondary)',
          color: '#FFFFFF',
          fontSize: 'var(--font-size-xs)',
          padding: '6px 0',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            🚚 <strong>Envíos a todo el Perú</strong> | Atención Mayorista y Distribuidores
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
            <span>Horario: Lun - Sáb 8:00am a 6:00pm</span>
            <button
              onClick={toggleTheme}
              style={{
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: 'var(--font-size-xs)',
              }}
              aria-label="Conmutar modo oscuro"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
            </button>
          </div>
        </div>
      </div>

      {/* Cabecera Principal Fija */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 'var(--z-sticky)',
          backgroundColor: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '74px',
            gap: 'var(--space-4)',
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              flexShrink: 0,
              position: 'relative',
              width: '125px',
              height: '70px',
              overflow: 'hidden',
            }}
            aria-label="Ir al inicio de Chamo Import"
          >
            <img
              src="/brand/logo%20chamo%20import.png"
              alt="Chamo Import S.R.L."
              style={{
                display: 'block',
                position: 'absolute',
                top: '-26px',
                left: 0,
                width: '125px',
                height: '125px',
                maxWidth: 'none',
                objectFit: 'contain',
              }}
            />
          </Link>

          {/* Buscador Central */}
          <form
            onSubmit={handleSearchSubmit}
            style={{
              flex: 1,
              maxWidth: '520px',
              display: 'flex',
              position: 'relative',
            }}
          >
            <input
              type="text"
              placeholder="Buscar por producto, SKU o marca (ej. Indeco, Truper)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--space-2) var(--space-4)',
                paddingRight: '40px',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--font-size-sm)',
              }}
            />
            <button
              type="submit"
              aria-label="Buscar"
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-text-muted)',
              }}
            >
              <Search size={18} />
            </button>
          </form>

          {/* Navegación Desktop */}
          <nav
            style={{
              display: 'none',
              gap: 'var(--space-4)',
              alignItems: 'center',
            }}
            className="desktop-nav"
          >
            <Link
              to="/"
              style={{
                fontWeight: isCurrent('/') ? 700 : 500,
                color: isCurrent('/') ? 'var(--color-primary)' : 'var(--color-text)',
                fontSize: 'var(--font-size-sm)',
              }}
            >
              Inicio
            </Link>
            <Link
              to="/catalogo"
              style={{
                fontWeight: isCurrent('/catalogo') ? 700 : 500,
                color: isCurrent('/catalogo') ? 'var(--color-primary)' : 'var(--color-text)',
                fontSize: 'var(--font-size-sm)',
              }}
            >
              Catálogo
            </Link>
            <a
              href="/#categorias"
              style={{
                fontWeight: 500,
                color: 'var(--color-text)',
                fontSize: 'var(--font-size-sm)',
              }}
            >
              Categorías
            </a>
            <a
              href="/#faq"
              style={{
                fontWeight: 500,
                color: 'var(--color-text)',
                fontSize: 'var(--font-size-sm)',
              }}
            >
              Preguntas
            </a>
            <a
              href="/#contacto"
              style={{
                fontWeight: 500,
                color: 'var(--color-text)',
                fontSize: 'var(--font-size-sm)',
              }}
            >
              Contacto
            </a>
          </nav>

          {/* Iconos de Acción & CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            {/* Comparador */}
            {compareList.length > 0 && (
              <button
                onClick={openCompare}
                className="btn btn-outline btn-sm"
                title="Comparador de productos"
                style={{ position: 'relative' }}
              >
                <Scale size={18} />
                <span className="badge badge-primary" style={{ padding: '0 5px' }}>
                  {compareList.length}
                </span>
              </button>
            )}

            {/* Favoritos */}
            <button
              onClick={openWishlist}
              className="btn btn-outline btn-sm"
              aria-label="Lista de Favoritos"
              title="Favoritos"
              style={{ position: 'relative' }}
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: 'var(--color-primary)',
                    color: '#FFFFFF',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '10px',
                    fontWeight: 700,
                    width: '18px',
                    height: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Carrito de Cotización */}
            <button
              onClick={openCart}
              id="btn-header-cart"
              className="btn btn-primary"
              style={{ position: 'relative', gap: 'var(--space-2)' }}
              aria-label="Abrir Carrito de Cotización"
            >
              <ShoppingCart size={18} />
              <span style={{ display: 'none' }} className="cart-text">Cotizar</span>
              {totalItems > 0 && (
                <span
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-primary)',
                    borderRadius: 'var(--radius-full)',
                    padding: '2px 7px',
                    fontSize: '11px',
                    fontWeight: 800,
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>

            {/* WhatsApp CTA */}
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp header-whatsapp-cta"
              style={{ display: 'none' }}
            >
              <WhatsAppIcon size={18} />
              Cotizar Mayorista
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="btn btn-outline mobile-menu-btn"
              aria-label="Abrir menú de navegación"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Responsive CSS for Header */}
        <style>{`
          @media (min-width: 900px) {
            .desktop-nav { display: flex !important; }
            .header-whatsapp-cta { display: inline-flex !important; }
            .cart-text { display: inline !important; }
            .mobile-menu-btn { display: none !important; }
          }
        `}</style>
      </header>

      {/* Drawer Móvil */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};
