import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '../../types/category';
import { productService } from '../../services/productService';

export const CategoryGrid: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getCategories().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  return (
    <section id="categorias" style={{ padding: 'var(--space-12) 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          <div className="badge badge-secondary" style={{ marginBottom: 'var(--space-2)' }}>
            LÍNEAS DE DISTRIBUCIÓN
          </div>
          <h2>Explora Nuestras Categorías Mayoristas</h2>
          <p style={{ maxWidth: '600px', margin: 'var(--space-2) auto 0' }}>
            Inventario especializado con stock permanente y precios por mayor para cada sector.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="skeleton"
                  style={{ height: '220px', borderRadius: 'var(--radius-md)' }}
                />
              ))
            : categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/catalogo?cat=${cat.id}`}
                  style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    minHeight: '310px',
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
                  {/* Category Image */}
                  <div
                    style={{
                      position: 'relative',
                      height: '170px',
                      flexShrink: 0,
                      backgroundImage: `url("${cat.imagen}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: cat.id === 'escolar' ? '72% center' : 'center',
                    }}
                  />

                  {/* Product Count */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      zIndex: 2,
                      padding: 'var(--space-4)',
                      display: 'flex',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: 'rgba(0, 35, 70, 0.78)',
                        backdropFilter: 'blur(4px)',
                        color: '#FFFFFF',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: 'var(--font-size-xs)',
                        fontWeight: 600,
                      }}
                    >
                      {cat.contadorProductos} productos
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      padding: 'var(--space-4)',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      backgroundColor: 'var(--color-surface)',
                    }}
                  >
                    <h3
                      style={{
                        color: 'var(--color-text)',
                        fontSize: 'var(--font-size-md)',
                        marginBottom: 'var(--space-1)',
                      }}
                    >
                      {cat.nombre}
                    </h3>
                    <p
                      style={{
                        color: 'var(--color-text-muted)',
                        fontSize: 'var(--font-size-xs)',
                        lineHeight: 1.4,
                        marginBottom: 'var(--space-3)',
                      }}
                    >
                      {cat.descripcion}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-1)',
                        color: 'var(--color-primary)',
                        fontSize: 'var(--font-size-xs)',
                        fontWeight: 700,
                        marginTop: 'auto',
                      }}
                    >
                      Ver productos <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
};
