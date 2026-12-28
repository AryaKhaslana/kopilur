import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFound() {
  useDocumentTitle("Halaman tidak ditemukan");

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F7F4EE] px-4 py-20 text-[#1F1B16]">
      <div className="max-w-[460px] text-center">
        <p className="font-display text-[clamp(4rem,10vw,7rem)] font-normal leading-none tracking-[-0.03em] text-[#1F1B16] tabular-nums">
          404
        </p>
        <h1 className="mt-4 font-display text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F1B16]">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-[15px] leading-[1.6] text-[#5E554A]">
          Tautan mungkin sudah berubah atau menu tidak tersedia
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-[8px] bg-[#B9382C] px-5 text-[14px] font-medium text-[#FDFBF7] transition-[background-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#9E2C22] active:scale-[0.98] active:bg-[#84241B]"
          >
            Kembali ke beranda
          </Link>
          <Link
            to="/menu"
            className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[rgba(31,27,22,0.08)] bg-[#EFE9DF] px-5 text-[14px] font-medium text-[#1F1B16] transition-[background-color,border-color,transform] duration-160 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(31,27,22,0.16)] hover:bg-[#E6DFD3] active:scale-[0.98]"
          >
            Lihat menu
          </Link>
        </div>
      </div>
    </main>
  );
}
