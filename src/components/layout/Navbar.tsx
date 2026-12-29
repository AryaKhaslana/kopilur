import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../../context/CartContext";

export type NavSurfaceTheme = "dark" | "light";

export function resolveNavbarTheme(
  pathname: string,
  homeActTheme: NavSurfaceTheme
): NavSurfaceTheme {
  return pathname === "/" ? homeActTheme : "light";
}

const NAV_LINKS = [
  { to: "/menu", label: "Menu" },
  { to: "/suasana", label: "Suasana" },
  { to: "/kabar", label: "Kabar" },
  { to: "/tentang", label: "Tentang" },
] as const;

export function Navbar({ homeTheme = "dark" }: { homeTheme?: NavSurfaceTheme }) {
  const { pathname } = useLocation();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const surfaceTheme = resolveNavbarTheme(pathname, homeTheme);
  const isDark = surfaceTheme === "dark";
  const isHomeTop = pathname === "/" && !isScrolled && !menuOpen;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const headerClass = isHomeTop
    ? "border-transparent bg-transparent text-[var(--color-dark-text)]"
    : isDark
      ? "border-[rgba(239,233,222,0.08)] bg-[#12110f]/[0.92] text-[var(--color-dark-text)] backdrop-blur-sm"
      : "border-[rgba(31,27,22,0.08)] bg-[#f7f4ee]/[0.94] text-[var(--color-light-text)] backdrop-blur-sm";

  const mutedTextClass = isDark
    ? "text-[var(--color-dark-text-secondary)]"
    : "text-[var(--color-light-text-secondary)]";

  const hoverSurfaceClass = isDark
    ? "hover:bg-[var(--color-dark-raised)]"
    : "hover:bg-[var(--color-light-raised)]";

  const borderHairlineClass = isDark
    ? "border-[rgba(239,233,222,0.08)]"
    : "border-[rgba(31,27,22,0.08)]";

  return (
    <header
      data-theme={isDark ? "dark" : undefined}
      className={`${
        pathname === "/" ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 border-b transition-[background-color,border-color,color] duration-[200ms] ease-[var(--ease-kopilur)] ${headerClass}`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 md:h-16 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-display text-[18px] leading-none font-medium tracking-[-0.02em] transition-opacity duration-[160ms] ease-[var(--ease-kopilur)] hover:opacity-80"
        >
          KOPILUR
        </Link>

        <div className="flex items-center gap-2 md:gap-7">
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Navigasi utama"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-[14px] font-medium transition-colors duration-[160ms] ease-[var(--ease-kopilur)] ${
                    isActive
                      ? isDark
                        ? "text-[var(--color-dark-text)] underline decoration-[var(--color-terracotta-ink-dark)] decoration-1 underline-offset-8"
                        : "text-[var(--color-light-text)] underline decoration-[var(--color-terracotta)] decoration-1 underline-offset-8"
                      : `${mutedTextClass} ${
                          isDark
                            ? "hover:text-[var(--color-dark-text)]"
                            : "hover:text-[var(--color-light-text)]"
                        }`
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/keranjang"
            aria-label={`Keranjang (${count} item)`}
            className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2.5 text-[14px] font-medium transition-colors duration-[160ms] ease-[var(--ease-kopilur)] ${
              isHomeTop
                ? "border border-transparent hover:bg-[rgba(239,233,222,0.08)]"
                : pathname === "/keranjang"
                  ? isDark
                    ? "border border-[rgba(239,233,222,0.2)] bg-[var(--color-dark-raised)]"
                    : "border border-[rgba(31,27,22,0.2)] bg-[var(--color-light-raised)]"
                  : `border ${borderHairlineClass} ${hoverSurfaceClass}`
            }`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>Keranjang</span>
            <span className={`tabular-nums text-[12px] ${mutedTextClass}`}>
              {count}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border transition-colors duration-[160ms] ease-[var(--ease-kopilur)] md:hidden ${borderHairlineClass} ${hoverSurfaceClass}`}
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className={`border-t px-4 py-4 md:hidden ${borderHairlineClass} ${
            isDark ? "bg-[var(--color-dark-deepest)]" : "bg-[var(--color-light-page)]"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-[var(--radius-control)] px-3 text-[14px] font-medium transition-colors duration-[160ms] ease-[var(--ease-kopilur)] ${
                    isActive
                      ? isDark
                        ? "bg-[var(--color-dark-raised)] text-[var(--color-dark-text)]"
                        : "bg-[var(--color-light-raised)] text-[var(--color-light-text)]"
                      : `${mutedTextClass} ${hoverSurfaceClass}`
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
