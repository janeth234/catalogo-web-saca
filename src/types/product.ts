export interface Product {
  id: string;
  sku: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  marca: string;
  precio: number;
  precioMayorista: number;
  precioAnterior: number | null;
  stock: number;
  imagenes: string[];
  destacado: boolean;
  etiquetas: string[];
  especificaciones: Record<string, string>;
}

export type SortOption = 'precio-asc' | 'precio-desc' | 'nombre-asc' | 'nombre-desc' | 'destacados';

export interface ProductFilters {
  searchQuery: string;
  categories: string[];
  brands: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: SortOption;
}
