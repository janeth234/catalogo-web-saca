import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import type { SortOption } from '../../types/product';

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export const SortDropdown: React.FC<SortDropdownProps> = ({ value, onChange }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <ArrowUpDown size={16} color="var(--color-text-muted)" />
      <label htmlFor="sort-select" style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-muted)' }}>
        Ordenar por:
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        style={{
          fontSize: 'var(--font-size-xs)',
          padding: '6px 12px',
          borderRadius: 'var(--radius-md)',
          cursor: 'pointer',
        }}
      >
        <option value="destacados">Destacados primero</option>
        <option value="precio-asc">Menor precio</option>
        <option value="precio-desc">Mayor precio</option>
        <option value="nombre-asc">Nombre: A - Z</option>
        <option value="nombre-desc">Nombre: Z - A</option>
      </select>
    </div>
  );
};
