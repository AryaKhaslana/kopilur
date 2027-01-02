import { useEffect, useState } from "react";
import { useLenisControl } from "../../context/LenisContext";

export interface ChapterItem {
  id: string;
  label: string;
  theme: "dark" | "stone" | "light";
}

const CHAPTERS: readonly ChapterItem[] = [
  { id: "beranda-hero", label: "Beranda", theme: "dark" },
  { id: "beranda-intro", label: "Cerita", theme: "dark" },
  { id: "beranda-signature", label: "Signature", theme: "dark" },
  { id: "beranda-alur", label: "Alur", theme: "stone" },
  { id: "ruang-kami", label: "Ruang", theme: "light" },
] as const;

export function ChapterNav() {
  const { scrollTo } = useLenisControl();
  const [activeId, setActiveId] = useState<string>("beranda-hero");
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));

    const footerEl = document.querySelector("footer");
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          setOverFooter(entries.some((entry) => entry.isIntersecting));
        },
        { rootMargin: "0px 0px -30% 0px", threshold: 0.05 }
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      observer.disconnect();
      footerObserver?.disconnect();
    };
  }, []);

  const currentChapter =
    CHAPTERS.find((ch) => ch.id === activeId) ?? CHAPTERS[0];
  const isStone = currentChapter.theme === "stone";
  const isLight = currentChapter.theme === "light";

  return (
    <nav
      aria-label="Navigasi babak beranda"
      className={`fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 transition-opacity duration-[200ms] xl:flex ${
        overFooter ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeId;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollTo(`#${chapter.id}`)}
            aria-current={isActive ? "true" : undefined}
            className="group flex cursor-pointer items-center gap-2 py-0.5 text-right"
          >
            <span
              className={`rounded-[6px] px-2 py-0.5 text-[12px] font-medium transition-[opacity,color,background-color] duration-[180ms] ${
                isActive
                  ? isStone
                    ? "bg-[#c8bba8]/90 text-[var(--color-light-text)] opacity-100"
                    : isLight
                      ? "bg-[#f7f4ee]/90 text-[var(--color-light-text)] opacity-100"
                      : "bg-[#12110f]/85 text-[var(--color-dark-text)] opacity-100"
                  : isStone
                    ? "bg-[#c8bba8]/90 text-[var(--color-stone-text-secondary)] opacity-0 group-hover:opacity-100"
                    : isLight
                      ? "bg-[#f7f4ee]/90 text-[var(--color-light-text-secondary)] opacity-0 group-hover:opacity-100"
                      : "bg-[#12110f]/85 text-[var(--color-dark-text-secondary)] opacity-0 group-hover:opacity-100"
              }`}
            >
              {chapter.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-[2px] rounded-full transition-[width,background-color] duration-[200ms] ${
                isActive
                  ? isStone
                    ? "w-6 bg-[var(--color-stone-accent)]"
                    : isLight
                      ? "w-6 bg-[var(--color-terracotta)]"
                      : "w-6 bg-[var(--color-terracotta-ink-dark)]"
                  : isStone || isLight
                    ? "w-2.5 bg-[rgba(31,27,22,0.3)] group-hover:w-4"
                    : "w-2.5 bg-[rgba(239,233,222,0.3)] group-hover:w-4"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
