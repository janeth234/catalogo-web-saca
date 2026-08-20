import React from 'react';
import { SearchX, RotateCcw } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  onReset?: () => void;
  resetText?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No se encontraron productos',
  message = 'Intenta ajustar los filtros de búsqueda, cambiar los términos o limpiar los criterios aplicados.',
  onReset,
  resetText = 'Limpiar todos los filtros',
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-12) var(--space-4)',
        textAlign: 'center',
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px dashed var(--color-border)',
        margin: 'var(--space-4) 0',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'rgba(0, 87, 187, 0.08)',
          color: 'var(--color-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-4)',
        }}
      >
        <SearchX size={32} />
      </div>
      <h3 style={{ marginBottom: 'var(--space-2)', color: 'var(--color-secondary)' }}>
        {title}
      </h3>
      <p style={{ maxWidth: '460px', marginBottom: 'var(--space-6)', fontSize: 'var(--font-size-sm)' }}>
        {message}
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="btn btn-primary"
          style={{ gap: 'var(--space-2)' }}
        >
          <RotateCcw size={16} />
          {resetText}
        </button>
      )}
    </div>
  );
};
