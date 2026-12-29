import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Setiap cangkir di KOPILUR diracik saat dipesan agar keseimbangan rasa kopi, susu, dan gula aren tetap terjaga sampai tegukan terakhir.".split(
    " "
  );

export interface CraftStorySectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

export function CraftStorySection({ sectionRef }: CraftStorySectionProps) {
  const internalRef = useRef<HTMLElement | null>(null);
  const targetRef = sectionRef ?? internalRef;

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const section = targetRef.current;
    if (!section) return;

    const words = section.querySelectorAll<HTMLElement>("[data-craft-word]");
    const beats = section.querySelectorAll<HTMLElement>("[data-craft-beat]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((word) => {
        word.style.opacity = "1";
      });
      beats.forEach((beat) => {
        beat.style.opacity = "1";
        beat.style.transform = "none";
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector("[data-craft-beat='0']"),
              start: "top 75%",
              end: "bottom 45%",
              scrub: 0.45,
            },
          }
        );
      }

      beats.forEach((beat, idx) => {
        if (idx === 0) return;
        gsap.fromTo(
          beat.querySelectorAll<HTMLElement>("[data-beat-reveal]"),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: beat,
              start: "top 68%",
              end: "top 25%",
              scrub: 0.45,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [targetRef]);

  return (
    <section
      ref={targetRef}
      data-theme="dark"
      aria-label="Cerita racikan dan alur pemesanan KOPILUR"
      className="relative overflow-x-clip bg-[var(--color-dark-deepest)] text-[var(--color-dark-text)]"
    >
      {/* Beat 0: Paragraf highlight kata demi kata (teks KIRI, gelas KANAN) */}
      <div
        data-craft-beat="0"
        className="mx-auto flex min-h-[100svh] max-w-[1440px] items-center px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="grid w-full items-center gap-10 md:grid-cols-12">
          <div className="relative z-30 md:col-span-6">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-terracotta-ink-dark)]">
              Karakter seduhan
            </p>
            <h2 className="font-display mt-5 text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.2] font-normal tracking-[-0.02em]">
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-craft-word
                  className="inline-block pr-[0.26em] text-[var(--color-dark-text)]"
                  style={{ opacity: 0.2 }}
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>
          <div className="hidden md:col-span-6 md:block" aria-hidden="true" />
        </div>
      </div>

      {/* Beat 1: Langkah 01 (teks KIRI, gelas KANAN) */}
      <div
        data-craft-beat="1"
        className="mx-auto flex min-h-[100svh] max-w-[1440px] items-center px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="grid w-full items-center gap-10 md:grid-cols-12">
          <div className="relative z-30 space-y-4 md:col-span-5">
            <p
              data-beat-reveal
              className="tabular-nums text-[13px] font-medium text-[var(--color-terracotta-ink-dark)]"
            >
              01 · Alur pemesanan
            </p>
            <h3
              data-beat-reveal
              className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]"
            >
              Pilih minuman dan camilan
            </h3>
            <p
              data-beat-reveal
              className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
            >
              Mulai dari kopi susu harian, espresso, pilihan non-kopi seperti matcha dan
              taro, sampai camilan hangat buat menemani obrolan sore.
            </p>
          </div>
          <div className="hidden md:col-span-7 md:block" aria-hidden="true" />
        </div>
      </div>

      {/* Beat 2: Langkah 02 (gelas menyeberang KIRI, teks KANAN) */}
      <div
        data-craft-beat="2"
        className="mx-auto flex min-h-[100svh] max-w-[1440px] items-center px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="grid w-full items-center gap-10 md:grid-cols-12">
          <div className="hidden md:col-span-7 md:block" aria-hidden="true" />
          <div className="relative z-30 space-y-4 md:col-span-5">
            <p
              data-beat-reveal
              className="tabular-nums text-[13px] font-medium text-[var(--color-terracotta-ink-dark)]"
            >
              02 · Alur pemesanan
            </p>
            <h3
              data-beat-reveal
              className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]"
            >
              Atur ukuran, es, dan gula
            </h3>
            <p
              data-beat-reveal
              className="max-w-[42ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
            >
              Sesuaikan ukuran Regular atau Large, penyajian Dingin atau Panas, takaran
              es, dan tingkat manis sesuai seleramu langsung dari detail menu.
            </p>
          </div>
        </div>
      </div>

      {/* Beat 3: Langkah 03 (gelas di TENGAH-ATAS, teks & CTA di TENGAH-BAWAH) */}
      <div
        data-craft-beat="3"
        className="mx-auto flex min-h-[108svh] max-w-[1440px] flex-col items-center justify-end px-4 pt-24 pb-20 text-center sm:px-6 md:pb-24 lg:px-8"
      >
        <div className="relative z-30 mx-auto max-w-[560px] space-y-4">
          <p
            data-beat-reveal
            className="tabular-nums text-[13px] font-medium text-[var(--color-terracotta-ink-dark)]"
          >
            03 · Alur pemesanan
          </p>
          <h3
            data-beat-reveal
            className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-dark-text)]"
          >
            Kirim ringkasan lewat WhatsApp
          </h3>
          <p
            data-beat-reveal
            className="mx-auto max-w-[46ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)] sm:text-[16px]"
          >
            Keranjang menyusun format pesanan otomatis lengkap dengan total harga.
            Tinggal kirim, lalu ambil di sudut jalan tanpa antre.
          </p>
          <div data-beat-reveal className="pt-3">
            <Link
              to="/menu"
              className="inline-flex h-12 items-center justify-center rounded-[var(--radius-control-lg)] bg-[var(--color-terracotta)] px-7 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
            >
              Mulai pilih menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
