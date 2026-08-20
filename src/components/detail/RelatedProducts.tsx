import React, { useEffect, useState } from 'react';
import type { Product } from '../../types/product';
import { productService } from '../../services/productService';
import { ProductCard } from '../catalog/ProductCard';

interface RelatedProductsProps {
  categoryId: string;
  currentProductId: string;
  onSelectProduct?: (product: Product) => void;
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({
  categoryId,
  currentProductId,
  onSelectProduct,
}) => {
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    productService.getRelatedProducts(categoryId, currentProductId, 4).then((data) => {
      if (isMounted) {
        setRelated(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [categoryId, currentProductId]);

  if (!loading && related.length === 0) return null;

  return (
    <div style={{ marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)' }}>
      <h3
        style={{
          fontSize: 'var(--font-size-md)',
          marginBottom: 'var(--space-4)',
          color: 'var(--color-secondary)',
        }}
      >
        Productos Relacionados de la Misma Categoría
      </h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'var(--space-4)',
        }}
      >
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '260px', borderRadius: 'var(--radius-md)' }} />
            ))
          : related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelectProduct={onSelectProduct}
              />
            ))}
      </div>
    </div>
  );
};
