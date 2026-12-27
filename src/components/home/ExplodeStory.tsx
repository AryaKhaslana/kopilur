import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "../../types/product";
import { CoffeePackGraphic } from "../ui/CoffeePackGraphic";

gsap.registerPlugin(ScrollTrigger);

interface ExplodeStoryProps {
  product: Product;
}

export function ExplodeStory({ product }: ExplodeStoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            end: "bottom 58%",
            scrub: 1,
          },
        });

        tl.fromTo(
          "[data-explode-pack]",
          { y: 0, scale: 1, rotation: 0 },
          { y: isDesktop ? -24 : -10, scale: 0.94, rotation: isDesktop ? -4 : 0, ease: "none" },
          0
        ).fromTo(
          "[data-explode-card]",
          {
            y: (i: number) => (i + 1) * (isDesktop ? 42 : 20),
            autoAlpha: 0.25,
          },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.08,
            ease: "none",
          },
          0
        );
      },
      root
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      aria-labelledby="explode-heading"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-label text-ink-muted">02 // BEDAH LAPISAN KOPI</p>
          <h2
            id="explode-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          >
            Kenali sebelum menyeduh.
          </h2>
        </div>
        <p className="max-w-md text-sm text-ink-muted">
          Scroll untuk mengurai lapisan <strong className="text-ink">{product.name}</strong> — dari
          kemasan kedap udara hingga asal kebun petani.
        </p>
      </div>

      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <div
            data-explode-pack
            className="relative flex items-center justify-center rounded-[2rem] border border-border-soft bg-surface p-10 will-change-transform"
          >
            <div
              className="absolute inset-6 rounded-full opacity-15"
              style={{ backgroundColor: product.accentColor }}
              aria-hidden="true"
            />
            <CoffeePackGraphic
              name={product.name}
              regionShort={product.regionShort}
              roastLevel={product.roastLevel}
              accentColor={product.accentColor}
              className="relative h-72 w-56 drop-shadow-lg"
            />
          </div>
        </div>

        <div className="grid gap-4 md:col-span-7">
          {product.explodeLayers.map((layer, index) => (
            <article
              key={layer.label}
              data-explode-card
              className="rounded-2xl border border-border-soft bg-surface p-5 will-change-transform"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-label" style={{ color: product.accentColor }}>
                    {layer.label}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-ink">{layer.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{layer.detail}</p>
                </div>
                <span
                  className="font-mono text-xs font-semibold text-white rounded-full px-2.5 py-1 shrink-0"
                  style={{ backgroundColor: product.accentColor }}
                >
                  0{index + 1}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
