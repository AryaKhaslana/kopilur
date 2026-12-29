import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { LenisProvider } from "./context/LenisContext";
import { Navbar, type NavSurfaceTheme } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CartDrawer } from "./components/layout/CartDrawer";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { SpaceGallery } from "./pages/SpaceGallery";
import { NotFound } from "./pages/NotFound";
import Menu from "./pages/Menu";
import MenuDetail from "./pages/MenuDetail";

function AppShell() {
  const { pathname } = useLocation();
  const [homeTheme, setHomeTheme] = useState<NavSurfaceTheme>("dark");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (pathname === "/") {
      document.title = "KOPILUR — Kopi Sedulur";
    } else if (pathname === "/suasana") {
      document.title = "Suasana - KOPILUR";
    } else if (pathname === "/tentang") {
      document.title = "Tentang - KOPILUR";
    }
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar homeTheme={homeTheme} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home onThemeChange={setHomeTheme} />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:slug" element={<MenuDetail />} />
          <Route path="/suasana" element={<SpaceGallery />} />
          <Route path="/tentang" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <CartDrawer />
      <CustomCursor />
    </div>
  );
}

export function App() {
  return (
    <LenisProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </LenisProvider>
  );
}
