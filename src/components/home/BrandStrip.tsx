import React from 'react';
import { Link } from 'react-router-dom';

interface BrandItem {
  name: string;
  color: string;
  background?: string;
}

const BRANDS: BrandItem[] = [
  { name: 'STANLEY', color: '#111111', background: '#FFD100' },
  { name: 'TRUPER', color: '#F36F21' },
  { name: 'PHILIPS', color: '#0068B5' },
  { name: 'INDECO', color: '#0089CF' },
  { name: 'BTICINO', color: '#E30613' },
  { name: '3M', color: '#ED1C24' },
  { name: 'SIKA', color: '#D71920', background: '#FFD500' },
  { name: 'ARTESCO', color: '#E31E24' },
  { name: 'LEDVANCE', color: '#F15A24' },
  { name: 'SCHNEIDER', color: '#3DCD58' },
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
              <span
                className="brand-wordmark"
                style={{ color: brand.color, backgroundColor: brand.background ?? 'transparent' }}
              >
                {brand.name}
              </span>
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
          background: #fff; border: 1px solid #ececec;
          text-decoration: none; box-shadow: 0 3px 12px rgba(17, 35, 62, .05);
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .brand-card:hover {
          transform: translateY(-4px); box-shadow: 0 8px 20px rgba(17, 35, 62, .12);
        }
        .brand-wordmark {
          display: inline-flex; align-items: center; justify-content: center;
          max-width: 100%; padding: 4px 9px; border-radius: 3px;
          font-family: var(--font-heading); font-size: 19px;
          font-weight: 800; line-height: 1; white-space: nowrap;
          letter-spacing: -1px;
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
          .brand-wordmark { font-size: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .brands-track { animation: none; }
        }
      `}</style>
    </section>
  );
};
