import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';
import { Product, ProductFilters, SortOption } from '../types/product';
import { Category } from '../types/category';
import { normalizeText } from '../utils/formatters';

const PRODUCTS: Product[] = productsData as unknown as Product[];
const CATEGORIES: Category[] = categoriesData as unknown as Category[];

// Función auxiliar para simular latencia de red de 500ms a 800ms
const simulateNetworkDelay = <T>(data: T, minMs = 500, maxMs = 800): Promise<T> => {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(JSON.parse(JSON.stringify(data)));
    }, delay);
  });
};

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const productService = {
  /**
   * Obtiene todas las categorías disponibles
   */
  async getCategories(): Promise<Category[]> {
    return simulateNetworkDelay(CATEGORIES);
  },

  /**
   * Obtiene una categoría por su ID
   */
  async getCategoryById(id: string): Promise<Category | null> {
    const category = CATEGORIES.find((c) => c.id === id) || null;
    return simulateNetworkDelay(category);
  },

  /**
   * Obtiene la lista única de marcas disponibles en los productos
   */
  async getBrands(): Promise<string[]> {
    const brands = Array.from(new Set(PRODUCTS.map((p) => p.marca))).sort();
    return simulateNetworkDelay(brands);
  },

  /**
   * Obtiene productos con filtrado, búsqueda insensible a tildes/mayúsculas, ordenamiento y paginación
   */
  async getProducts(
    filters: Partial<ProductFilters> = {},
    page = 1,
    pageSize = 12
  ): Promise<PaginatedResult<Product>> {
    let result = [...PRODUCTS];

    // Búsqueda por texto (nombre, SKU, marca)
    if (filters.searchQuery && filters.searchQuery.trim() !== '') {
      const normalizedQuery = normalizeText(filters.searchQuery);
      result = result.filter((p) => {
        const normName = normalizeText(p.nombre);
        const normSku = normalizeText(p.sku);
        const normBrand = normalizeText(p.marca);
        return (
          normName.includes(normalizedQuery) ||
          normSku.includes(normalizedQuery) ||
          normBrand.includes(normalizedQuery)
        );
      });
    }

    // Filtro por categoría (múltiple)
    if (filters.categories && filters.categories.length > 0) {
      result = result.filter((p) => filters.categories!.includes(p.categoria));
    }

    // Filtro por marca (múltiple)
    if (filters.brands && filters.brands.length > 0) {
      result = result.filter((p) => filters.brands!.includes(p.marca));
    }

    // Filtro por rango de precio
    if (typeof filters.minPrice === 'number' && filters.minPrice > 0) {
      result = result.filter((p) => p.precio >= filters.minPrice!);
    }
    if (typeof filters.maxPrice === 'number' && filters.maxPrice > 0) {
      result = result.filter((p) => p.precio <= filters.maxPrice!);
    }

    // Filtro solo en stock
    if (filters.inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    // Ordenamiento
    const sortBy: SortOption = filters.sortBy || 'destacados';
    result.sort((a, b) => {
      switch (sortBy) {
        case 'precio-asc':
          return a.precio - b.precio;
        case 'precio-desc':
          return b.precio - a.precio;
        case 'nombre-asc':
          return a.nombre.localeCompare(b.nombre, 'es');
        case 'nombre-desc':
          return b.nombre.localeCompare(a.nombre, 'es');
        case 'destacados':
        default:
          if (a.destacado && !b.destacado) return -1;
          if (!a.destacado && b.destacado) return 1;
          return 0;
      }
    });

    const total = result.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const validPage = Math.max(1, Math.min(page, totalPages));
    const startIndex = (validPage - 1) * pageSize;
    const paginatedData = result.slice(startIndex, startIndex + pageSize);

    return simulateNetworkDelay({
      data: paginatedData,
      total,
      page: validPage,
      pageSize,
      totalPages,
    });
  },

  /**
   * Obtiene un producto por su ID o SKU
   */
  async getProductById(id: string): Promise<Product | null> {
    const product = PRODUCTS.find((p) => p.id === id || p.sku === id) || null;
    return simulateNetworkDelay(product);
  },

  /**
   * Obtiene los productos destacados
   */
  async getFeaturedProducts(limit = 6): Promise<Product[]> {
    const featured = PRODUCTS.filter((p) => p.destacado).slice(0, limit);
    return simulateNetworkDelay(featured);
  },

  /**
   * Obtiene productos relacionados de la misma categoría (excluyendo el actual)
   */
  async getRelatedProducts(categoryId: string, currentProductId: string, limit = 4): Promise<Product[]> {
    const related = PRODUCTS.filter(
      (p) => p.categoria === categoryId && p.id !== currentProductId
    ).slice(0, limit);
    return simulateNetworkDelay(related);
  },
};
