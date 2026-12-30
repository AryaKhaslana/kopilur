import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { JOURNAL_ENTRIES, type JournalCategory } from "../data/journal";
import { SafeImage } from "../components/ui/SafeImage";

type FilterKey = "Semua" | JournalCategory;

const FILTERS: readonly FilterKey[] = [
  "Semua",
  "Racikan",
  "Ruang",
  "Kebiasaan",
] as const;

export function Journal() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("Semua");
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = "Kabar - KOPILUR";
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === "Semua") return [...JOURNAL_ENTRIES];
    return JOURNAL_ENTRIES.filter((entry) => entry.category === activeFilter);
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
      const cards = container.querySelectorAll<HTMLElement>("[data-journal-card]");
      if (cards.length === 0) return;
      gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activeFilter]);

  const isAsymmetricGrid = activeFilter === "Semua" && filtered.length >= 4;

  return (
    <main className="min-h-[100svh] bg-[var(--color-light-page)] pt-14 pb-20 text-[var(--color-light-text)] sm:pt-20 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-[rgba(31,27,22,0.08)] pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[56ch]">
            <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
              Kabar sedulur
            </p>
            <h1 className="font-display mt-2 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
              Catatan kecil dari balik bar dan teras
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-light-text-secondary)] sm:text-[16px]">
              Cerita ringan soal takaran racikan harian, sudut duduk favorit, dan
              kebiasaan sore bersama pengunjung sekitar.
            </p>
          </div>
          <p className="tabular-nums text-[13px] text-[var(--color-light-text-muted)]">
            {filtered.length} tulisan
          </p>
        </header>

        <div
          role="group"
          aria-label="Filter kategori kabar"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((key) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(key)}
                className={`min-h-[42px] cursor-pointer rounded-[var(--radius-control)] border px-4 text-[13px] font-medium transition-colors duration-[160ms] ${
                  isActive
                    ? "border-[var(--color-terracotta)] bg-[var(--color-terracotta)] text-[#fdfbf7]"
                    : "border-[rgba(31,27,22,0.14)] bg-[var(--color-light-card)] text-[var(--color-light-text-secondary)] hover:bg-[var(--color-light-raised)] hover:text-[var(--color-light-text)]"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="mt-8">
          {isAsymmetricGrid ? (
            <div className="grid gap-6 md:grid-cols-12">
              {filtered.map((entry, idx) => {
                const isWide = idx === 0 || idx === 3;
                return (
                  <Link
                    key={entry.slug}
                    to={`/kabar/${entry.slug}`}
                    data-journal-card
                    data-cursor="Baca"
                    className={`group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-3.5 transition-colors duration-[180ms] hover:border-[rgba(31,27,22,0.22)] sm:p-4 ${
                      isWide ? "md:col-span-7" : "md:col-span-5"
                    }`}
                  >
                    <div
                      className={`w-full overflow-hidden rounded-[12px] bg-[var(--color-light-raised)] ${
                        isWide ? "aspect-[16/10]" : "aspect-[4/3] md:aspect-[16/14]"
                      }`}
                    >
                      <SafeImage
                        src={entry.coverImage}
                        alt={entry.coverAlt}
                        fallbackLabel={entry.title}
                        accentColor="#dfd5c7"
                        width={isWide ? 900 : 640}
                        height={isWide ? 560 : 540}
                        priority={idx < 2}
                        className="h-full w-full object-cover object-center transition-transform duration-[380ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-4 px-1 pt-4 pb-1">
                      <div className="space-y-2">
                        <p className="text-[12px] font-medium text-[var(--color-terracotta)]">
                          {entry.category} · {entry.readTime}
                        </p>
                        <h2
                          className={`font-display font-normal tracking-[-0.015em] text-[var(--color-light-text)] transition-colors duration-[160ms] group-hover:text-[var(--color-terracotta)] ${
                            isWide
                              ? "text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.12]"
                              : "text-[22px] leading-[1.2]"
                          }`}
                        >
                          {entry.title}
                        </h2>
                        <p className="max-w-[56ch] text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
                          {entry.excerpt}
                        </p>
                      </div>
                      <p className="text-[12px] text-[var(--color-light-text-muted)]">
                        {entry.dateLabel}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((entry) => (
                <Link
                  key={entry.slug}
                  to={`/kabar/${entry.slug}`}
                  data-journal-card
                  data-cursor="Baca"
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-3 transition-colors duration-[180ms] hover:border-[rgba(31,27,22,0.2)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[var(--color-light-raised)]">
                    <SafeImage
                      src={entry.coverImage}
                      alt={entry.coverAlt}
                      fallbackLabel={entry.title}
                      accentColor="#dfd5c7"
                      width={640}
                      height={480}
                      className="h-full w-full object-cover object-center transition-transform duration-[360ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 px-1 pt-4 pb-2">
                    <div className="space-y-2">
                      <p className="text-[12px] font-medium text-[var(--color-terracotta)]">
                        {entry.category} · {entry.readTime}
                      </p>
                      <h3 className="font-display text-[21px] leading-[1.2] font-normal text-[var(--color-light-text)] transition-colors duration-[160ms] group-hover:text-[var(--color-terracotta)]">
                        {entry.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[var(--color-light-text-secondary)]">
                        {entry.excerpt}
                      </p>
                    </div>
                    <p className="text-[12px] text-[var(--color-light-text-muted)]">
                      {entry.dateLabel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
