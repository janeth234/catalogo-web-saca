import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border)',
        padding: 'var(--space-4)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)',
      }}
    >
      <div
        className="skeleton"
        style={{
          width: '100%',
          aspectRatio: '1/1',
          borderRadius: 'var(--radius-md)',
        }}
      />
      <div
        className="skeleton"
        style={{
          width: '40%',
          height: '14px',
          borderRadius: 'var(--radius-sm)',
        }}
      />
      <div
        className="skeleton"
        style={{
          width: '85%',
          height: '18px',
          borderRadius: 'var(--radius-sm)',
        }}
      />
      <div
        className="skeleton"
        style={{
          width: '60%',
          height: '14px',
          borderRadius: 'var(--radius-sm)',
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 'auto',
          paddingTop: 'var(--space-2)',
        }}
      >
        <div
          className="skeleton"
          style={{
            width: '50%',
            height: '24px',
            borderRadius: 'var(--radius-sm)',
          }}
        />
        <div
          className="skeleton"
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-md)',
          }}
        />
      </div>
    </div>
  );
};
