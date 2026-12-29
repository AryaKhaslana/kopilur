import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SIGNATURE_VARIANTS } from "../data/signatureModels";
import { useLenisControl } from "../context/LenisContext";
import type { NavSurfaceTheme } from "../components/layout/Navbar";
import { Preloader } from "../components/home/Preloader";
import { CupStage, type CupTransformState } from "../components/home/CupStage";
import { HeroSection } from "../components/home/HeroSection";
import { IntroSection } from "../components/home/IntroSection";
import {
  SignatureShowcase,
  resolveVariantIndexFromProgress,
} from "../components/home/SignatureShowcase";
import { SpaceSection } from "../components/home/SpaceSection";

gsap.registerPlugin(ScrollTrigger);

export interface HomeProps {
  onThemeChange?: (theme: NavSurfaceTheme) => void;
}

const HERO_DROP_START_YVH = -26;
const HERO_POSE = {
  xPercent: 0,
  rotX: 0.16,
  rotY: -0.34,
  rotZ: -0.09,
  scale: 1,
  lineupMix: 0,
};
const INTRO_POSE = {
  xPercent: 25,
  rotX: 0.58,
  rotY: 0.42,
  rotZ: 0.06,
  scale: 0.78,
  lineupMix: 0,
};
const SHOWCASE_POSE = {
  xPercent: 0,
  rotX: 0.08,
  rotY: 0,
  rotZ: 0,
  scale: 1,
  lineupMix: 1,
};

export function Home({ onThemeChange }: HomeProps) {
  const { scrollTo } = useLenisControl();

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [isCupReady, setIsCupReady] = useState(false);
  const [activeVariantIndex, setActiveVariantIndex] = useState(0);
  const [isCupStopped, setIsCupStopped] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const spaceRef = useRef<HTMLElement | null>(null);
  const lastVariantRef = useRef(0);
  const onThemeChangeRef = useRef(onThemeChange);
  onThemeChangeRef.current = onThemeChange;

  const cupStateRef = useRef<CupTransformState>({
    ...HERO_POSE,
    yVh: HERO_DROP_START_YVH,
    activeVariantIndex: 0,
    isStopped: false,
    lineupProgress: 0,
  });

  useEffect(() => {
    cupStateRef.current.activeVariantIndex = activeVariantIndex;
  }, [activeVariantIndex]);

  useEffect(() => {
    cupStateRef.current.isStopped = isCupStopped;
  }, [isCupStopped]);

  useEffect(() => {
    if (!preloaderDone || !isCupReady) return;
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      cupStateRef.current.yVh = 0;
      return;
    }

    const tween = gsap.to(cupStateRef.current, {
      yVh: 0,
      duration: 0.95,
      ease: "power3.out",
      overwrite: "auto",
    });

    return () => {
      tween.kill();
    };
  }, [preloaderDone, isCupReady]);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    onThemeChangeRef.current?.("dark");

    const ctx = gsap.context(() => {
      if (introRef.current && !reduceMotion) {
        gsap.fromTo(
          cupStateRef.current,
          { ...HERO_POSE },
          {
            ...INTRO_POSE,
            ease: "none",
            overwrite: "auto",
            scrollTrigger: {
              trigger: introRef.current,
              start: "top bottom",
              end: "top 10%",
              scrub: 0.5,
            },
          }
        );
      }

      if (showcaseRef.current) {
        if (!reduceMotion) {
          gsap.fromTo(
            cupStateRef.current,
            { ...INTRO_POSE },
            {
              ...SHOWCASE_POSE,
              ease: "none",
              immediateRender: false,
              overwrite: "auto",
              scrollTrigger: {
                trigger: showcaseRef.current,
                start: "top bottom",
                end: "top 25%",
                scrub: 0.5,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: showcaseRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            cupStateRef.current.lineupProgress =
              self.progress * (SIGNATURE_VARIANTS.length - 1);
            const nextIndex = resolveVariantIndexFromProgress(
              self.progress,
              SIGNATURE_VARIANTS.length
            );
            if (nextIndex !== lastVariantRef.current) {
              lastVariantRef.current = nextIndex;
              cupStateRef.current.activeVariantIndex = nextIndex;
              setActiveVariantIndex(nextIndex);
            }
          },
          onLeave: () => {
            cupStateRef.current.isStopped = true;
            setIsCupStopped(true);
          },
          onEnterBack: () => {
            cupStateRef.current.isStopped = false;
            setIsCupStopped(false);
          },
        });
      }

      if (spaceRef.current) {
        ScrollTrigger.create({
          trigger: spaceRef.current,
          start: "top 64px",
          end: "bottom top",
          onEnter: () => {
            onThemeChangeRef.current?.("light");
            cupStateRef.current.isStopped = true;
            setIsCupStopped(true);
          },
          onLeaveBack: () => {
            onThemeChangeRef.current?.("dark");
          },
        });
      }
    });

    return () => {
      ctx.revert();
      onThemeChangeRef.current?.("dark");
    };
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleCupReady = useCallback(() => {
    setIsCupReady(true);
  }, []);

  const handleExploreSpace = useCallback(() => {
    scrollTo("#ruang-kami");
  }, [scrollTo]);

  const handleSelectVariant = useCallback((index: number) => {
    const safeIndex = Math.min(
      Math.max(index, 0),
      SIGNATURE_VARIANTS.length - 1
    );
    lastVariantRef.current = safeIndex;
    cupStateRef.current.activeVariantIndex = safeIndex;
    cupStateRef.current.lineupProgress = safeIndex;
    setActiveVariantIndex(safeIndex);

    if (typeof window !== "undefined" && window.innerWidth >= 768 && showcaseRef.current) {
      const rect = showcaseRef.current.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const scrollable = Math.max(
        showcaseRef.current.offsetHeight - window.innerHeight,
        0
      );
      const targetProgress = (safeIndex + 0.5) / SIGNATURE_VARIANTS.length;
      scrollTo(top + targetProgress * scrollable);
    }
  }, [scrollTo]);

  return (
    <>
      <Preloader ready={isCupReady} onComplete={handlePreloaderComplete} />
      <CupStage
        stateRef={cupStateRef}
        activeVariantIndex={activeVariantIndex}
        isStopped={isCupStopped}
        onReady={handleCupReady}
      />
      <main>
        <div className="bg-[var(--color-dark-deepest)] md:min-h-[135svh]">
          <HeroSection
            sectionRef={heroRef}
            onExploreSpace={handleExploreSpace}
            revealed={preloaderDone}
            className="md:sticky md:top-16"
          />
        </div>
        <IntroSection sectionRef={introRef} />
        <SignatureShowcase
          sectionRef={showcaseRef}
          activeIndex={activeVariantIndex}
          onSelectVariant={handleSelectVariant}
        />
        <SpaceSection sectionRef={spaceRef} />
      </main>
    </>
  );
}
