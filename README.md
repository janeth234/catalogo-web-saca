# Chamo Import - Catálogo Web Mayorista Frontend

> **Actividad de Práctica MTA Software**  
> Interfaz completa de catálogo web mayorista construida sobre datos simulados, respetando una identidad de marca existente, tokens de diseño y los requisitos funcionales **RF-01 a RF-17**.

---

## 1. Descripción del Proyecto

**Chamo Import** es una aplicación web responsiva de comercio mayorista especializada en la distribución e importación de 5 líneas de productos:
1. **Ferretería y Herramientas** (Manuales, eléctricas y cerrajería)
2. **Iluminación LED e Industrial** (Reflectores, paneles y campanas HighBay)
3. **Artículos y Materiales Eléctricos** (Cables INDECO, interruptores Bticino y canaletas)
4. **Adhesivos, Cintas y Selladores** (Siliconas Sika, cintas 3M y pegamentos de contacto)
5. **Campaña Escolar y Oficina** (Útiles escolares por mayor Artesco)
6. **Seguridad Industrial y EPP** (Protección visual 3M, cascos normados y guantes de nitrilo)

La aplicación implementa una capa de acceso a datos aislada que simula una API REST con latencia de red (500 a 800 ms), gestión de estado de cotización en memoria y almacenamiento local, visualización técnica con fichas de producto, cálculo de subtotales en Soles (`es-PE`) y generación de pedidos estructurados a través de **WhatsApp API**.

---

## 2. Stack Tecnológico Obligatorio

- **Frontend Core**: React 18+ / 19, TypeScript, Vite 5.
- **Enrutamiento**: React Router DOM v7 (modo SPA).
- **Sistema de Estilos**: **Tokens CSS puros** (`src/styles/tokens.css`) sin dependencias pesadas, cumpliendo contraste WCAG AA 4.5:1.
- **Tipografías**: Google Fonts (*Poppins* para títulos e *Inter* para texto general).
- **Iconografía**: `lucide-react`.
- **Estado Global**: React Context API (`CartContext`, `WishlistContext`, `ThemeContext`, `CompareContext`) sin librerías externas de estado.
- **Efectos y Microinteracciones**: `canvas-confetti` y transiciones CSS optimizadas.

---

## 3. Cobertura de Requisitos Funcionales (RF-01 a RF-17)

| ID | Requisito | Estado | Detalle de Implementación |
|---|---|:---:|---|
| **RF-01** | **Cabecera fija** | ✅ | Sticky navbar con desenfoque de fondo, logotipo `/brand/logo.svg` enlazado a inicio, enlaces de navegación, buscador global, contador de carrito de cotización, botón de cotización y menú hamburguesa en móvil. |
| **RF-02** | **Banner principal** | ✅ | Carrusel Hero de 4 diapositivas temáticas con autoavance de 5s, controles manuales anterior/siguiente, puntos indicadores y pausa interactiva al pasar el cursor (`onMouseEnter` / `onMouseLeave`). |
| **RF-03** | **Grilla de categorías** | ✅ | 6 categorías con imagen de alta definición, conteo dinámico de productos, icono representativo y navegación al catálogo pre-filtrado. |
| **RF-04** | **Franja de marcas** | ✅ | 8 marcas líderes (*Truper, Stanley, Philips, Indeco, Bticino, 3M, Sika, Artesco*) en escala de grises con transición a color y filtro directo al catálogo. |
| **RF-05** | **Listado de productos** | ✅ | Grilla responsive generada por iteración sobre `products.json`. Tarjetas con imagen, fallback SVG ante error, SKU, marca, precio en Soles (`Intl.NumberFormat`), stock y botones de acción. |
| **RF-06** | **Búsqueda** | ✅ | Búsqueda por nombre comercial, SKU y marca insensible a mayúsculas y tildes (normalización NFD) con hook `useDebounce` de 300 ms. |
| **RF-07** | **Filtros combinados** | ✅ | Selección múltiple de categorías, marcas, slider y campos de rango de precio (S/ 0 a S/ 500+), selector de disponibilidad de stock y botón para limpiar filtros. |
| **RF-08** | **Ordenamiento** | ✅ | Select para ordenar por: Menor precio, Mayor precio, Nombre (A-Z), Nombre (Z-A) y Destacados primero. |
| **RF-09** | **Paginación** | ✅ | Paginación numerada con 12 productos por página, botones anterior/siguiente e indicador de total de resultados mostrados. |
| **RF-10** | **Ficha de producto** | ✅ | Modal/Ficha técnica completa con galería de miniaturas, descripción, tabla clave-valor de especificaciones técnicas, precio unitario, precio por mayor, selector de cantidad (+/-) y botón de cotización directa por WhatsApp. |
| **RF-11** | **Relacionados** | ✅ | 4 productos sugeridos de la misma categoría dentro de la ficha de detalle. |
| **RF-12** | **Carrito de cotización** | ✅ | Drawer lateral deslizable para agregar, eliminar y cambiar cantidades de productos, cálculo de subtotal en Soles y botón para enviar la orden completa formateada a WhatsApp. |
| **RF-13** | **Preguntas frecuentes** | ✅ | Acordeón interactivo con 5 preguntas frecuentes mayoristas con apertura y cierre suave. |
| **RF-14** | **Formulario de contacto** | ✅ | Validación en tiempo real en cliente de nombre, correo electrónico, teléfono peruano y mensaje con estado de carga y confirmación animada. |
| **RF-15** | **Pie de página** | ✅ | Logo, información de contacto, horarios de atención, enlaces de navegación, redes sociales, métodos de pago aceptados y dirección física en Lima. |
| **RF-16** | **Botón flotante WhatsApp** | ✅ | Botón circular fijo con efecto pulsante en la esquina inferior derecha en todas las páginas. |
| **RF-17** | **Estados de interfaz** | ✅ | Skeletons de carga animados durante la latencia artificial (500 a 800 ms), estado vacío con botón de reinicio de filtros y página 404 personalizada. |

