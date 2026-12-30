import { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import gsap from "gsap";
import { MENU_ITEMS } from "../lib/cart";
import type { MenuCategory } from "../types/menu";
import { MenuCard } from "../components/menu/MenuCard";

type FilterCategory = "Semua" | MenuCategory;
type SortOption = "populer" | "termurah" | "termahal";

const CATEGORIES: readonly FilterCategory[] = [
  "Semua",
  "Kopi Susu",
  "Espresso",
  "Non-Kopi",
  "Camilan",
];

const CATEGORY_META: readonly {
  name: MenuCategory;
  note: string;
}[] = [
  { name: "Kopi Susu", note: "Gula aren dan susu segar untuk teman harian." },
  { name: "Espresso", note: "Ekstraksi hangat dan dingin yang lebih tegas." },
  { name: "Non-Kopi", note: "Pilihan manis dan segar tanpa kafein." },
  { name: "Camilan", note: "Pendamping hangat untuk sore di teras." },
];

const SUGGESTED_KEYWORDS: readonly string[] = ["Kopi susu", "Matcha", "Taro"];

function isValidCategory(value: string | null): value is FilterCategory {
  return value !== null && (CATEGORIES as readonly string[]).includes(value);
}

function isValidSort(value: string | null): value is SortOption {
  return value === "populer" || value === "termurah" || value === "termahal";
}

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const listWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = "Menu - KOPILUR";
  }, []);

  const rawCategory = searchParams.get("kategori");
  const activeCategory: FilterCategory = isValidCategory(rawCategory)
    ? rawCategory
    : "Semua";
  const query = searchParams.get("q") ?? "";
  const rawSort = searchParams.get("sort");
  const activeSort: SortOption = isValidSort(rawSort) ? rawSort : "populer";

  const updateParams = (
    nextCategory: FilterCategory,
    nextQuery: string,
    nextSort: SortOption
  ) => {
    const params = new URLSearchParams();
    if (nextCategory !== "Semua") {
      params.set("kategori", nextCategory);
    }
    if (nextQuery.trim().length > 0) {
      params.set("q", nextQuery);
    }
    if (nextSort !== "populer") {
      params.set("sort", nextSort);
    }
    setSearchParams(params, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matched = MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      const haystack = [
        item.name,
        item.category,
        item.shortDesc,
        ...item.tastingNotes,
        ...item.searchKeywords,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    if (activeSort === "termurah") {
      return [...matched].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (activeSort === "termahal") {
      return [...matched].sort((a, b) => b.basePrice - a.basePrice);
    }
    return matched;
  }, [activeCategory, query, activeSort]);

  const shouldGroupByCategory =
    activeCategory === "Semua" &&
    query.trim().length === 0 &&
    activeSort === "populer" &&
    filteredItems.length > 0;

  const groupedSections = useMemo(() => {
    if (!shouldGroupByCategory) return [];
    return CATEGORY_META.map((meta) => ({
      ...meta,
      items: filteredItems.filter((item) => item.category === meta.name),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems, shouldGroupByCategory]);

  const hasActiveFilter =
    activeCategory !== "Semua" ||
    query.trim().length > 0 ||
    activeSort !== "populer";

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const container = listWrapRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll<HTMLElement>("[data-menu-stagger]");
      if (cards.length === 0) return;
      gsap.fromTo(
        cards,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activeCategory, activeSort, query]);

  return (
    <main className="min-h-[100svh] bg-[var(--bg-page)] pt-8 pb-24 text-[var(--text-primary)] sm:pt-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              Menu Kopilur
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              Pilih kopi susu harian, espresso, non-kopi, atau camilan hangat. Klik menu untuk atur ukuran, es, dan gula.
            </p>
          </div>
          <p className="tabular-nums text-[13px] text-[var(--text-muted)]">
            4 kategori · {MENU_ITEMS.length} pilihan · mulai Rp 12.000
          </p>
        </header>

        <section
          aria-label="Filter, pencarian, dan urutan menu"
          className="mt-8 flex flex-col gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-page)] py-4 lg:sticky lg:top-16 lg:z-30 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            role="tablist"
            aria-label="Kategori menu"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => updateParams(category, query, activeSort)}
                  className={`min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors duration-[160ms] ${
                    isSelected
                      ? "border-[var(--accent-bg)] bg-[var(--accent-bg)] text-[#fdfbf7]"
                      : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <label htmlFor="menu-search" className="sr-only">
                Cari menu kopi atau camilan
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(event) =>
                  updateParams(activeCategory, event.target.value, activeSort)
                }
                placeholder="Cari menu atau rasa..."
                className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-card)] py-2 pr-11 pl-10 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-bg)] sm:text-sm"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => updateParams(activeCategory, "", activeSort)}
                  aria-label="Hapus kata kunci pencarian"
                  className="absolute top-1/2 right-0.5 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] text-[var(--text-muted)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="menu-sort"
                className="shrink-0 text-sm text-[var(--text-secondary)]"
              >
                Urutkan
              </label>
              <select
                id="menu-sort"
                value={activeSort}
                onChange={(event) => {
                  const val = event.target.value;
                  if (isValidSort(val)) {
                    updateParams(activeCategory, query, val);
                  }
                }}
                className="min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-2 text-base text-[var(--text-primary)] focus:border-[var(--accent-bg)] sm:text-sm"
              >
                <option value="populer">Populer</option>
                <option value="termurah">Termurah</option>
                <option value="termahal">Termahal</option>
              </select>
            </div>
          </div>
        </section>

        <div
          aria-live="polite"
          className="mt-6 flex items-center justify-between gap-4 text-sm text-[var(--text-secondary)]"
        >
          <p className="tabular-nums">
            Menampilkan {filteredItems.length} dari {MENU_ITEMS.length} menu
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => updateParams("Semua", "", "populer")}
              className="min-h-[44px] cursor-pointer px-2 text-sm font-medium text-[var(--accent-ink)] underline-offset-4 hover:underline"
            >
              Reset filter
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <section
            role="status"
            className="mt-8 rounded-[var(--radius-panel)] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-6 py-14 text-center"
          >
            <h2 className="font-display text-2xl font-normal text-[var(--text-primary)]">
              Menu tidak ditemukan
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Tidak ada menu yang cocok dengan filter{" "}
              {activeCategory !== "Semua" ? `kategori "${activeCategory}"` : "saat ini"}
              {query.trim() ? ` dan kata kunci "${query.trim()}"` : ""}. Coba kata kunci lain:
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {SUGGESTED_KEYWORDS.map((keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => updateParams("Semua", keyword, activeSort)}
                  className="min-h-[44px] cursor-pointer rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] transition-colors duration-[160ms] hover:bg-[var(--bg-raised)]"
                >
                  {keyword}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => updateParams("Semua", "", "populer")}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent-bg)] px-5 py-2.5 text-sm font-medium text-[#fdfbf7] transition-colors duration-[160ms] hover:bg-[var(--accent-bg-hover)] active:bg-[var(--accent-bg-active)]"
            >
              Reset filter
            </button>
          </section>
        ) : shouldGroupByCategory ? (
          <div ref={listWrapRef} className="mt-8 space-y-14">
            {groupedSections.map((group, groupIdx) => (
              <section
                key={group.name}
                aria-labelledby={`cat-${group.name.toLowerCase().replace(/\s+/g, "-")}`}
                className={
                  groupIdx > 0
                    ? "border-t border-[var(--border-hairline)] pt-12"
                    : ""
                }
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                    <h2
                      id={`cat-${group.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-normal tracking-[-0.02em] text-[var(--text-primary)]"
                    >
                      {group.name}
                    </h2>
                    <p className="text-[13px] text-[var(--text-secondary)]">
                      {group.note}
                    </p>
                  </div>
                  <p className="tabular-nums text-[12px] text-[var(--text-muted)]">
                    {group.items.length} menu
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.items.map((item, idx) => (
                    <div key={item.id} data-menu-stagger className="h-full">
                      <MenuCard
                        item={item}
                        priorityImage={groupIdx === 0 && idx < 4}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div ref={listWrapRef} className="mt-8">
            <section aria-label="Daftar menu">
              <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item, index) => (
                  <div key={item.id} data-menu-stagger className="h-full">
                    <MenuCard item={item} priorityImage={index < 4} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}