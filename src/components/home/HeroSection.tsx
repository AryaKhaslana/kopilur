import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";

export interface HeroSectionProps {
  onExploreSpace: () => void;
  sectionRef?: RefObject<HTMLElement | null>;
  revealed?: boolean;
  className?: string;
}

export function HeroSection({
  onExploreSpace,
  sectionRef,
  revealed = true,
  className = "",
}: HeroSectionProps) {
  const revealClass = revealed
    ? "translate-y-0 opacity-100"
    : "translate-y-4 opacity-0";

  return (
    <section
      id="beranda-hero"
      ref={sectionRef}
      data-theme="dark"
      className={`relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-x-clip bg-[var(--color-dark-deepest)] px-4 pt-20 pb-8 text-[var(--color-dark-text)] sm:px-6 md:min-h-[calc(100svh-4rem)] md:pt-24 lg:px-8 ${className}`.trim()}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center gap-6 py-4 md:py-0">
        <div data-hero-wordmark className="w-full text-center will-change-transform">
          <h1
            className={`font-display select-none text-center text-[clamp(3.75rem,18vw,15.5rem)] leading-[0.86] font-medium tracking-[-0.03em] text-[var(--color-dark-text)] transition-[opacity,transform] duration-[550ms] ease-[var(--ease-kopilur)] ${revealClass}`}
          >
            KOPILUR
          </h1>
        </div>

        {/* Visual inline khusus mobile (<768px) agar tidak menabrak headline atau tagline */}
        <div
          className={`w-[min(62vw,240px)] overflow-hidden rounded-[16px] bg-[var(--color-dark-card)] transition-[opacity,transform] duration-[550ms] ease-[var(--ease-kopilur)] md:hidden ${revealClass}`}
        >
          <img
            src="/images/menu/kopi-susu-sedulur.webp"
            alt="Kopi Susu Sedulur KOPILUR"
            width={240}
            height={300}
            className="aspect-[4/5] h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <div
        className={`relative z-30 mx-auto flex w-full max-w-[1440px] flex-col gap-6 transition-[opacity,transform] delay-[80ms] duration-[550ms] ease-[var(--ease-kopilur)] md:flex-row md:items-end md:justify-between ${revealClass}`}
      >
        <div>
          <p className="max-w-[32ch] text-[15px] leading-relaxed text-[var(--color-dark-text-secondary)]">
            Kopi lokal hangat dari sudut jalan, siap diambil sebelum aktivitasmu mulai
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="inline-flex h-12 items-center justify-center rounded-[var(--radius-control-lg)] bg-[var(--color-terracotta)] px-6 text-[14px] font-medium text-[#fdfbf7] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-terracotta-hover)] active:bg-[var(--color-terracotta-active)]"
            >
              Lihat menu
            </Link>
            <button
              type="button"
              onClick={onExploreSpace}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-[var(--radius-control-lg)] border border-[rgba(239,233,222,0.16)] bg-transparent px-6 text-[14px] font-medium text-[var(--color-dark-text)] transition-colors duration-[160ms] ease-[var(--ease-kopilur)] hover:bg-[var(--color-dark-raised)]"
            >
              Jelajahi suasana
            </button>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 text-[13px] tracking-[0.01em] text-[var(--color-dark-text-muted)]">
          <span>Scroll untuk jelajah</span>
          <ArrowDown
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
