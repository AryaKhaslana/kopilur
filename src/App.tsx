import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ScrollProvider } from "./context/ScrollContext";
import { useLenisGsap } from "./hooks/useLenisGsap";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CartDrawer } from "./components/layout/CartDrawer";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductDetail } from "./pages/ProductDetail";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import Menu from "./pages/Menu";
import MenuDetail from "./pages/MenuDetail";

function AppShell() {
  const { pathname } = useLocation();
  const [navSurface, setNavSurface] = useState<"dark" | "light">("light");
  useLenisGsap(pathname);

  useEffect(() => {
    // Enable adaptive Dark -> Light navbar once Fatih's dark Hero/Signature lands.
    const hasDarkHero = document.querySelector("[data-navbar-dark]");
    if (pathname !== "/" || !hasDarkHero) {
      setNavSurface("light");
      return;
    }

    const lightZone = document.querySelector("[data-navbar-light]");
    if (!lightZone) {
      setNavSurface("dark");
      return;
    }

    const update = () => {
      const rect = lightZone.getBoundingClientRect();
      setNavSurface(rect.top <= 64 ? "light" : "dark");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EE]">
      <Navbar surface={navSurface} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:slug" element={<MenuDetail />} />
          <Route path="/tentang" element={<About />} />
          {/* Legacy aliases retained until v0.1 Home cards are replaced by Fatih */}
          <Route path="/katalog" element={<Catalog />} />
          <Route path="/produk/:slug" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export function App() {
  return (
    <ScrollProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </ScrollProvider>
  );
}
