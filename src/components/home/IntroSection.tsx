import type { RefObject } from "react";

export interface IntroSectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

export function IntroSection({ sectionRef }: IntroSectionProps) {
  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative flex min-h-[115svh] items-center overflow-x-clip bg-[var(--color-dark-page)] text-[var(--color-dark-text)]"
    >
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-[440px]">
          <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-terracotta-ink-dark)]">
            Tentang KOPILUR
          </p>
          <h2 className="font-display mt-3 text-[clamp(2.25rem,4vw,3rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]">
            Seduhan jujur untuk hari yang panjang
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]">
            KOPILUR adalah tempat singgah bagi pelajar, mahasiswa, dan pekerja lokal
            yang mencari kopi nyaman di sudut jalan. Setiap cangkir diracik dengan harga
            bersahabat untuk menemani obrolan sore maupun jam nugas panjang. Pesan lebih
            dulu lewat WhatsApp supaya tinggal ambil saat mampir.
          </p>
        </div>
      </div>
    </section>
  );
}
