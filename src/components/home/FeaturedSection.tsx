import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { Product } from '../../types/product';
import { productService } from '../../services/productService';
import { ProductCard } from '../catalog/ProductCard';
import { SkeletonCard } from '../common/SkeletonCard';

interface FeaturedSectionProps {
  onSelectProduct?: (product: Product) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ onSelectProduct }) => {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getFeaturedProducts(6).then((data) => {
      setFeatured(data);
      setLoading(false);
    });
  }, []);

  return (
    <section style={{ padding: 'var(--space-12) 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'var(--space-8)',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
          }}
        >
          <div>
            <div className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>
              <Sparkles size={12} /> SELECCIÓN DESTACADA
            </div>
            <h2>Productos Destacados y Ofertas Mayoristas</h2>
            <p style={{ margin: 'var(--space-1) 0 0' }}>
              Los productos de mayor demanda con stock listo para despacho inmediato.
            </p>
          </div>

          <Link to="/catalogo" className="btn btn-outline">
            Ver Todo el Catálogo <ArrowRight size={16} />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => <SkeletonCard key={idx} />)
            : featured.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={onSelectProduct}
                />
              ))}
        </div>
      </div>
    </section>
  );
};
