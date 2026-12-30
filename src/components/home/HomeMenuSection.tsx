import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MENU_ITEMS } from "../../lib/cart";
import { formatRupiah } from "../../lib/format";
import { SafeImage } from "../ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_SLUGS = [
  "kopi-susu-sedulur",
  "americano",
  "matcha",
  "roti-bakar-aren",
] as const;

export function HomeMenuSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const picks = FEATURED_SLUGS.map((slug) =>
    MENU_ITEMS.find((item) => item.slug === slug)
  ).filter((item): item is (typeof MENU_ITEMS)[number] => Boolean(item));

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
      const curtains = root.querySelectorAll<HTMLElement>("[data-home-menu-curtain]");
      if (curtains.length > 0) {
        gsap.fromTo(
          curtains,
          { clipPath: "inset(14% 0% 0% 0% round 8px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: curtains[0],
              start: "top 85%",
              once: true,
            },
          }
        );
      }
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
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative bg-[var(--color-light-page)] text-[var(--color-light-text)]"
    >
      <div className="mx-auto max-w-[1440px] border-t border-[rgba(31,27,22,0.08)] px-4 py-20 sm:px-6 md:py-24 lg:px-8">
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
            className="kopilur-link inline-flex min-h-[44px] items-center text-[14px] font-medium text-[var(--color-terracotta)] transition-colors duration-[160ms] hover:text-[var(--color-terracotta-hover)]"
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
              data-cursor="Lihat"
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-3 transition-colors duration-[180ms] ease-[var(--ease-kopilur)] hover:border-[rgba(31,27,22,0.2)]"
            >
              <div
                data-home-menu-curtain
                className="aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-[var(--color-light-raised)]"
              >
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
      </div>
    </div>
  );
}
