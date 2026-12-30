import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPACE_PHOTOS, type SpaceCorner } from "../data/spacePhotos";
import { SafeImage } from "../components/ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

type CornerFilter = "Semua" | SpaceCorner;

const FILTER_TABS: readonly CornerFilter[] = [
  "Semua",
  "Teras depan",
  "Depan bar",
  "Ruang duduk",
] as const;

export function SpaceGallery() {
  const [activeFilter, setActiveFilter] = useState<CornerFilter>("Semua");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === "Semua") return [...SPACE_PHOTOS];
    return SPACE_PHOTOS.filter((photo) => photo.corner === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeFilter]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const container = gridRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll<HTMLElement>("[data-gallery-card]");
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activeFilter]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filteredPhotos.length]);

  const activePhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  return (
    <main className="min-h-[100svh] bg-[var(--color-light-page)] text-[var(--color-light-text)]">
      <section className="mx-auto max-w-[1440px] px-4 pt-16 pb-16 sm:px-6 md:pt-24 md:pb-24 lg:px-8">
        <header className="flex flex-col gap-5 border-b border-[rgba(31,27,22,0.08)] pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-medium tracking-[0.01em] text-[var(--color-light-text-muted)]">
              Galeri suasana
            </p>
            <h1 className="font-display mt-2 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
              Sudut dan cahaya di KOPILUR
            </h1>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[var(--color-light-text-secondary)]">
              Intip suasana pagi di teras, hangatnya bar seduh, sampai meja tenang untuk
              nugas sebelum mampir langsung ke lokasi.
            </p>
          </div>
          <Link
            to="/menu"
            className="kopilur-btn group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-terracotta)] px-5 text-[14px] font-medium text-[#fdfbf7]"
          >
            <span>Lihat menu</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-[180ms] ease-[var(--ease-kopilur)] group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </header>

        <div
          role="group"
          aria-label="Filter sudut kedai"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`inline-flex h-10 cursor-pointer items-center rounded-[var(--radius-control)] border px-4 text-[13px] font-medium transition-colors duration-[160ms] ease-[var(--ease-kopilur)] ${
                  isActive
                    ? "border-[var(--color-terracotta)] bg-[var(--color-terracotta)] text-[#fdfbf7]"
                    : "border-[rgba(31,27,22,0.12)] bg-[var(--color-light-card)] text-[var(--color-light-text-secondary)] hover:bg-[var(--color-light-raised)] hover:text-[var(--color-light-text)]"
                }`}
              >
                {tab}
              </button>
            );
          })}
          <span className="ml-auto tabular-nums text-[13px] text-[var(--color-light-text-muted)]">
            {filteredPhotos.length} foto
          </span>
        </div>

        <div
          ref={gridRef}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              data-gallery-card
              data-cursor="Buka"
              onClick={() => setSelectedIndex(idx)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] text-left transition-[transform,border-color,box-shadow] duration-[220ms] ease-[var(--ease-kopilur)] hover:-translate-y-0.5 hover:border-[rgba(185,56,44,0.3)] hover:shadow-[0_14px_30px_rgba(31,27,22,0.08)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-light-raised)]">
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.corner}
                  accentColor="#dfd5c7"
                  width={photo.width}
                  height={photo.height}
                  className="h-full w-full object-cover transition-transform duration-[450ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-[6px] bg-[#12110f]/75 px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] text-[#efe9de]">
                  {photo.corner}
                </span>
              </div>
              <p className="p-4 text-[13px] leading-relaxed text-[var(--color-light-text-secondary)]">
                {photo.alt}
              </p>
            </button>
          ))}
        </div>
      </section>

      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto suasana"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#12110f]/90 p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[20px] border border-[rgba(239,233,222,0.14)] bg-[var(--color-dark-card)] text-[var(--color-dark-text)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[rgba(239,233,222,0.08)] px-5 py-3.5">
              <div>
                <p className="text-[13px] font-medium text-[var(--color-dark-text)]">
                  {activePhoto.corner}
                </p>
                <p className="tabular-nums text-[12px] text-[var(--color-dark-text-muted)]">
                  {selectedIndex + 1} / {filteredPhotos.length}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup pratinjau"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[rgba(239,233,222,0.14)] text-[var(--color-dark-text)] hover:bg-[var(--color-dark-raised)]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[var(--color-dark-deepest)]">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.corner}
                accentColor="#3d2c20"
                width={activePhoto.width}
                height={activePhoto.height}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + filteredPhotos.length) %
                      filteredPhotos.length
                  )
                }
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[rgba(239,233,222,0.2)] bg-[#12110f]/75 text-[#efe9de] hover:bg-[#12110f]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % filteredPhotos.length)
                }
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[rgba(239,233,222,0.2)] bg-[#12110f]/75 text-[#efe9de] hover:bg-[#12110f]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <p className="px-5 py-4 text-[14px] leading-relaxed text-[var(--color-dark-text-secondary)]">
              {activePhoto.alt}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
