import React from 'react';
import { X, Trash2, ShoppingCart, MessageCircle, Scale } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';
import { getSingleProductQuoteUrl } from '../../utils/whatsapp';

export const CompareModal: React.FC = () => {
  const { compareList, isOpen, closeCompare, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();

  if (!isOpen || compareList.length === 0) return null;

  // Recolectar todas las especificaciones únicas entre los productos comparados
  const allSpecKeys = Array.from(
    new Set(compareList.flatMap((p) => Object.keys(p.especificaciones || {})))
  );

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
      <div
        onClick={closeCompare}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(4px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1000px',
          maxHeight: '90vh',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          overflowY: 'auto',
          zIndex: 1,
          padding: 'var(--space-6)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-4)',
            paddingBottom: 'var(--space-3)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Scale size={22} color="var(--color-primary)" />
            <h3 style={{ margin: 0 }}>Comparador Técnico de Productos</h3>
            <span className="badge badge-secondary">({compareList.length} seleccionados)</span>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              onClick={clearCompare}
              className="btn btn-outline btn-sm"
              style={{ color: 'var(--color-danger)' }}
            >
              <Trash2 size={14} /> Limpiar
            </button>
            <button
              onClick={closeCompare}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--color-surface-hover)',
              }}
              aria-label="Cerrar comparador"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Tabla Comparativa */}
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 'var(--font-size-xs)',
              minWidth: '600px',
            }}
          >
            <thead>
              <tr>
                <th style={{ padding: 'var(--space-3)', textAlign: 'left', width: '180px', borderBottom: '2px solid var(--color-border)' }}>
                  Característica
                </th>
                {compareList.map((p) => (
                  <th
                    key={p.id}
                    style={{
                      padding: 'var(--space-3)',
                      textAlign: 'center',
                      borderBottom: '2px solid var(--color-border)',
                      verticalAlign: 'top',
                    }}
                  >
                    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <button
                        onClick={() => removeFromCompare(p.id)}
                        style={{
                          position: 'absolute',
                          top: 0,
                          right: 0,
                          color: 'var(--color-text-muted)',
                        }}
                        aria-label={`Eliminar ${p.nombre} del comparador`}
                      >
                        <X size={14} />
                      </button>
                      <img
                        src={p.imagenes[0]}
                        alt={p.nombre}
                        style={{ width: '80px', height: '80px', objectFit: 'contain', backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-sm)' }}
                      />
                      <span style={{ fontWeight: 700, fontSize: '11px', color: 'var(--color-secondary)' }}>
                        {p.marca}
                      </span>
                      <span style={{ fontWeight: 600, fontSize: '12px', lineHeight: 1.3 }}>
                        {p.nombre}
                      </span>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: 'var(--color-primary)' }}>
                        {formatPrice(p.precio)}
                      </span>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                        <button
                          onClick={() => addToCart(p, 1)}
                          disabled={p.stock <= 0}
                          className="btn btn-primary btn-sm"
                          style={{ padding: '4px 8px', fontSize: '10px' }}
                        >
                          <ShoppingCart size={12} /> Cotizar
                        </button>
                        <a
                          href={getSingleProductQuoteUrl(p, 1)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-whatsapp btn-sm"
                          style={{ padding: '4px 8px' }}
                          title="WhatsApp"
                        >
                          <MessageCircle size={12} />
                        </a>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: 'var(--space-3)', fontWeight: 700, backgroundColor: 'var(--color-bg)' }}>SKU</td>
                {compareList.map((p) => (
                  <td key={p.id} style={{ padding: 'var(--space-3)', textAlign: 'center', fontFamily: 'monospace' }}>
                    {p.sku}
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ padding: 'var(--space-3)', fontWeight: 700, backgroundColor: 'var(--color-bg)' }}>Disponibilidad</td>
                {compareList.map((p) => (
                  <td key={p.id} style={{ padding: 'var(--space-3)', textAlign: 'center' }}>
                    <span className={p.stock > 0 ? 'badge badge-success' : 'badge badge-danger'}>
                      {p.stock > 0 ? `En stock (${p.stock})` : 'Agotado'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ padding: 'var(--space-3)', fontWeight: 700, backgroundColor: 'var(--color-bg)' }}>Precio Mayorista</td>
                {compareList.map((p) => (
                  <td key={p.id} style={{ padding: 'var(--space-3)', textAlign: 'center', fontWeight: 600 }}>
                    {p.precioMayorista > 0 ? formatPrice(p.precioMayorista) : 'A cotizar'}
                  </td>
                ))}
              </tr>
              {allSpecKeys.map((key) => (
                <tr key={key} style={{ borderTop: '1px solid var(--color-border)' }}>
                  <td style={{ padding: 'var(--space-3)', fontWeight: 600, color: 'var(--color-text-muted)', backgroundColor: 'var(--color-bg)' }}>
                    {key}
                  </td>
                  {compareList.map((p) => (
                    <td key={p.id} style={{ padding: 'var(--space-3)', textAlign: 'center' }}>
                      {p.especificaciones?.[key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
