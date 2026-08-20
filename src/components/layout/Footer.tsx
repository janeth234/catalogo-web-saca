import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
  Truck,
  CreditCard,
} from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-secondary)',
        color: '#FFFFFF',
        marginTop: 'auto',
        borderTop: '4px solid var(--color-primary)',
      }}
    >
      {/* Beneficios Mayoristas */}
      <div
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          padding: 'var(--space-8) 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <Truck size={36} color="var(--color-accent)" />
            <div>
              <h5 style={{ color: '#FFFFFF', marginBottom: '2px' }}>Despachos a Nivel Nacional</h5>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 'var(--font-size-xs)' }}>
                Envíos rápidos a agencias en Lima y todas las provincias.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <ShieldCheck size={36} color="var(--color-accent)" />
            <div>
              <h5 style={{ color: '#FFFFFF', marginBottom: '2px' }}>Marcas 100% Originales</h5>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 'var(--font-size-xs)' }}>
                Garantía oficial directa de fábrica y certificación técnica.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <CreditCard size={36} color="var(--color-accent)" />
            <div>
              <h5 style={{ color: '#FFFFFF', marginBottom: '2px' }}>Precios por Volumen</h5>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 'var(--font-size-xs)' }}>
                Tarifas especiales para ferreterías, contratistas y librerías.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div style={{ padding: 'var(--space-12) 0 var(--space-8) 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-8)',
          }}
        >
          {/* Columna 1: Marca y Resumen */}
          <div>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                width: '190px',
                height: '108px',
                overflow: 'hidden',
                marginBottom: 'var(--space-4)',
              }}
              aria-label="Ir al inicio de Chamo Import"
            >
              <img
                src="/brand/logo%20chamo%20import.png"
                alt="Chamo Import S.R.L."
                style={{
                  display: 'block',
                  position: 'absolute',
                  top: '-40px',
                  left: 0,
                  width: '190px',
                  height: '190px',
                  maxWidth: 'none',
                  objectFit: 'contain',
                }}
              />
            </Link>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: 'var(--font-size-sm)',
                lineHeight: 1.6,
                marginBottom: 'var(--space-4)',
              }}
            >
              Importadora y distribuidora mayorista líder en ferretería, iluminación, materiales eléctricos, selladores y campaña escolar.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 8.5V6.8c0-.8.5-1 1-1h2.8V2.1L14.7 2C11.6 2 10 3.9 10 6.5v2H7v4h3V22h4v-9.5h3.3l.6-4H14Z" />
                </svg>
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
                Instagram
              </a>
            </div>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-md)' }}>
              Navegación
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <li>
                <Link to="/" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/catalogo" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
                  Catálogo Completo
                </Link>
              </li>
              <li>
                <a href="/#categorias" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
                  Categorías de Productos
                </a>
              </li>
              <li>
                <a href="/#marcas" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
                  Marcas Distribuidas
                </a>
              </li>
              <li>
                <a href="/#faq" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Información de Contacto */}
          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-md)' }}>
              Contacto y Almacén
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: 'var(--font-size-sm)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-2)', color: 'rgba(255,255,255,0.8)' }}>
                <MapPin size={18} color="var(--color-accent)" style={{ flexShrink: 0 }} />
                <span>Av. Argentina 2450, Cercado de Lima, Lima - Perú</span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', color: 'rgba(255,255,255,0.8)' }}>
                <Phone size={18} color="var(--color-accent)" style={{ flexShrink: 0 }} />
                <span>+51 987 654 321 / (01) 456-7890</span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', color: 'rgba(255,255,255,0.8)' }}>
                <Mail size={18} color="var(--color-accent)" style={{ flexShrink: 0 }} />
                <span>ventas@chamoimport.com</span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', color: 'rgba(255,255,255,0.8)' }}>
                <Clock size={18} color="var(--color-accent)" style={{ flexShrink: 0 }} />
                <span>Lun - Sáb: 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Columna 4: Medios de Pago & Cotización */}
          <div>
            <h4 style={{ color: '#FFFFFF', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-md)' }}>
              Canales de Pago
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-xs)', marginBottom: 'var(--space-3)' }}>
              Aceptamos transferencias BCP, BBVA, Interbank, Yape y Plin para clientes corporativos.
            </p>
            <div className="payment-logos">
              <span className="payment-logo payment-bcp" title="Banco de Crédito del Perú">
                <b>BCP</b>
              </span>
              <span className="payment-logo payment-bbva" title="BBVA">
                <b>BBVA</b>
              </span>
              <span className="payment-logo payment-yape" title="Yape">
                <b>Yape</b>
              </span>
              <span className="payment-logo payment-plin" title="Plin">
                <b>plin</b>
              </span>
            </div>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm"
              style={{ width: '100%' }}
            >
              <MessageCircle size={16} />
              Asesoría WhatsApp
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .payment-logos {
          display: grid;
          grid-template-columns: repeat(2, minmax(72px, 1fr));
          gap: 9px;
          margin-bottom: var(--space-4);
        }
        .payment-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 42px;
          padding: 6px 10px;
          overflow: hidden;
          border-radius: 8px;
          background: #fff;
          box-shadow: 0 3px 10px rgba(0, 0, 0, .16);
          font-family: Arial, sans-serif;
          font-size: 18px;
          line-height: 1;
        }
        .payment-bcp { color: #003b7a; border-bottom: 4px solid #ff7a00; }
        .payment-bbva { color: #072f77; letter-spacing: -1px; }
        .payment-yape {
          color: #fff;
          background: linear-gradient(135deg, #742284, #5b146d);
          font-size: 19px;
        }
        .payment-plin {
          color: #fff;
          background: linear-gradient(135deg, #00a8e0, #7356a8, #e85092);
          font-size: 20px;
        }
      `}</style>

      {/* Copyright */}
      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          padding: 'var(--space-4) 0',
          fontSize: 'var(--font-size-xs)',
          color: 'rgba(255, 255, 255, 0.6)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          © {new Date().getFullYear()} Chamo Import S.R.L. - Todos los derechos reservados. Desarrollado para MTA Software.
        </div>
      </div>
    </footer>
  );
};