---

## 4. Funcionalidades de Iniciativa y Puntos Extra

1. **Modo Oscuro / Claro**: Selector de tema en cabecera con persistencia en `localStorage` y soporte para variables CSS dinámicas.
2. **Comparador Técnico de Productos**: Permite comparar simultáneamente hasta 4 productos lado a lado evaluando sus especificaciones técnicas y precios.
3. **Lista de Favoritos (Wishlist)**: Guardado en almacenamiento local y acceso directo desde la barra superior.

---

## 5. Estructura del Proyecto

```
catalogo-web-janethS/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── public/
│   ├── brand/
│   │   ├── logo.svg
│   │   └── logo.png
│   ├── favicon.svg
│   └── favicon.ico
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── vite-env.d.ts
    ├── types/
    │   ├── product.ts
    │   ├── category.ts
    │   └── cart.ts
    ├── styles/
    │   ├── tokens.css
    │   └── global.css
    ├── data/
    │   ├── categories.json
    │   └── products.json
    ├── services/
    │   └── productService.ts
    ├── context/
    │   ├── CartContext.tsx
    │   ├── WishlistContext.tsx
    │   ├── ThemeContext.tsx
    │   └── CompareContext.tsx
    ├── hooks/
    │   └── useDebounce.ts
    ├── utils/
    │   ├── formatters.ts
    │   └── whatsapp.ts
    ├── components/
    │   ├── layout/
    │   │   ├── Header.tsx
    │   │   ├── MobileMenu.tsx
    │   │   ├── Footer.tsx
    │   │   └── FloatingWhatsApp.tsx
    │   ├── home/
    │   │   ├── HeroCarousel.tsx
    │   │   ├── CategoryGrid.tsx
    │   │   ├── BrandStrip.tsx
    │   │   ├── FeaturedSection.tsx
    │   │   ├── FaqAccordion.tsx
    │   │   └── ContactForm.tsx
    │   ├── catalog/
    │   │   ├── ProductCard.tsx
    │   │   ├── ProductGrid.tsx
    │   │   ├── FilterSidebar.tsx
    │   │   ├── SortDropdown.tsx
    │   │   ├── Pagination.tsx
    │   │   ├── SearchBar.tsx
    │   │   └── ActiveFilterBadges.tsx
    │   ├── detail/
    │   │   ├── ProductDetailModal.tsx
    │   │   ├── ImageGallery.tsx
    │   │   ├── SpecsTable.tsx
    │   │   └── RelatedProducts.tsx
    │   ├── cart/
    │   │   ├── CartDrawer.tsx
    │   │   └── CartItemRow.tsx
    │   ├── initiative/
    │   │   ├── CompareModal.tsx
    │   │   └── WishlistDrawer.tsx
    │   └── common/
    │       ├── SkeletonCard.tsx
    │       ├── EmptyState.tsx
    │       ├── ErrorState.tsx
    │       └── Badge.tsx
    └── pages/
        ├── HomePage.tsx
        ├── CatalogPage.tsx
        └── NotFoundPage.tsx
```

---

## 6. Pasos de Instalación y Ejecución Local

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/catalogo-web-janethS.git
   cd catalogo-web-janethS
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. **Compilar para producción**:
   ```bash
   npm run build
   ```

---

## 7. Decisiones de Diseño y Arquitectura

1. **Tokens CSS Centralizados**: Se definieron variables semánticas en `src/styles/tokens.css` para colores (`--color-primary`, `--color-secondary`, etc.), espaciados en múltiplos de 4px, radios de 8px / 999px y escala tipográfica exacta de 12px a 40px.
2. **Modularidad Estricta**: Cada componente tiene un propósito único con longitud inferior a 200 líneas de código, facilitando el mantenimiento y legibilidad.
3. **Manejo de Casos Borde**:
   - `prod-03`: Título extenso manejado con `WebkitLineClamp` y tooltip accesible sin quebrar la grilla.
   - `prod-14` y `prod-28`: Productos sin stock con desactivación de botón y badges distintivos.
   - `prod-35`: Reemplazo automático por contenedor SVG cuando la imagen falla o no existe.
   - `prod-08`: Cálculo y renderizado automático del porcentaje de descuento.

---

## 8. Reporte de Accesibilidad y Calidad

- **HTML Semántico**: Estructuras `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` y `<table>`.
- **Accesibilidad**: Atributos `aria-label`, `alt` descriptivos en todas las imágenes y navegación con teclado accesible.
- **Rendimiento**: Carga diferida (`loading="lazy"`), debounce en búsquedas y optimización de renderizados.
