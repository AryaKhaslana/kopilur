import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useScrollControl } from "../../context/ScrollContext";

interface NavbarProps {
  /** Override mode tema untuk halaman Home saat scroll melewati Act 3 ke Act 4. */
  surface?: "dark" | "light";
}

const NAV_LINKS = [
  { to: "/tentang", label: "Tentang" },
  { to: "/menu", label: "Menu" },
];

export function Navbar({ surface }: NavbarProps) {
  const { count, openCart } = useCart();
  const { stopScroll, startScroll } = useScrollControl();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBump, setIsBump] = useState(false);

  const isDark = surface === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    stopScroll();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      startScroll();
    };
  }, [menuOpen, stopScroll, startScroll]);

  useEffect(() => {
    if (count === 0) return;
    setIsBump(true);
    const timer = window.setTimeout(() => setIsBump(false), 240);
    return () => window.clearTimeout(timer);
  }, [count]);

  const headerBg = isDark
    ? scrolled
      ? "bg-[#12110F]/92 border-[rgba(239,233,222,0.08)]"
      : "bg-[#12110F]/72 border-transparent"
    : scrolled
      ? "bg-[#F7F4EE]/94 border-[rgba(31,27,22,0.08)]"
      : "bg-[#F7F4EE]/90 border-[rgba(31,27,22,0.08)]";

  const textPrimary = isDark ? "text-[#EFE9DE]" : "text-[#1F1B16]";
  const textSecondary = isDark ? "text-[#AAA398]" : "text-[#5E554A]";
  const hairline = isDark
    ? "border-[rgba(239,233,222,0.16)]"
    : "border-[rgba(31,27,22,0.16)]";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-sm transition-[background-color,border-color] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] ${headerBg}`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6 md:h-16 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`font-display text-[18px] font-medium leading-none tracking-[-0.01em] whitespace-nowrap ${textPrimary}`}
          >
            KOPILUR
          </Link>

          <div
            className={`hidden items-center gap-2 text-[13px] leading-[1.4] tracking-[0.01em] tabular-nums md:flex ${textSecondary}`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D48A45]"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">Buka 08.00-22.00</span>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[14px] font-medium leading-[1.2] whitespace-nowrap transition-colors duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? isDark
                      ? "text-[#EFE9DE]"
                      : "text-[#1F1B16]"
                    : isDark
                      ? "text-[#AAA398] hover:text-[#EFE9DE]"
                      : "text-[#5E554A] hover:text-[#1F1B16]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={openCart}
            className={`inline-flex h-9 items-center gap-2 rounded-[8px] border px-3 text-[14px] font-medium leading-none whitespace-nowrap transition-[background-color,border-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${hairline} ${textPrimary} ${
              isDark ? "hover:bg-[#262421]" : "hover:bg-[#EFE9DF]"
            }`}
            aria-label={`Buka keranjang, ${count} item`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>Keranjang</span>
            <span
              className={`tabular-nums transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isBump ? "scale-[1.2]" : "scale-100"
              } ${count > 0 ? (isDark ? "text-[#E06D60]" : "text-[#B9382C]") : textSecondary}`}
            >
              {count}
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCart}
            className={`inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-[8px] border px-3 text-[14px] font-medium whitespace-nowrap transition-[background-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${hairline} ${textPrimary}`}
            aria-label={`Buka keranjang, ${count} item`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="tabular-nums text-[13px]">{count}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[8px] border transition-[background-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${hairline} ${textPrimary}`}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          data-lenis-prevent
          className={`border-t px-4 py-4 md:hidden ${
            isDark
              ? "border-[rgba(239,233,222,0.08)] bg-[#12110F]"
              : "border-[rgba(31,27,22,0.08)] bg-[#F7F4EE]"
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex h-11 items-center rounded-[8px] px-3 text-[15px] font-medium ${
                  isActive
                    ? isDark
                      ? "bg-[#262421] text-[#EFE9DE]"
                      : "bg-[#EFE9DF] text-[#1F1B16]"
                    : textSecondary
                }`
              }
            >
              Beranda
            </NavLink>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex h-11 items-center rounded-[8px] px-3 text-[15px] font-medium ${
                    isActive
                      ? isDark
                        ? "bg-[#262421] text-[#EFE9DE]"
                        : "bg-[#EFE9DF] text-[#1F1B16]"
                      : textSecondary
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div
            className={`mt-4 flex items-center gap-2 border-t pt-4 text-[13px] tabular-nums ${
              isDark
                ? "border-[rgba(239,233,222,0.08)] text-[#AAA398]"
                : "border-[rgba(31,27,22,0.08)] text-[#5E554A]"
            }`}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D48A45]"
              aria-hidden="true"
            />
            <span>Buka 08.00-22.00</span>
          </div>
        </div>
      )}
    </header>
  );
}
