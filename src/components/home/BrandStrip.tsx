import React from 'react';
import { Link } from 'react-router-dom';

interface BrandItem {
  name: string;
  logo: string;
}

const BRANDS: BrandItem[] = [
  { name: '3M', logo: '/brand/3m%20logo.png' },
  { name: 'BTicino', logo: '/brand/bticino%20logo.png' },
  { name: 'Philips', logo: '/brand/philips-transparent.png' },
  { name: 'Truper', logo: '/brand/truper-transparent.png' },
  { name: 'Indeco', logo: '/brand/indeco%20logo.png' },
  { name: 'Artesco', logo: '/brand/artesco-transparent.png' },
  {
    name: 'Stanley',
    logo: '/brand/png-transparent-stanley-black-decker-stanley-hand-tools-logo-heavy-machinery-others-miscellaneous-company-label-thumbnail.png',
  },
  { name: 'Scotch', logo: '/brand/scotch%20logo.png' },
  { name: 'Sika', logo: '/brand/sika%20logo.png' },
  { name: 'Total', logo: '/brand/total%20logo.png' },
];

export const BrandStrip: React.FC = () => {
  const repeatedBrands = [...BRANDS, ...BRANDS];

  return (
    <section id="marcas" className="brands-section" aria-labelledby="brands-title">
      <div className="brands-heading">
        <span>MARCAS</span>
        <h2 id="brands-title">DISTRIBUIDORAS</h2>
      </div>

      <div className="brands-viewport">
        <div className="brands-track">
          {repeatedBrands.map((brand, index) => (
            <Link
              key={`${brand.name}-${index}`}
              to={`/catalogo?brand=${encodeURIComponent(brand.name)}`}
              className="brand-card"
              aria-hidden={index >= BRANDS.length}
              tabIndex={index >= BRANDS.length ? -1 : 0}
              title={`Ver productos ${brand.name}`}
            >
              <img className="brand-logo" src={brand.logo} alt={brand.name} loading="lazy" />
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .brands-section {
          position: absolute; right: 0; bottom: 0; left: 0; z-index: 3;
          overflow: hidden; padding: 13px 0 17px;
          background: rgba(245, 247, 250, .96);
          border-top: 3px solid var(--color-primary);
        }
        .brands-heading { text-align: center; margin-bottom: 9px; }
        .brands-heading span {
          display: inline; color: #1d2b48; font-family: var(--font-heading);
          font-size: 12px; font-weight: 700; letter-spacing: .5px;
        }
        .brands-heading h2 {
          display: inline; margin: 0 0 0 7px; color: #1d2b48;
          font-size: 17px; font-weight: 800;
        }
        .brands-viewport {
          width: 100%; overflow: hidden; padding: 4px 0;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
        }
        .brands-track {
          display: flex; width: max-content; gap: 26px;
          animation: brands-infinite-scroll 28s linear infinite;
        }
        .brand-card {
          display: flex; align-items: center; justify-content: center;
          width: 165px; height: 62px; padding: 10px;
          background: transparent; border: 0;
          text-decoration: none;
          transition: transform .2s ease;
        }
        .brand-card:hover {
          transform: translateY(-4px);
        }
        .brand-logo {
          display: block; width: 100%; height: 100%;
          object-fit: contain;
        }
        .brands-viewport:hover .brands-track { animation-play-state: paused; }
        @keyframes brands-infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-50% - 13px)); }
        }
        @media (max-width: 600px) {
          .brands-section { padding: 10px 0 13px; }
          .brands-heading { margin-bottom: 7px; }
          .brands-track { gap: 14px; animation-duration: 22s; }
          .brand-card { width: 130px; height: 52px; padding: 8px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .brands-track { animation: none; }
        }
      `}</style>
    </section>
  );
};
