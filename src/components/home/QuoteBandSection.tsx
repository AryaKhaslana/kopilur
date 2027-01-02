import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPACE_PHOTOS } from "../../data/spacePhotos";
import { SafeImage } from "../ui/SafeImage";

gsap.registerPlugin(ScrollTrigger);

const QUOTE_STATS = [
  { value: "14", label: "Menu kopi, non-kopi, dan camilan harian" },
  { value: "3", label: "Sudut duduk: teras, bar, dan meja jendela" },
  { value: "7", label: "Hari buka tiap minggu, pukul 08.00-22.00" },
] as const;

const ACCENT_WORDS = new Set(["hangat", "meja", "tenang"]);

function renderScrubWords(text: string, trailingSpace = true) {
  const words = text.split(" ");
  return words.map((word, idx) => {
    const clean = word.toLowerCase().replace(/[^a-z]/g, "");
    const targetColor = ACCENT_WORDS.has(clean) ? "#e06d60" : "#f0e4c8";
    const isLast = idx === words.length - 1;
    return (
      <span
        key={`${word}-${idx}`}
        data-quote-word
        data-target-color={targetColor}
        style={{ color: "rgba(240, 228, 200, 0.24)" }}
      >
        {word}
        {!isLast || trailingSpace ? " " : ""}
      </span>
    );
  });
}

export function QuoteBandSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const byId = new Map(SPACE_PHOTOS.map((p) => [p.id, p]));
  const pTeras = byId.get("space-01");
  const pBar = byId.get("space-05");
  const pDuduk = byId.get("space-09");

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const words = root.querySelectorAll<HTMLElement>("[data-quote-word]");
    const reduceMotion =
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      words.forEach((word) => {
        word.style.color = word.dataset.targetColor ?? "#f0e4c8";
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (words.length > 0) {
        const wordTl = gsap.timeline({
          scrollTrigger: {
            trigger: root.querySelector("blockquote"),
            start: "top 82%",
            end: "bottom 55%",
            scrub: 0.45,
          },
        });
        words.forEach((word, idx) => {
          wordTl.to(
            word,
            {
              color: word.dataset.targetColor ?? "#f0e4c8",
              duration: 0.5,
              ease: "none",
            },
            idx * 0.08
          );
        });
      }

      const pills = root.querySelectorAll<HTMLElement>("[data-inline-photo]");
      if (pills.length > 0) {
        gsap.fromTo(
          pills,
          { scale: 0.82, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            stagger: 0.14,
            ease: "none",
            scrollTrigger: {
              trigger: root.querySelector("blockquote"),
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.5,
            },
          }
        );
      }

      const stats = root.querySelectorAll<HTMLElement>("[data-quote-stat]");
      if (stats.length > 0) {
        gsap.fromTo(
          stats,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: stats[0],
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const inlineFrameClass =
    "inline-block align-middle mx-1.5 h-[0.82em] w-[2.1em] overflow-hidden rounded-full bg-[#3b291e] transition-transform duration-[280ms] ease-[var(--ease-kopilur)] hover:scale-[1.06]";

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      aria-label="Cerita suasana KOPILUR"
      className="bg-[#2b1e16] text-[#f0e4c8]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 md:py-28 lg:px-8">
        <blockquote className="font-display mx-auto max-w-[20ch] text-center text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.12] font-normal tracking-[-0.025em] text-[#f0e4c8]">
          &ldquo;{renderScrubWords("Kami ingin sudut kecil yang hangat")}
          <span data-inline-photo className={inlineFrameClass}>
            <SafeImage
              src={pTeras?.src ?? ""}
              alt={pTeras?.alt ?? "Teras depan KOPILUR"}
              fallbackLabel="Teras"
              accentColor="#4a3324"
              width={200}
              height={90}
              className="h-full w-full object-cover object-center"
            />
          </span>
          {renderScrubWords(", tempat sedulur bisa berbagi meja")}
          <span data-inline-photo className={inlineFrameClass}>
            <SafeImage
              src={pBar?.src ?? ""}
              alt={pBar?.alt ?? "Depan bar KOPILUR"}
              fallbackLabel="Bar"
              accentColor="#4a3324"
              width={200}
              height={90}
              className="h-full w-full object-cover object-center"
            />
          </span>
          {renderScrubWords(", dan pulang membawa tenang")}
          <span data-inline-photo className={inlineFrameClass}>
            <SafeImage
              src={pDuduk?.src ?? ""}
              alt={pDuduk?.alt ?? "Ruang duduk KOPILUR"}
              fallbackLabel="Duduk"
              accentColor="#4a3324"
              width={200}
              height={90}
              className="h-full w-full object-cover object-center"
            />
          </span>{" "}
          {renderScrubWords("sebelum malam habis.", false)}&rdquo;
        </blockquote>

        <p className="mt-8 text-center text-[13px] font-medium text-[#cbbba0]">
          Kedai sudut jalan · Sidoarjo
        </p>

        <dl className="mt-10 grid gap-6 border-t border-[rgba(240,228,200,0.16)] pt-8 text-center sm:grid-cols-3 sm:gap-8 sm:pt-10 md:mt-20">
          {QUOTE_STATS.map((stat) => (
            <div key={stat.label} data-quote-stat className="space-y-2">
              <dd className="font-display tabular-nums text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none font-normal text-[#f0e4c8]">
                {stat.value}
              </dd>
              <dt className="mx-auto max-w-[26ch] text-[13px] leading-relaxed text-[#cbbba0]">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Overlap -mb-[2px] mencegah celah sub-pixel menuju Footer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="relative z-10 -mb-[2px] block h-10 w-full fill-[var(--color-dark-deepest)] md:h-16"
      >
        <path d="M0,44 Q720,0 1440,44 L1440,66 L0,66 Z" />
      </svg>
    </section>
  );
}
