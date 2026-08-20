import React from 'react';
import type { Product } from '../../types/product';
import { ProductCard } from './ProductCard';
import { SkeletonCard } from '../common/SkeletonCard';
import { EmptyState } from '../common/EmptyState';

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  onSelectProduct?: (product: Product) => void;
  onClearFilters?: () => void;
  pageSize?: number;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading,
  onSelectProduct,
  onClearFilters,
  pageSize = 12,
}) => {
  if (loading) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: 'var(--space-6)',
        }}
      >
        {Array.from({ length: pageSize }).map((_, idx) => (
          <SkeletonCard key={`skel-${idx}`} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return <EmptyState onReset={onClearFilters} />;
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 'var(--space-6)',
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );
};
