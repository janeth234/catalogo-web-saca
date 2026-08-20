import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CompareProvider } from './context/CompareContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/initiative/WishlistDrawer';
import { CompareModal } from './components/initiative/CompareModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <CompareProvider>
            <BrowserRouter>
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                {/* Cabecera Fija */}
                <Header />

                {/* Rutas Principales */}
                <div style={{ flex: 1 }}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalogo" element={<CatalogPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </div>

                {/* Pie de Página */}
                <Footer />

                {/* Modales y Drawers Globales */}
                <FloatingWhatsApp />
                <CartDrawer />
                <WishlistDrawer />
                <CompareModal />
              </div>
            </BrowserRouter>
          </CompareProvider>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
