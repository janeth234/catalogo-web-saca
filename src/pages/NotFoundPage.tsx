import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-16) var(--space-4)',
        textAlign: 'center',
        minHeight: '60vh',
      }}
    >
      <div
        style={{
          width: '80px',
          height: '80px',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'rgba(0, 87, 187, 0.1)',
          color: 'var(--color-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-6)',
        }}
      >
        <AlertCircle size={44} />
      </div>

      <span
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 800,
          color: 'var(--color-primary)',
          letterSpacing: '2px',
        }}
      >
        404
      </span>

      <h1 style={{ fontSize: 'var(--font-size-xl)', margin: 'var(--space-2) 0 var(--space-3)' }}>
        Página No Encontrada
      </h1>

      <p
        style={{
          maxWidth: '480px',
          color: 'var(--color-text-muted)',
          fontSize: 'var(--font-size-base)',
          lineHeight: 1.6,
          marginBottom: 'var(--space-8)',
        }}
      >
        La página o producto que estás buscando no existe, ha cambiado de enlace o no se encuentra disponible.
      </p>

      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary btn-lg">
          <Home size={18} />
          Volver al Inicio
        </Link>
        <Link to="/catalogo" className="btn btn-outline btn-lg">
          Explorar Catálogo
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
};
