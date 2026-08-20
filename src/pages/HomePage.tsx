import React, { useState } from 'react';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { ContactForm } from '../components/home/ContactForm';
import { ProductDetailModal } from '../components/detail/ProductDetailModal';
import type { Product } from '../types/product';

export const HomePage: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <main>
      {/* RF-02: Banner Principal Carrusel */}
      <HeroCarousel />

      {/* RF-03: Grilla de Categorías */}
      <CategoryGrid />

      {/* Productos Destacados */}
      <FeaturedSection onSelectProduct={(p) => setSelectedProduct(p)} />

      {/* RF-13: Preguntas Frecuentes Acordeón */}
      <FaqAccordion />

      {/* RF-14: Formulario de Contacto Validado */}
      <ContactForm />

      {/* RF-10: Modal de Detalle de Producto */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectRelated={(p) => setSelectedProduct(p)}
      />
    </main>
  );
};
