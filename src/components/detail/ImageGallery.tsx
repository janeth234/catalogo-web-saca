import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, productName }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const currentImage = images && images.length > 0 ? images[selectedIndex] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      {/* Imagen Principal */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1/1',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          padding: 'var(--space-6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {hasError || !currentImage ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-muted)',
              gap: 'var(--space-2)',
            }}
          >
            <ImageOff size={56} color="var(--color-border)" />
            <span style={{ fontSize: 'var(--font-size-xs)' }}>Imagen de producto no disponible</span>
          </div>
        ) : (
          <img
            src={currentImage}
            alt={productName}
            onError={() => setHasError(true)}
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
            }}
          />
        )}
      </div>

      {/* Miniaturas (si hay más de 1) */}
      {images && images.length > 1 && (
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedIndex(idx);
                setHasError(false);
              }}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: 'var(--radius-md)',
                border: `2px solid ${selectedIndex === idx ? 'var(--color-primary)' : 'var(--color-border)'}`,
                padding: '4px',
                backgroundColor: '#FFFFFF',
                cursor: 'pointer',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={img}
                alt={`${productName} vista ${idx + 1}`}
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
