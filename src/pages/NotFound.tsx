import { useEffect } from "react";
import { Link } from "react-router-dom";

export function NotFound() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "404 · Halaman tidak ditemukan | KOPILUR";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[var(--color-light-page)] px-4 py-20 text-center text-[var(--color-light-text)]">
      <p className="font-display tabular-nums text-[clamp(4rem,10vw,7rem)] leading-none font-normal tracking-[-0.03em] text-[var(--color-light-text)]">
        404
      </p>
      <h1 className="font-display mt-4 text-2xl font-medium text-[var(--color-light-text)] sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--color-light-text-secondary)]">
        Tautan mungkin sudah berubah atau menu tidak tersedia
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
        >
          Kembali ke beranda
        </Link>
        <Link
          to="/menu"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.12)] bg-[var(--color-light-raised)] px-5 text-[14px] font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[#e7dfd2]"
        >
          Lihat menu
        </Link>
      </div>
    </main>
  );
}
