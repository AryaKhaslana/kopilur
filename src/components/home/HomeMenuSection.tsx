import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MENU_ITEMS } from "../../lib/cart";
import { useCart } from "../../context/CartContext";
import { formatRupiah } from "../../lib/format";
import { SafeImage } from "../ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_SLUGS = [
  "kopi-susu-sedulur",
  "americano",
  "matcha",
  "roti-bakar-aren",
] as const;

const PAIRINGS = [
  {
    id: "sore-santai",
    title: "Teman sore di teras",
    note: "Gula aren lembut bertemu roti hangat untuk jeda sepulang aktivitas.",
    drinkSlug: "kopi-susu-sedulur",
    snackSlug: "roti-bakar-aren",
  },
  {
    id: "nugas-tenang",
    title: "Teman nugas tanpa terburu",
    note: "Pilihan non-kopi yang ringan dipadukan camilan manis favorit meja jendela.",
    drinkSlug: "matcha",
    snackSlug: "pisang-goreng-gula",
  },
] as const;

export function HomeMenuSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { addItem } = useCart();
  const [addedPairingId, setAddedPairingId] = useState<string | null>(null);

  const picks = FEATURED_SLUGS.map((slug) =>
    MENU_ITEMS.find((item) => item.slug === slug)
  ).filter((item): item is (typeof MENU_ITEMS)[number] => Boolean(item));

  const resolvedPairings = PAIRINGS.map((pair) => {
    const drink = MENU_ITEMS.find((item) => item.slug === pair.drinkSlug);
    const snack = MENU_ITEMS.find((item) => item.slug === pair.snackSlug);
    if (!drink || !snack) return null;
    return { ...pair, drink, snack, total: drink.basePrice + snack.basePrice };
  }).filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  useEffect(() => {
    if (!addedPairingId) return;
    const timer = window.setTimeout(() => setAddedPairingId(null), 1500);
    return () => window.clearTimeout(timer);
  }, [addedPairingId]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const cards = Array.from(
        root.querySelectorAll<HTMLElement>("[data-home-menu-item]")
      );
      const evenCards = cards.filter((_, idx) => idx % 2 === 0);
      const oddCards = cards.filter((_, idx) => idx % 2 === 1);

      if (evenCards.length > 0 || oddCards.length > 0) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
          },
        });
        if (evenCards.length > 0) {
          tl.fromTo(evenCards, { y: 28 }, { y: -12, ease: "none" }, 0);
        }
        if (oddCards.length > 0) {
          tl.fromTo(oddCards, { y: 56 }, { y: -28, ease: "none" }, 0);
        }
      }

      const pairingCards = root.querySelectorAll<HTMLElement>("[data-pairing-card]");
      if (pairingCards.length > 0) {
        gsap.fromTo(
          pairingCards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: pairingCards[0],
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative bg-[var(--color-light-page)] text-[var(--color-light-text)]"
    >
      <div className="mx-auto max-w-[1440px] border-t border-[rgba(31,27,22,0.08)] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[50ch]">
            <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
              Pilihan sedulur hari ini
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
              Kopi, non-kopi, sampai camilan teman sore
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[var(--color-terracotta)] underline underline-offset-4 transition-colors duration-[160ms] hover:text-[var(--color-terracotta-hover)]"
          >
            Jelajahi seluruh menu
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {picks.map((item) => (
            <Link
              key={item.id}
              to={`/menu/${item.slug}`}
              data-home-menu-item
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-3 transition-colors duration-[180ms] ease-[var(--ease-kopilur)] hover:border-[rgba(31,27,22,0.2)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-[var(--color-light-raised)]">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  accentColor={item.accentColor}
                  width={480}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-[320ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 px-1 pt-3 pb-1">
                <div>
                  <p className="text-[12px] text-[var(--color-light-text-muted)]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-[16px] leading-snug font-medium text-[var(--color-light-text)]">
                    {item.name}
                  </h3>
                </div>
                <p className="tabular-nums text-[14px] font-medium text-[var(--color-light-text-secondary)]">
                  {formatRupiah(item.basePrice)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Pasangan favorit ala kedai tetangga: minuman + camilan dalam 1 klik */}
        {resolvedPairings.length > 0 && (
          <div className="mt-20 border-t border-[rgba(31,27,22,0.08)] pt-14 md:mt-24">
            <div className="max-w-[46ch]">
              <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
                Pasangan favorit
              </p>
              <h3 className="font-display mt-2 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.12] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
                Sering dipesan bareng di depan bar
              </h3>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {resolvedPairings.map((pair) => {
                const isAdded = addedPairingId === pair.id;
                return (
                  <article
                    key={pair.id}
                    data-pairing-card
                    className="flex flex-col justify-between gap-5 rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex shrink-0 items-center gap-2.5">
                      <div className="h-24 w-20 overflow-hidden rounded-[8px] bg-[var(--color-light-raised)]">
                        <SafeImage
                          src={pair.drink.image}
                          alt={pair.drink.name}
                          fallbackLabel={pair.drink.name}
                          accentColor={pair.drink.accentColor}
                          width={160}
                          height={200}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span
                        className="text-[13px] font-medium text-[var(--color-light-text-muted)]"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <div className="h-24 w-20 overflow-hidden rounded-[8px] bg-[var(--color-light-raised)]">
                        <SafeImage
                          src={pair.snack.image}
                          alt={pair.snack.name}
                          fallbackLabel={pair.snack.name}
                          accentColor={pair.snack.accentColor}
                          width={160}
                          height={200}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div>
                        <p className="text-[12px] font-medium text-[var(--color-terracotta)]">
                          {pair.title}
                        </p>
                        <h4 className="mt-1 text-[16px] leading-snug font-medium text-[var(--color-light-text)]">
                          {pair.drink.name} + {pair.snack.name}
                        </h4>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-light-text-secondary)]">
                          {pair.note}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(31,27,22,0.06)] pt-3">
                        <span className="tabular-nums text-[15px] font-medium text-[var(--color-light-text)]">
                          {formatRupiah(pair.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            addItem(pair.drink);
                            addItem(pair.snack);
                            setAddedPairingId(pair.id);
                          }}
                          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-control)] border border-[rgba(31,27,22,0.16)] bg-[var(--color-light-page)] px-3.5 text-[13px] font-medium text-[var(--color-light-text)] transition-colors duration-[160ms] hover:bg-[var(--color-light-raised)]"
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-4 w-4 text-[var(--color-positive-light)]" aria-hidden="true" />
                              <span>Masuk keranjang</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" aria-hidden="true" />
                              <span>Tambah pasangan</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
