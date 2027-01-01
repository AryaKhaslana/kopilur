import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNAL_ENTRIES } from "../../data/journal";
import { SafeImage } from "../ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

export function JournalPreviewSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const latest = JOURNAL_ENTRIES.slice(0, 3);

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
      const rule = root.querySelector<HTMLElement>("[data-journal-rule]");
      if (rule) {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      const cards = root.querySelectorAll<HTMLElement>("[data-journal-preview]");
      if (cards.length === 0) return;
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.52,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: cards[0],
            start: "top 88%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="bg-[var(--color-light-page)] text-[var(--color-light-text)]"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 py-12 sm:px-6 md:py-24 lg:px-8">
        <span
          aria-hidden="true"
          data-journal-rule
          className="absolute inset-x-4 top-0 h-px origin-left bg-[rgba(31,27,22,0.12)] sm:inset-x-6 lg:inset-x-8"
        />
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[48ch]">
            <p className="text-[13px] font-medium text-[var(--color-light-text-muted)]">
              Kabar sedulur
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--color-light-text)]">
              Catatan dari sudut jalan
            </h2>
          </div>
          <Link
            to="/kabar"
            className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[var(--color-terracotta)] underline underline-offset-4 transition-colors duration-[160ms] hover:text-[var(--color-terracotta-hover)]"
          >
            Baca semua catatan
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {latest.map((entry) => (
            <Link
              key={entry.slug}
              to={`/kabar/${entry.slug}`}
              data-journal-preview
              data-cursor="Baca"
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[rgba(31,27,22,0.08)] bg-[var(--color-light-card)] p-3 transition-colors duration-[180ms] hover:border-[rgba(31,27,22,0.2)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[var(--color-light-raised)]">
                <SafeImage
                  src={entry.coverImage}
                  alt={entry.coverAlt}
                  fallbackLabel={entry.title}
                  accentColor="#dfd5c7"
                  width={640}
                  height={400}
                  className="h-full w-full object-cover object-center transition-transform duration-[360ms] ease-[var(--ease-kopilur)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 px-1 pt-4 pb-1">
                <div>
                  <p className="text-[12px] font-medium text-[var(--color-terracotta)]">
                    {entry.category} · {entry.readTime}
                  </p>
                  <h3 className="font-display mt-1.5 text-[19px] leading-snug font-normal text-[var(--color-light-text)] transition-colors duration-[160ms] group-hover:text-[var(--color-terracotta)]">
                    {entry.title}
                  </h3>
                </div>
                <p className="text-[12px] text-[var(--color-light-text-muted)]">
                  {entry.dateLabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
