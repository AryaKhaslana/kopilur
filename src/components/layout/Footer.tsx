import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { STORE_CONFIG } from "../../data/storeConfig";
import { getStoreLiveStatus } from "../../lib/storeStatus";
import { useLenisControl } from "../../context/LenisContext";

export function Footer() {
  const { scrollTo } = useLenisControl();
  const [liveStatus, setLiveStatus] = useState(() => getStoreLiveStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStatus(getStoreLiveStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}`;

  return (
    <footer
      data-theme="dark"
      className="relative z-10 overflow-hidden bg-[var(--color-dark-deepest)] pt-12 text-[var(--color-dark-text)] md:pt-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[rgba(239,233,222,0.08)] pb-8 md:flex-row md:items-end md:justify-between md:pb-12">
          <div className="max-w-[44ch]">
            <p className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]">
              Mau ambil kopi tanpa antre?
            </p>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[15px]">
              Pilih menu dulu, atur ukuran dan tingkat manis, lalu kirim ringkasannya lewat WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="kopilur-btn inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7]"
            >
              Lihat menu
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kopilur-btn kopilur-btn--dark inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-[rgba(239,233,222,0.16)] bg-transparent px-5 text-[14px] font-medium text-[var(--color-dark-text)]"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-8 py-10 md:grid-cols-12 md:gap-8 md:py-14">
          <div className="space-y-3 md:col-span-5">
            <p className="font-display text-[22px] leading-tight font-medium tracking-[-0.02em] text-[var(--color-dark-text)]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="max-w-[38ch] text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              Kedai kopi lokal untuk ngobrol santai, nugas sore, dan pesan pick-up tanpa antre
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[13px] tracking-[0.01em] text-[var(--color-dark-text-secondary)]">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  liveStatus.isOpen
                    ? "bg-[var(--color-status-warm)]"
                    : "bg-[rgba(239,233,222,0.32)]"
                }`}
                aria-hidden="true"
              />
              <span className="font-medium text-[var(--color-dark-text)]">
                {liveStatus.label}
              </span>
              <span className="text-[var(--color-dark-text-muted)]">·</span>
              <span className="tabular-nums">{liveStatus.detail}</span>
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
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kopilur-link transition-colors duration-[160ms] hover:text-[var(--color-dark-text)]"
                >
                  WhatsApp +{STORE_CONFIG.whatsappNumber}
                </a>{" "}
                <span className="text-[12px] text-[var(--color-dark-text-muted)]">
                  (simulasi)
                </span>
              </p>
              <p>
                <a
                  href={STORE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kopilur-link transition-colors duration-[160ms] hover:text-[var(--color-dark-text)]"
                >
                  Buka di Google Maps
                </a>
              </p>
              <p>halo@kopilur.id</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[rgba(239,233,222,0.08)] py-6 text-[13px] text-[var(--color-dark-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">&copy; 2026 KOPILUR · Kopi Sedulur · Sidoarjo, Jawa Timur</p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group inline-flex w-fit cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[var(--color-dark-text-secondary)] transition-colors duration-[160ms] hover:text-[var(--color-dark-text)]"
          >
            <span className="kopilur-link">Ke atas</span>
            <ArrowUp
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-[180ms] ease-[var(--ease-kopilur)] group-hover:-translate-y-0.5"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Bookend wordmark raksasa di tepi bawah halaman, serasi dengan Hero */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] overflow-hidden px-4 pt-2 sm:px-6 lg:px-8"
      >
        <p className="font-display select-none text-center text-[clamp(4.25rem,18.5vw,16.5rem)] leading-[0.76] font-medium tracking-[-0.04em] text-[rgba(239,233,222,0.08)]">
          KOPILUR
        </p>
      </div>
    </footer>
  );
}
