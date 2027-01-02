import { Suspense, lazy, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { LenisProvider } from "./context/LenisContext";
import { SharedTransitionProvider } from "./context/SharedTransitionContext";
import { Navbar, type NavSurfaceTheme } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Home } from "./pages/Home";

const About = lazy(() =>
  import("./pages/About").then((mod) => ({ default: mod.About }))
);
const SpaceGallery = lazy(() =>
  import("./pages/SpaceGallery").then((mod) => ({ default: mod.SpaceGallery }))
);
const Journal = lazy(() =>
  import("./pages/Journal").then((mod) => ({ default: mod.Journal }))
);
const JournalDetail = lazy(() =>
  import("./pages/JournalDetail").then((mod) => ({ default: mod.JournalDetail }))
);
const Cart = lazy(() =>
  import("./pages/Cart").then((mod) => ({ default: mod.Cart }))
);
const NotFound = lazy(() =>
  import("./pages/NotFound").then((mod) => ({ default: mod.NotFound }))
);
const Menu = lazy(() => import("./pages/Menu"));
const MenuDetail = lazy(() => import("./pages/MenuDetail"));

function AppShell() {
  const { pathname } = useLocation();
  const [homeTheme, setHomeTheme] = useState<NavSurfaceTheme>("dark");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (pathname === "/") {
      document.title = "KOPILUR | Kopi Sedulur";
    } else if (pathname === "/suasana") {
      document.title = "Suasana - KOPILUR";
    } else if (pathname === "/kabar") {
      document.title = "Kabar - KOPILUR";
    } else if (pathname === "/keranjang") {
      document.title = "Keranjang - KOPILUR";
    } else if (pathname === "/tentang") {
      document.title = "Tentang - KOPILUR";
    }
  }, [pathname]);

  return (
    <div className="flex min-h-[100svh] flex-col">
      <Navbar homeTheme={homeTheme} />
      <div className="flex-1">
        <Suspense fallback={<div className="min-h-[100svh] bg-[var(--color-light-page)]" />}>
          <Routes>
            <Route path="/" element={<Home onThemeChange={setHomeTheme} />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/:slug" element={<MenuDetail />} />
            <Route path="/suasana" element={<SpaceGallery />} />
            <Route path="/kabar" element={<Journal />} />
            <Route path="/kabar/:slug" element={<JournalDetail />} />
            <Route path="/keranjang" element={<Cart />} />
            <Route path="/tentang" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <CustomCursor />
    </div>
  );
}

export function App() {
  return (
    <LenisProvider>
      <CartProvider>
        <SharedTransitionProvider>
          <AppShell />
        </SharedTransitionProvider>
      </CartProvider>
    </LenisProvider>
  );
}
