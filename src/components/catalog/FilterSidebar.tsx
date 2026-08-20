import React from 'react';
import { RotateCcw, Filter } from 'lucide-react';
import type { Category } from '../../types/category';
import { formatPrice } from '../../utils/formatters';

interface FilterSidebarProps {
  categories: Category[];
  brands: string[];
  selectedCategories: string[];
  selectedBrands: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  onCategoryToggle: (categoryId: string) => void;
  onBrandToggle: (brandName: string) => void;
  onPriceChange: (min: number, max: number) => void;
  onInStockToggle: () => void;
  onClearFilters: () => void;
  totalFiltered: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  categories,
  brands,
  selectedCategories,
  selectedBrands,
  minPrice,
  maxPrice,
  inStockOnly,
  onCategoryToggle,
  onBrandToggle,
  onPriceChange,
  onInStockToggle,
  onClearFilters,
  totalFiltered,
}) => {
  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    minPrice > 0 ||
    maxPrice < 500 ||
    inStockOnly;

  return (
    <aside
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border)',
        padding: 'var(--space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-6)',
      }}
    >
      {/* Header de Filtros */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 'var(--space-3)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Filter size={18} color="var(--color-primary)" />
          <h3 style={{ fontSize: 'var(--font-size-base)', margin: 0 }}>Filtros</h3>
          <span className="badge badge-secondary">{totalFiltered}</span>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="btn btn-outline btn-sm"
            style={{ fontSize: '11px', padding: '2px 8px' }}
            title="Restablecer todos los filtros"
          >
            <RotateCcw size={12} />
            Limpiar
          </button>
        )}
      </div>

      {/* Disponibilidad de Stock */}
      <div>
        <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-2)' }}>
          Disponibilidad
        </h4>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            fontSize: 'var(--font-size-sm)',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onInStockToggle}
            style={{ cursor: 'pointer', accentColor: 'var(--color-primary)' }}
          />
          <span>Solo productos con stock disponible</span>
        </label>
      </div>

      {/* Categorías (Selección múltiple) */}
      <div>
        <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)' }}>
          Línea / Categoría
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', maxHeight: '220px', overflowY: 'auto' }}>
          {categories.map((cat) => {
            const isChecked = selectedCategories.includes(cat.id);
            return (
              <label
                key={cat.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 'var(--font-size-sm)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onCategoryToggle(cat.id)}
                    style={{ cursor: 'pointer', accentColor: 'var(--color-primary)' }}
                  />
                  <span>{cat.nombre}</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                  ({cat.contadorProductos})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Marcas (Selección múltiple) */}
      <div>
        <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)' }}>
          Marcas Distribuidas
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', maxHeight: '200px', overflowY: 'auto' }}>
          {brands.map((brand) => {
            const isChecked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  fontSize: 'var(--font-size-sm)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onBrandToggle(brand)}
                  style={{ cursor: 'pointer', accentColor: 'var(--color-primary)' }}
                />
                <span>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Rango de Precios */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
          <h4 style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>Rango de Precio</h4>
          <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-primary)' }}>
            {formatPrice(minPrice)} - {formatPrice(maxPrice)}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <input
            type="range"
            min="0"
            max="500"
            step="10"
            value={maxPrice}
            onChange={(e) => onPriceChange(minPrice, Number(e.target.value))}
            style={{ accentColor: 'var(--color-primary)', cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Mín (S/)</label>
              <input
                type="number"
                min="0"
                max={maxPrice}
                value={minPrice}
                onChange={(e) => onPriceChange(Number(e.target.value), maxPrice)}
                style={{ width: '100%', padding: '4px 8px', fontSize: 'var(--font-size-xs)' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Máx (S/)</label>
              <input
                type="number"
                min={minPrice}
                max="1000"
                value={maxPrice}
                onChange={(e) => onPriceChange(minPrice, Number(e.target.value))}
                style={{ width: '100%', padding: '4px 8px', fontSize: 'var(--font-size-xs)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
