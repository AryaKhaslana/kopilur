import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Setiap cangkir di KOPILUR diracik saat dipesan agar keseimbangan rasa kopi, susu, dan gula aren tetap terjaga sampai tegukan terakhir tanpa perlu terburu-buru.".split(
    " "
  );

const ORDER_STEPS = [
  {
    index: "01",
    title: "Pilih minuman dan camilan",
    desc: "Jelajahi kopi susu, espresso, non-kopi, serta camilan hangat sesuai selera.",
  },
  {
    index: "02",
    title: "Atur ukuran, es, dan gula",
    desc: "Sesuaikan takaran manis, es, dan penyajian langsung dari halaman detail menu.",
  },
  {
    index: "03",
    title: "Kirim ringkasan lewat WhatsApp",
    desc: "Format pesanan tersusun otomatis, tinggal ambil di sudut jalan tanpa antre.",
  },
] as const;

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
    const steps = section.querySelectorAll<HTMLElement>("[data-order-step]");
    const progressLine = section.querySelector<HTMLElement>(
      "[data-order-progress]"
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((word) => {
        word.style.opacity = "1";
      });
      steps.forEach((step) => {
        step.style.opacity = "1";
        step.style.transform = "none";
      });
      if (progressLine) progressLine.style.transform = "scaleX(1)";
      return;
    }

    const ctx = gsap.context(() => {
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 18%",
              end: "52% center",
              scrub: 0.45,
            },
          }
        );
      }

      if (steps.length > 0) {
        gsap.fromTo(
          steps,
          { y: 18, opacity: 0.22 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.28,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "38% center",
              end: "bottom 92%",
              scrub: 0.45,
            },
          }
        );
      }

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "38% center",
              end: "bottom 92%",
              scrub: 0.45,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [targetRef]);

  return (
    <section
      ref={targetRef}
      data-theme="dark"
      aria-label="Cerita racikan dan alur pemesanan KOPILUR"
      className="relative overflow-x-clip bg-[var(--color-dark-deepest)] text-[var(--color-dark-text)] md:min-h-[280vh]"
    >
      <div className="flex min-h-[100svh] items-center md:sticky md:top-0">
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-4 py-24 sm:px-6 md:grid-cols-12 md:items-center lg:px-8">
          <div className="relative z-30 md:col-span-7">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-terracotta-ink-dark)]">
              Karakter seduhan & alur pesan
            </p>
            <h2 className="font-display mt-4 text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.2] font-normal tracking-[-0.02em]">
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  data-craft-word
                  className="inline-block pr-[0.26em] text-[var(--color-dark-text)] transition-none"
                  style={{ opacity: 0.22 }}
                >
                  {word}
                </span>
              ))}
            </h2>

            <div className="mt-10">
              <div className="relative h-px w-full bg-[rgba(239,233,222,0.12)]">
                <span
                  aria-hidden="true"
                  data-order-progress
                  className="absolute inset-y-0 left-0 w-full origin-left bg-[var(--color-terracotta-ink-dark)]"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>

              <p className="mt-5 text-[13px] font-medium text-[var(--color-dark-text-secondary)]">
                Alur pemesanan
              </p>

              <ol className="mt-4 grid gap-6 sm:grid-cols-3">
                {ORDER_STEPS.map((step) => (
                  <li key={step.index} data-order-step style={{ opacity: 0.22 }}>
                    <span className="tabular-nums text-[12px] font-medium text-[var(--color-terracotta-ink-dark)]">
                      {step.index}
                    </span>
                    <p className="mt-1.5 text-[15px] leading-snug font-medium text-[var(--color-dark-text)]">
                      {step.title}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-dark-text-secondary)]">
                      {step.desc}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <Link
                  to="/menu"
                  className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
                >
                  Mulai pilih menu
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden md:col-span-5 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
