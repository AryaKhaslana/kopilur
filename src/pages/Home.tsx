import { useEffect } from "react";
import { Link } from "react-router-dom";
import type { NavSurfaceTheme } from "../components/layout/Navbar";

export interface HomeProps {
  onThemeChange?: (theme: NavSurfaceTheme) => void;
}

export function Home({ onThemeChange }: HomeProps) {
  useEffect(() => {
    onThemeChange?.("dark");
  }, [onThemeChange]);

  return (
    <main
      data-theme="dark"
      className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-[var(--color-dark-deepest)] px-4 py-20 text-center text-[var(--color-dark-text)]"
    >
      <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-none font-normal tracking-[-0.03em]">
        KOPILUR
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)]">
        Kedai kopi lokal di sudut jalan untuk ngobrol santai dan pesan pick-up via WhatsApp
      </p>
      <Link
        to="/menu"
        className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-6 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
      >
        Lihat menu
      </Link>
    </main>
  );
}
