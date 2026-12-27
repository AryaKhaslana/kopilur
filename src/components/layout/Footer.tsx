import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border-soft bg-surface-warm">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-extrabold text-ink">KOPILUR</p>
          <p className="mt-2 text-sm text-ink-muted">
            Tumbas kopi asli, sedulur petani Nusantara. Etalase interaktif &amp; brand profile kopi
            lokal karya tim ITC 9.0.
          </p>
        </div>

        <div>
          <p className="font-mono-label text-ink-muted">Navigasi</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-ink-muted hover:text-ink">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/katalog" className="text-ink-muted hover:text-ink">
                Katalog Kopi
              </Link>
            </li>
            <li>
              <Link to="/racik" className="text-ink-muted hover:text-ink">
                Cari Kopimu &amp; Panduan Seduh
              </Link>
            </li>
            <li>
              <Link to="/tentang" className="text-ink-muted hover:text-ink">
                Tentang Brand
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono-label text-ink-muted">Catatan Demo</p>
          <p className="mt-3 text-sm text-ink-muted">
            Seluruh produk, harga, nomor WhatsApp, dan cerita mitra petani pada situs ini adalah
            data simulasi (mock) untuk kategori Frontend ITC 9.0 (SMA/SMK).
          </p>
        </div>
      </div>

      <div className="border-t border-border-soft px-4 py-4 text-center text-xs text-ink-muted">
        &copy; 2026 KOPILUR — Proyek Lomba Web Development ITC 9.0
      </div>
    </footer>
  );
}
