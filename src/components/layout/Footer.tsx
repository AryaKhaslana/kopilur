import { Link } from "react-router-dom";
import { STORE_CONFIG } from "../../data/storeConfig";

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="relative z-10 bg-[var(--color-dark-deepest)] pt-16 pb-8 text-[var(--color-dark-text)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="space-y-3 md:col-span-5">
            <p className="font-display text-[22px] leading-tight font-medium tracking-[-0.02em] text-[var(--color-dark-text)]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="max-w-[38ch] text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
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

          <div className="space-y-3 md:col-span-3">
            <p className="text-[13px] font-medium text-[var(--color-dark-text)]">
              Navigasi
            </p>
            <ul className="space-y-2 text-[14px] text-[var(--color-dark-text-secondary)]">
              <li>
                <Link
                  to="/"
                  className="kopilur-link transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="kopilur-link transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/suasana"
                  className="kopilur-link transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Suasana
                </Link>
              </li>
              <li>
                <Link
                  to="/kabar"
                  className="kopilur-link transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Kabar
                </Link>
              </li>
              <li>
                <Link
                  to="/tentang"
                  className="kopilur-link transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:text-[var(--color-dark-text)]"
                >
                  Tentang
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-[13px] font-medium text-[var(--color-dark-text)]">
              Lokasi dan kontak
            </p>
            <div className="space-y-2 text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              <p>Jl. Sudut Sedulur No. 12, Sidoarjo, Jawa Timur</p>
              <p className="tabular-nums">
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kopilur-link transition-colors duration-[160ms] hover:text-[var(--color-dark-text)]"
                >
                  WhatsApp +{STORE_CONFIG.whatsappNumber}
                </a>
              </p>
              <p>halo@kopilur.id</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[rgba(239,233,222,0.08)] pt-6 text-[13px] text-[var(--color-dark-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">&copy; 2026 KOPILUR · Kopi Sedulur</p>
          <p>Sidoarjo, Jawa Timur</p>
        </div>
      </div>
    </footer>
  );
}
