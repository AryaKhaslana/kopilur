import { Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { useLenisGsap } from "./hooks/useLenisGsap";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CartDrawer } from "./components/layout/CartDrawer";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductDetail } from "./pages/ProductDetail";
import { BrewFinder } from "./pages/BrewFinder";
import { About } from "./pages/About";
import Menu from "./pages/Menu";
import MenuDetail from "./pages/MenuDetail";

function AppShell() {
  const { pathname } = useLocation();
  useLenisGsap(pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
            <Route path="/menu/:slug" element={<MenuDetail />} />
          <Route path="/katalog" element={<Catalog />} />
          <Route path="/produk/:slug" element={<ProductDetail />} />
          <Route path="/racik" element={<BrewFinder />} />
          <Route path="/tentang" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}