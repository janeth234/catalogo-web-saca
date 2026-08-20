import React from 'react';
import { X } from 'lucide-react';
import type { Category } from '../../types/category';
import { formatPrice } from '../../utils/formatters';

interface ActiveFilterBadgesProps {
  categories: Category[];
  selectedCategories: string[];
  selectedBrands: string[];
  searchQuery: string;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  onRemoveCategory: (id: string) => void;
  onRemoveBrand: (brand: string) => void;
  onClearSearch: () => void;
  onResetPrice: () => void;
  onToggleInStock: () => void;
  onClearAll: () => void;
}

export const ActiveFilterBadges: React.FC<ActiveFilterBadgesProps> = ({
  categories,
  selectedCategories,
  selectedBrands,
  searchQuery,
  minPrice,
  maxPrice,
  inStockOnly,
  onRemoveCategory,
  onRemoveBrand,
  onClearSearch,
  onResetPrice,
  onToggleInStock,
  onClearAll,
}) => {
  const isPriceFiltered = minPrice > 0 || maxPrice < 500;
  const hasFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    searchQuery.trim() !== '' ||
    isPriceFiltered ||
    inStockOnly;

  if (!hasFilters) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 'var(--space-2)',
        marginBottom: 'var(--space-4)',
      }}
    >
      <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-muted)' }}>
        Filtros aplicados:
      </span>

      {/* Búsqueda activa */}
      {searchQuery && (
        <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          Texto: "{searchQuery}"
          <button onClick={onClearSearch} aria-label="Quitar búsqueda" style={{ color: 'inherit', display: 'flex' }}>
            <X size={12} />
          </button>
        </span>
      )}

      {/* Categorías activas */}
      {selectedCategories.map((catId) => {
        const cat = categories.find((c) => c.id === catId);
        return (
          <span key={catId} className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            {cat?.nombre || catId}
            <button onClick={() => onRemoveCategory(catId)} aria-label="Quitar categoría" style={{ color: 'inherit', display: 'flex' }}>
              <X size={12} />
            </button>
          </span>
        );
      })}

      {/* Marcas activas */}
      {selectedBrands.map((brand) => (
        <span key={brand} className="badge badge-accent" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#003366' }}>
          Marca: {brand}
          <button onClick={() => onRemoveBrand(brand)} aria-label="Quitar marca" style={{ color: 'inherit', display: 'flex' }}>
            <X size={12} />
          </button>
        </span>
      ))}

      {/* Rango de precio activo */}
      {isPriceFiltered && (
        <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          Precio: {formatPrice(minPrice)} - {formatPrice(maxPrice)}
          <button onClick={onResetPrice} aria-label="Restablecer precio" style={{ color: 'inherit', display: 'flex' }}>
            <X size={12} />
          </button>
        </span>
      )}

      {/* En stock activo */}
      {inStockOnly && (
        <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          Solo En Stock
          <button onClick={onToggleInStock} aria-label="Quitar filtro de stock" style={{ color: 'inherit', display: 'flex' }}>
            <X size={12} />
          </button>
        </span>
      )}

      {/* Limpiar todo */}
      <button
        onClick={onClearAll}
        style={{
          fontSize: '11px',
          color: 'var(--color-primary)',
          fontWeight: 600,
          textDecoration: 'underline',
          marginLeft: 'var(--space-2)',
        }}
      >
        Borrar todos
      </button>
    </div>
  );
};
