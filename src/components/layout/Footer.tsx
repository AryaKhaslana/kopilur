import { Link } from "react-router-dom";
import { STORE_CONFIG } from "../../data/storeConfig";

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="border-t border-[rgba(239,233,222,0.08)] bg-[#12110F] text-[#EFE9DE]"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-[20px] font-medium leading-none tracking-[-0.01em] text-[#EFE9DE]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="mt-3 max-w-[28ch] text-[14px] leading-[1.6] text-[#AAA398]">
              Kedai kopi lokal untuk jeda sore, obrolan depan bar, dan pesanan pick-up lewat WhatsApp
            </p>
            <div className="mt-4 flex items-center gap-2 text-[13px] tabular-nums text-[#AAA398]">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D48A45]"
                aria-hidden="true"
              />
              <span>Buka 08.00-22.00</span>
            </div>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#EFE9DE]">Navigasi</p>
            <ul className="mt-3 space-y-2 text-[14px] text-[#AAA398]">
              <li>
                <Link
                  to="/"
                  className="transition-colors duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#EFE9DE]"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="transition-colors duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#EFE9DE]"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/tentang"
                  className="transition-colors duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#EFE9DE]"
                >
                  Tentang
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#EFE9DE]">Lokasi &amp; kontak simulasi</p>
            <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-[#AAA398]">
              <li>{STORE_CONFIG.address}</li>
              <li className="tabular-nums">+62 812-0000-0000 (simulasi)</li>
              <li>halo@kopilur.example</li>
            </ul>
          </div>

          <div>
            <p className="text-[13px] font-medium text-[#EFE9DE]">Keterangan proyek</p>
            <p className="mt-3 text-[14px] leading-[1.55] text-[#AAA398]">
              Studi kasus brand simulasi untuk lomba Web Development ITC 9.0 kategori Frontend
            </p>
            <a
              href="https://github.com/AryaKhaslana/kopilur"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[14px] font-medium text-[#E06D60] underline underline-offset-4 transition-colors duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#EFE9DE]"
            >
              Lihat kode di GitHub
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-[rgba(239,233,222,0.08)] pt-6 text-[13px] text-[#8A847A]">
          <p>2026 KOPILUR. Seluruh harga, kontak, dan alamat bersifat simulasi</p>
        </div>
      </div>
    </footer>
  );
}
