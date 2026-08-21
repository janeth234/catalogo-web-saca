import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { BrandStrip } from './BrandStrip';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface Slide {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  primaryLink: string;
  primaryText: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    badge: 'DISTRIBUCIÓN MAYORISTA 2026',
    title: 'Precios de Importación en Ferretería y Herramientas',
    subtitle: 'STANLEY • TRUPER • INDECO • PHILIPS',
    description: 'Abastece tu ferretería o proyecto con las mejores marcas y garantía oficial de fábrica con despacho rápido a todo el país.',
    image: '/banners/ferreteria.png',
    primaryLink: '/catalogo?cat=ferreteria',
    primaryText: 'Explorar Herramientas',
  },
  {
    id: 2,
    badge: 'AHORRO ENERGÉTICO & PROYECTOS',
    title: 'Iluminación LED e Industrial de Alta Eficiencia',
    subtitle: 'REFLECTORES • PANELES • HIGHBAY',
    description: 'Soluciones completas de iluminación LED para obras, almacenes logísticos, industrias y oficinas comerciales con cotización instantánea.',
    image: '/banners/iluminacion.png',
    primaryLink: '/catalogo?cat=iluminacion',
    primaryText: 'Ver Iluminación LED',
  },
  {
    id: 3,
    badge: 'SEGURIDAD & MATERIALES ELÉCTRICOS',
    title: 'Cables Normados Indeco y Equipos de Protección 3M',
    subtitle: 'THW-90 • GUANTES • RESPIRADORES N95',
    description: 'Materiales 100% certificados con fichas técnicas homologadas para cumplir todas las normativas de seguridad laboral y edificación.',
    image: '/banners/cables%20y%20eeps.png',
    primaryLink: '/catalogo?cat=electricos',
    primaryText: 'Ver Materiales Eléctricos',
  },
  {
    id: 4,
    badge: 'CAMPAÑA ESCOLAR Y OFICINA 2026',
    title: 'Útiles Escolares y Adhesivos por Mayor Artesco & Sika',
    subtitle: 'CUADERNOS • SILICONAS • PLUMONES',
    description: 'Precios especiales por caja y fardo para librerías, distribuidores mayoristas y empresas de todo el Perú.',
    image: '/banners/campa%C3%B1a%20escolar%20banner.png',
    primaryLink: '/catalogo?cat=escolar',
    primaryText: 'Ver Campaña Escolar',
  },
];

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentSlide]);

  const slide = SLIDES[currentSlide];

  return (
    <section
      aria-label="Carrusel de promociones principales"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-secondary)',
        color: '#FFFFFF',
        overflow: 'hidden',
        minHeight: 'clamp(760px, calc(50vw + 260px), 1000px)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background Image with Dark Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: '260px',
          left: 0,
          backgroundImage: `url("${slide.image}")`,
          backgroundSize: 'contain',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#07182c',
          transition: 'background-image 0.5s ease-in-out',
        }}
      />

      <div
        className="container"
        style={{
          position: 'absolute',
          right: 0,
          bottom: '140px',
          left: 0,
          zIndex: 2,
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          padding: '0 var(--space-4)',
        }}
      >
        <div
          style={{
            flex: '1 1 460px',
            maxWidth: '680px',
            padding: '8px 18px',
            color: '#FFFFFF',
            textAlign: 'left',
          }}
        >
          <h1
            style={{
              color: '#FFFFFF',
              fontSize: 'clamp(1.05rem, 2.2vw, 1.45rem)',
              lineHeight: 1.25,
              marginBottom: '4px',
            }}
          >
            {slide.title}
          </h1>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.88)',
              fontSize: 'clamp(0.75rem, 1.3vw, 0.9rem)',
              lineHeight: 1.45,
              margin: 0,
            }}
          >
            {slide.description}
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            flex: '0 1 auto',
            gap: 'var(--space-3)',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
            padding: '2px 10px',
          }}
        >
            <Link to={slide.primaryLink} className="btn btn-primary btn-sm">
              {slide.primaryText}
              <ArrowRight size={18} />
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <WhatsAppIcon size={18} />
              Cotizar por WhatsApp
            </a>
        </div>
      </div>

      <BrandStrip />

      {/* Botones de Navegación Manual */}
      <button
        onClick={prevSlide}
        aria-label="Slide anterior"
        style={{
          position: 'absolute',
          left: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          color: '#FFFFFF',
          width: '42px',
          height: '42px',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3,
        }}
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Siguiente slide"
        style={{
          position: 'absolute',
          right: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          color: '#FFFFFF',
          width: '42px',
          height: '42px',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3,
        }}
      >
        <ChevronRight size={24} />
      </button>

      {/* Puntos Indicadores */}
      <div
        style={{
          position: 'absolute',
          bottom: '142px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 'var(--space-2)',
          zIndex: 3,
        }}
      >
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Ir al slide ${idx + 1}`}
            style={{
              width: currentSlide === idx ? '28px' : '10px',
              height: '10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: currentSlide === idx ? '#0072CE' : 'rgba(255, 255, 255, 0.4)',
              transition: 'all var(--transition-fast)',
            }}
          />
        ))}
      </div>

    </section>
  );
};
