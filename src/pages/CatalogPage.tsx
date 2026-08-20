import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import type { Product, SortOption } from '../types/product';
import type { Category } from '../types/category';
import { productService, type PaginatedResult } from '../services/productService';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBar } from '../components/catalog/SearchBar';
import { FilterSidebar } from '../components/catalog/FilterSidebar';
import { ActiveFilterBadges } from '../components/catalog/ActiveFilterBadges';
import { SortDropdown } from '../components/catalog/SortDropdown';
import { ProductGrid } from '../components/catalog/ProductGrid';
import { Pagination } from '../components/catalog/Pagination';
import { ProductDetailModal } from '../components/detail/ProductDetailModal';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Estados de datos
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [paginatedData, setPaginatedData] = useState<PaginatedResult<Product>>({
    data: [],
    total: 0,
    page: 1,
    pageSize: 12,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  // Estados de filtros
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
    const cat = searchParams.get('cat');
    return cat ? [cat] : [];
  });

  const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
    const brand = searchParams.get('brand');
    return brand ? [brand] : [];
  });

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('destacados');
  const [currentPage, setCurrentPage] = useState(1);

  // Modal de detalle y filtro móvil
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Carga inicial de categorías y marcas
  useEffect(() => {
    Promise.all([productService.getCategories(), productService.getBrands()]).then(
      ([cats, brs]) => {
        setCategories(cats);
        setBrands(brs);
      }
    );
  }, []);

  // Actualizar URL params cuando cambian los filtros principales
  useEffect(() => {
    const params: Record<string, string> = {};
    if (debouncedSearch.trim()) params.q = debouncedSearch.trim();
    if (selectedCategories.length === 1) params.cat = selectedCategories[0];
    if (selectedBrands.length === 1) params.brand = selectedBrands[0];
    setSearchParams(params, { replace: true });
  }, [debouncedSearch, selectedCategories, selectedBrands, setSearchParams]);

  // Carga de productos reactiva a filtros
  useEffect(() => {
    let isCurrent = true;
    setLoading(true);

    productService
      .getProducts(
        {
          searchQuery: debouncedSearch,
          categories: selectedCategories,
          brands: selectedBrands,
          minPrice,
          maxPrice: maxPrice < 500 ? maxPrice : undefined,
          inStockOnly,
          sortBy,
        },
        currentPage,
        12
      )
      .then((res) => {
        if (isCurrent) {
          setPaginatedData(res);
          setLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [debouncedSearch, selectedCategories, selectedBrands, minPrice, maxPrice, inStockOnly, sortBy, currentPage]);

  const handleCategoryToggle = (catId: string) => {
    setCurrentPage(1);
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const handleBrandToggle = (brand: string) => {
    setCurrentPage(1);
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice(0);
    setMaxPrice(500);
    setInStockOnly(false);
    setSortBy('destacados');
    setCurrentPage(1);
  };

  return (
    <main style={{ padding: 'var(--space-8) 0 var(--space-12) 0' }}>
      <div className="container">
        {/* Cabecera del Catálogo */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-2)' }}>
            Catálogo General de Productos
          </h1>
          <p style={{ fontSize: 'var(--font-size-sm)' }}>
            Explora nuestro inventario con precios en Soles (S/.) y disponibilidad en tiempo real para venta mayorista.
          </p>
        </div>

        {/* Barra superior de Búsqueda y Filtros Móviles */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-4)',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: 1 }}>
            <SearchBar value={searchQuery} onChange={(v) => { setSearchQuery(v); setCurrentPage(1); }} />
          </div>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="btn btn-outline mobile-filter-btn"
            style={{ display: 'inline-flex', gap: '6px' }}
          >
            <SlidersHorizontal size={18} />
            <span>Filtros</span>
          </button>
        </div>

        {/* Layout Grid: Sidebar Filtros + Contenido */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '280px 1fr',
            gap: 'var(--space-8)',
            alignItems: 'start',
          }}
          className="catalog-layout-grid"
        >
          {/* Sidebar Desktop */}
          <div className="desktop-filter-sidebar">
            <FilterSidebar
              categories={categories}
              brands={brands}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              minPrice={minPrice}
              maxPrice={maxPrice}
              inStockOnly={inStockOnly}
              onCategoryToggle={handleCategoryToggle}
              onBrandToggle={handleBrandToggle}
              onPriceChange={(min, max) => { setMinPrice(min); setMaxPrice(max); setCurrentPage(1); }}
              onInStockToggle={() => { setInStockOnly(!inStockOnly); setCurrentPage(1); }}
              onClearFilters={handleClearAll}
              totalFiltered={paginatedData.total}
            />
          </div>

          {/* Área Principal de Productos */}
          <div>
            {/* Chips de Filtros Activos & Ordenamiento */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 'var(--space-3)',
                marginBottom: 'var(--space-4)',
              }}
            >
              <ActiveFilterBadges
                categories={categories}
                selectedCategories={selectedCategories}
                selectedBrands={selectedBrands}
                searchQuery={debouncedSearch}
                minPrice={minPrice}
                maxPrice={maxPrice}
                inStockOnly={inStockOnly}
                onRemoveCategory={(id) => setSelectedCategories((prev) => prev.filter((c) => c !== id))}
                onRemoveBrand={(b) => setSelectedBrands((prev) => prev.filter((brand) => brand !== b))}
                onClearSearch={() => setSearchQuery('')}
                onResetPrice={() => { setMinPrice(0); setMaxPrice(500); }}
                onToggleInStock={() => setInStockOnly(false)}
                onClearAll={handleClearAll}
              />

              <div style={{ marginLeft: 'auto' }}>
                <SortDropdown value={sortBy} onChange={(val) => { setSortBy(val); setCurrentPage(1); }} />
              </div>
            </div>

            {/* Listado de Productos (RF-05) */}
            <ProductGrid
              products={paginatedData.data}
              loading={loading}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onClearFilters={handleClearAll}
              pageSize={12}
            />

            {/* Paginación Numerada (RF-09) */}
            {!loading && paginatedData.totalPages > 1 && (
              <Pagination
                currentPage={paginatedData.page}
                totalPages={paginatedData.totalPages}
                totalItems={paginatedData.total}
                pageSize={paginatedData.pageSize}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Modal Ficha Técnica de Producto */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectRelated={(p) => setSelectedProduct(p)}
      />

      {/* Drawer Filtros Móvil */}
      {mobileFilterOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 'var(--z-drawer)', display: 'flex' }}>
          <div onClick={() => setMobileFilterOpen(false)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)' }} />
          <div style={{ position: 'relative', width: '85%', maxWidth: '320px', backgroundColor: 'var(--color-surface)', height: '100%', padding: 'var(--space-6)', overflowY: 'auto', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Filter size={20} color="var(--color-primary)" />
                <h3 style={{ margin: 0 }}>Filtros</h3>
              </div>
              <button onClick={() => setMobileFilterOpen(false)} style={{ color: 'var(--color-text-muted)' }}>
                <X size={24} />
              </button>
            </div>
            <FilterSidebar
              categories={categories}
              brands={brands}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              minPrice={minPrice}
              maxPrice={maxPrice}
              inStockOnly={inStockOnly}
              onCategoryToggle={handleCategoryToggle}
              onBrandToggle={handleBrandToggle}
              onPriceChange={(min, max) => { setMinPrice(min); setMaxPrice(max); setCurrentPage(1); }}
              onInStockToggle={() => { setInStockOnly(!inStockOnly); setCurrentPage(1); }}
              onClearFilters={handleClearAll}
              totalFiltered={paginatedData.total}
            />
          </div>
        </div>
      )}

      {/* Responsive Breakpoints CSS */}
      <style>{`
        @media (max-width: 900px) {
          .catalog-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .desktop-filter-sidebar {
            display: none !important;
          }
          .mobile-filter-btn {
            display: inline-flex !important;
          }
        }
        @media (min-width: 901px) {
          .mobile-filter-btn {
            display: none !important;
          }
        }
      `}</style>
    </main>
  );
};
