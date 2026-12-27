import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../../context/CartContext";

const NAV_ITEMS = [
  { to: "/", label: "Beranda" },
  { to: "/katalog", label: "Katalog" },
  { to: "/racik", label: "Cari Kopimu" },
  { to: "/tentang", label: "Tentang" },
];

export function Navbar() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-soft bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-baseline gap-2" onClick={() => setMenuOpen(false)}>
          <span className="font-display text-2xl font-extrabold tracking-tight text-ink">
            KOPILUR
          </span>
          <span className="font-mono-label hidden text-ink-muted sm:inline">
            Kopi Sedulur
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-ink underline underline-offset-8" : "text-ink-muted hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-3.5 py-2 text-xs font-semibold text-cream transition-transform hover:scale-[1.02] active:scale-[0.98]"
            aria-label={`Buka keranjang (${count} item)`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Keranjang</span>
            {count > 0 && (
              <span className="rounded-full bg-cream px-1.5 py-0.5 text-[10px] font-bold text-ink">
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-soft text-ink md:hidden"
            aria-label="Toggle menu navigasi"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-border-soft bg-cream px-4 py-3 md:hidden"
          aria-label="Navigasi mobile"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-ink text-cream" : "text-ink-muted hover:bg-surface-warm"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
