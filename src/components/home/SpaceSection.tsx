import { useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPACE_PHOTOS, type SpaceFrameShape } from "../../data/spacePhotos";
import { STORE_CONFIG } from "../../data/storeConfig";
import { SafeImage } from "../ui/SafeImage";
import { HomeMenuSection } from "./HomeMenuSection";
import { FlavorPickerSection } from "./FlavorPickerSection";
import { JournalPreviewSection } from "./JournalPreviewSection";
import { QuoteBandSection } from "./QuoteBandSection";

gsap.registerPlugin(ScrollTrigger);

export interface SpaceSectionProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

const SHAPE_RADIUS_CLASS: Record<SpaceFrameShape, string> = {
  rect: "rounded-[4px]",
  "rounded-vertical": "rounded-[16px]",
  oval: "rounded-full",
  circle: "rounded-full",
};

const MOBILE_ASPECT_CLASS: Record<SpaceFrameShape, string> = {
  rect: "aspect-[4/3]",
  "rounded-vertical": "aspect-[3/4]",
  oval: "aspect-[3/4]",
  circle: "aspect-square",
};

export function SpaceSection({ sectionRef }: SpaceSectionProps) {
  const internalRef = useRef<HTMLElement | null>(null);
  const targetRef = sectionRef ?? internalRef;
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window === "undefined" ? true : window.innerWidth >= 768
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = targetRef.current;
    if (reduceMotion || !section) return;

    const ctx = gsap.context(() => {
      if (isDesktop) {
        const items = section.querySelectorAll<HTMLElement>("[data-space-photo]");
        items.forEach((el) => {
          const yOffset = Number(el.dataset.parallaxY ?? "-40");
          gsap.to(el, {
            y: yOffset,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
      }
      const ctaItems = section.querySelectorAll<HTMLElement>("[data-space-cta]");
      if (ctaItems.length > 0) {
        gsap.fromTo(
          ctaItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section.querySelector("[data-space-cta-wrap]"),
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [targetRef, isDesktop]);

  return (
    <section
      ref={targetRef}
      id="ruang-kami"
      aria-labelledby="ruang-kami-heading"
      className="relative overflow-x-clip bg-[var(--color-light-page)] text-[var(--color-light-text)]"
    >
      <div className="relative md:min-h-[280vh]">
        <div className="relative z-30 flex items-center justify-center px-4 pt-20 pb-8 md:pointer-events-none md:sticky md:top-0 md:h-[100svh] md:py-0">
          <div className="pointer-events-auto mx-auto max-w-[460px] px-4 py-3 text-center">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-light-text-muted)]">
              Ruang kami
            </p>
            <h2
              id="ruang-kami-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-light-text)]"
            >
              Di sudut jalan, dekat sedulur
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-light-text-secondary)] sm:text-[16px]">
              Teras untuk udara sore, depan bar untuk obrolan singkat, dan ruang duduk
              yang tenang buat nugas sampai malam
            </p>
            <Link
              to="/suasana"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-card)] px-4 text-[13px] font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-light-raised)]"
            >
              Lihat galeri suasana
            </Link>
          </div>
        </div>

        {isDesktop ? (
          <div className="pointer-events-none absolute inset-0">
            {SPACE_PHOTOS.map((photo, idx) => {
              const tiltClass =
                photo.shape === "circle" || photo.shape === "oval"
                  ? ""
                  : idx % 3 === 0
                    ? "-rotate-[1.5deg]"
                    : idx % 3 === 1
                      ? "rotate-[1.25deg]"
                      : "";
              return (
                <div
                  key={photo.id}
                  data-space-photo
                  data-parallax-y={photo.parallaxY}
                  className={`absolute z-10 overflow-hidden bg-[var(--color-light-raised)] ${tiltClass} ${SHAPE_RADIUS_CLASS[photo.shape]} ${photo.slotClass}`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.corner}
                    accentColor="#dfd5c7"
                    width={photo.width}
                    height={photo.height}
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 px-4 pt-4 pb-16 sm:gap-4">
            {SPACE_PHOTOS.map((photo) => (
              <div
                key={photo.id}
                className={`overflow-hidden bg-[var(--color-light-raised)] ${SHAPE_RADIUS_CLASS[photo.shape]} ${MOBILE_ASPECT_CLASS[photo.shape]}`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.corner}
                  accentColor="#dfd5c7"
                  width={photo.width}
                  height={photo.height}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <HomeMenuSection />
      <FlavorPickerSection />
      <JournalPreviewSection />
      <QuoteBandSection />

      <div
        data-space-cta-wrap
        className="relative overflow-hidden bg-[var(--color-light-raised)] text-[var(--color-light-text)]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="relative -mt-[2px] block h-10 w-full fill-[#2b1e16] md:h-16"
        >
          <path d="M0,0 L1440,0 L1440,20 Q720,64 0,20 Z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div
            data-space-cta
            className="flex flex-col gap-3 border-b border-[rgba(31,27,22,0.12)] pb-8 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-light-text-secondary)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-warm)]"
                  aria-hidden="true"
                />
                <span>Buka setiap hari 08.00-22.00</span>
              </p>
              <p className="font-display tabular-nums mt-3 text-[clamp(3.25rem,10vw,7.5rem)] leading-[0.9] font-normal tracking-[-0.03em] text-[var(--color-light-text)]">
                08.00–22.00
              </p>
            </div>
            <p className="max-w-[30ch] text-[14px] leading-relaxed text-[var(--color-light-text-secondary)] md:text-right">
              Jl. Sudut Sedulur No. 12, Sidoarjo, Jawa Timur
            </p>
          </div>

          <div
            data-space-cta
            className="mt-8 grid gap-6 border-b border-[rgba(31,27,22,0.12)] pb-8 sm:grid-cols-3"
          >
            <div>
              <p className="tabular-nums text-[12px] font-medium text-[var(--color-terracotta)]">
                08.00–11.00
              </p>
              <p className="mt-1 text-[14px] font-medium text-[var(--color-light-text)]">
                Seduhan pagi
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-light-text-secondary)]">
                Ambil cepat sebelum berangkat aktivitas.
              </p>
            </div>
            <div>
              <p className="tabular-nums text-[12px] font-medium text-[var(--color-terracotta)]">
                15.00–18.00
              </p>
              <p className="mt-1 text-[14px] font-medium text-[var(--color-light-text)]">
                Teras sore
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-light-text-secondary)]">
                Obrolan ringan dan camilan hangat di luar.
              </p>
            </div>
            <div>
              <p className="tabular-nums text-[12px] font-medium text-[var(--color-terracotta)]">
                18.00–22.00
              </p>
              <p className="mt-1 text-[14px] font-medium text-[var(--color-light-text)]">
                Meja malam
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--color-light-text-secondary)]">
                Sudut tenang buat nugas sampai tutup.
              </p>
            </div>
          </div>

          <div
            data-space-cta
            className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
          >
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-[var(--color-light-text-secondary)] sm:text-[16px]">
              Mampir langsung ke sudut jalan bareng sesama sedulur, atau pilih menu lebih
              dulu supaya pesanan siap diambil tanpa antre.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/menu"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-6 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
              >
                Lihat semua menu
              </Link>
              <Link
                to="/tentang"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-card)] px-6 text-[14px] font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-light-page)]"
              >
                Cerita & lokasi
              </Link>
              <a
                href={STORE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center px-3 text-[14px] font-medium text-[var(--color-light-text-secondary)] underline decoration-[rgba(31,27,22,0.28)] underline-offset-4 transition-colors duration-[160ms] hover:text-[var(--color-light-text)]"
              >
                Buka di Maps
              </a>
            </div>
          </div>
        </div>

        {/* Overlap -mb-[2px] mencegah celah sub-pixel di zoom non-100% (mis. 90%) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="relative z-10 -mb-[2px] block h-10 w-full fill-[var(--color-dark-deepest)] md:h-16"
        >
          <path d="M0,44 Q720,0 1440,44 L1440,66 L0,66 Z" />
        </svg>
      </div>
    </section>
  );
}
