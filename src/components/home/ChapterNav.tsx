import { useEffect, useState } from "react";
import { useLenisControl } from "../../context/LenisContext";

export interface ChapterItem {
  id: string;
  label: string;
  theme: "dark" | "light";
}

const CHAPTERS: readonly ChapterItem[] = [
  { id: "beranda-hero", label: "Beranda", theme: "dark" },
  { id: "beranda-intro", label: "Cerita", theme: "dark" },
  { id: "beranda-signature", label: "Signature", theme: "dark" },
  { id: "beranda-alur", label: "Alur", theme: "dark" },
  { id: "ruang-kami", label: "Ruang", theme: "light" },
] as const;

export function ChapterNav() {
  const { scrollTo } = useLenisControl();
  const [activeId, setActiveId] = useState<string>("beranda-hero");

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
    return () => observer.disconnect();
  }, []);

  const currentChapter =
    CHAPTERS.find((ch) => ch.id === activeId) ?? CHAPTERS[0];
  const isLight = currentChapter.theme === "light";

  return (
    <nav
      aria-label="Navigasi babak beranda"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeId;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollTo(`#${chapter.id}`)}
            aria-current={isActive ? "true" : undefined}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5 text-right"
          >
            <span
              className={`text-[12px] font-medium transition-[opacity,color] duration-[180ms] ${
                isActive
                  ? isLight
                    ? "opacity-100 text-[var(--color-light-text)]"
                    : "opacity-100 text-[var(--color-dark-text)]"
                  : isLight
                    ? "opacity-0 text-[var(--color-light-text-secondary)] group-hover:opacity-100"
                    : "opacity-0 text-[var(--color-dark-text-secondary)] group-hover:opacity-100"
              }`}
            >
              {chapter.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-[2px] rounded-full transition-[width,background-color] duration-[200ms] ${
                isActive
                  ? isLight
                    ? "w-6 bg-[var(--color-terracotta)]"
                    : "w-6 bg-[var(--color-terracotta-ink-dark)]"
                  : isLight
                    ? "w-2.5 bg-[rgba(31,27,22,0.28)] group-hover:w-4"
                    : "w-2.5 bg-[rgba(239,233,222,0.28)] group-hover:w-4"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
