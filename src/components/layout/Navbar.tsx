import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "../../context/CartContext";

export type NavSurfaceTheme = "dark" | "stone" | "light";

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

  const surfaceTheme = resolveNavbarTheme(pathname, homeTheme);
  const isDark = surfaceTheme === "dark";
  const isStone = surfaceTheme === "stone";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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

  // Transparan penuh ala KVART hanya di area gelap Beranda; area Warm Stone/terang pakai warna solid tanpa blur/garis agar tak menabrak judul.
  const headerClass =
    pathname === "/" && isDark
      ? "border-transparent bg-transparent text-[var(--color-dark-text)]"
      : pathname === "/" && isStone
        ? "border-transparent bg-[var(--color-stone-page)] text-[var(--color-light-text)]"
        : "border-transparent bg-[var(--color-light-page)] text-[var(--color-light-text)]";

  const mutedTextClass = isDark
    ? "text-[var(--color-dark-text-secondary)]"
    : isStone
      ? "text-[var(--color-stone-text-secondary)]"
      : "text-[var(--color-light-text-secondary)]";

  const hoverSurfaceClass = isDark
    ? "hover:bg-[var(--color-dark-raised)]"
    : isStone
      ? "hover:bg-[rgba(31,27,22,0.08)]"
      : "hover:bg-[var(--color-light-raised)]";

  const borderHairlineClass = isDark
    ? "border-[rgba(239,233,222,0.08)]"
    : isStone
      ? "border-[rgba(31,27,22,0.12)]"
      : "border-[rgba(31,27,22,0.08)]";

  return (
    <header
      data-theme={isDark ? "dark" : undefined}
      className={`${
        pathname === "/" ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 transition-colors duration-[200ms] ease-[var(--ease-kopilur)] ${headerClass}`}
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
                        ? "text-[var(--color-dark-text)] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[1.5px] after:bg-[var(--color-terracotta-ink-dark)]"
                        : isStone
                          ? "text-[var(--color-light-text)] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[1.5px] after:bg-[var(--color-stone-accent)]"
                          : "text-[var(--color-light-text)] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[1.5px] after:bg-[var(--color-terracotta)]"
                      : `kopilur-link ${mutedTextClass} ${
                          isDark
                            ? "hover:text-[var(--color-dark-text)]"
                            : "hover:text-[var(--color-light-text)]"
                        }`
                  }`
                }
              >
                <span className="kopilur-roll">
                  <span className="kopilur-roll-label">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="kopilur-roll-label kopilur-roll-clone"
                  >
                    {item.label}
                  </span>
                </span>
              </NavLink>
            ))}
          </nav>

          <Link
            to="/keranjang"
            aria-label={`Keranjang (${count} item)`}
            className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2.5 text-[14px] font-medium transition-colors duration-[160ms] ease-[var(--ease-kopilur)] ${
              pathname === "/keranjang"
                ? isDark
                  ? "bg-[rgba(239,233,222,0.12)]"
                  : "bg-[rgba(31,27,22,0.08)]"
                : isDark
                  ? "hover:bg-[rgba(239,233,222,0.08)]"
                  : "hover:bg-[rgba(31,27,22,0.06)]"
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
            isDark
              ? "bg-[var(--color-dark-deepest)]"
              : isStone
                ? "bg-[var(--color-stone-page)]"
                : "bg-[var(--color-light-page)]"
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
                        : isStone
                          ? "bg-[rgba(31,27,22,0.08)] text-[var(--color-light-text)]"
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
