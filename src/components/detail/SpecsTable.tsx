import React from 'react';

interface SpecsTableProps {
  especificaciones: Record<string, string>;
}

export const SpecsTable: React.FC<SpecsTableProps> = ({ especificaciones }) => {
  const entries = Object.entries(especificaciones || {});

  if (entries.length === 0) return null;

  return (
    <div style={{ marginTop: 'var(--space-4)' }}>
      <h4
        style={{
          fontSize: 'var(--font-size-sm)',
          marginBottom: 'var(--space-2)',
          color: 'var(--color-secondary)',
        }}
      >
        Especificaciones Técnicas
      </h4>
      <div
        style={{
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 'var(--font-size-xs)',
          }}
        >
          <tbody>
            {entries.map(([key, value], index) => (
              <tr
                key={key}
                style={{
                  backgroundColor:
                    index % 2 === 0 ? 'var(--color-surface)' : 'var(--color-bg)',
                  borderBottom:
                    index < entries.length - 1 ? '1px solid var(--color-border)' : 'none',
                }}
              >
                <td
                  style={{
                    padding: 'var(--space-2) var(--space-3)',
                    fontWeight: 600,
                    color: 'var(--color-text-muted)',
                    width: '38%',
                    borderRight: '1px solid var(--color-border)',
                  }}
                >
                  {key}
                </td>
                <td
                  style={{
                    padding: 'var(--space-2) var(--space-3)',
                    color: 'var(--color-text)',
                  }}
                >
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
