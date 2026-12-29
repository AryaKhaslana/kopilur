import { Link } from "react-router-dom";
import { STORE_CONFIG } from "../../data/storeConfig";

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="border-t border-[rgba(239,233,222,0.08)] bg-[var(--color-dark-deepest)] pt-16 pb-8 text-[var(--color-dark-text)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 md:gap-8">
          <div className="space-y-3">
            <p className="font-display text-[20px] leading-tight font-medium tracking-[-0.02em] text-[var(--color-dark-text)]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              Kedai kopi lokal untuk ngobrol santai, nugas sore, dan pesan pick-up tanpa antre
            </p>
            <div className="flex items-center gap-2 pt-1 text-[13px] tracking-[0.01em] text-[var(--color-dark-text-secondary)]">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-status-warm)]"
                aria-hidden="true"
              />
              <span className="tabular-nums">Buka 08.00-22.00</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-dark-text)]">
              Navigasi
            </p>
            <ul className="space-y-2 text-[14px] text-[var(--color-dark-text-secondary)]">
              <li>
                <Link
                  to="/"
                  className="transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/tentang"
                  className="transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Tentang
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-dark-text)]">
              Lokasi dan kontak
            </p>
            <div className="space-y-2 text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              <p>{STORE_CONFIG.address}</p>
              <p className="tabular-nums">
                WhatsApp +{STORE_CONFIG.whatsappNumber} ({STORE_CONFIG.whatsappLabel})
              </p>
              <p>hello@kopilur.example</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-dark-text)]">
              Keterangan proyek
            </p>
            <p className="text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              Studi kasus brand simulasi untuk Web Development ITC 9.0
            </p>
            <a
              href="https://github.com/AryaKhaslana/kopilur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[14px] font-medium text-[var(--color-terracotta-ink-dark)] underline underline-offset-4 transition-opacity duration-[160ms] ease-[var(--ease-kopilur)] hover:opacity-80"
            >
              Repositori GitHub
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[rgba(239,233,222,0.08)] pt-6 text-[13px] text-[var(--color-dark-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">&copy; 2026 KOPILUR — Kopi Sedulur</p>
          <p>Data simulasi demo ITC 9.0</p>
        </div>
      </div>
    </footer>
  );
}
