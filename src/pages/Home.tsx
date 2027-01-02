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
import { CraftStorySection } from "../components/home/CraftStorySection";
import { SpaceSection } from "../components/home/SpaceSection";
import { ChapterNav } from "../components/home/ChapterNav";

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
  othersExit: 0,
};
const INTRO_POSE = {
  xPercent: 25,
  rotX: 0.58,
  rotY: 0.42,
  rotZ: 0.06,
  scale: 0.78,
  lineupMix: 0,
  othersExit: 0,
};
const SHOWCASE_POSE = {
  xPercent: 0,
  rotX: 0.08,
  rotY: 0,
  rotZ: 0,
  scale: 1,
  lineupMix: 1,
  explodeMix: 0,
  othersExit: 0,
};
const CRAFT_BEAT0_ENTER = {
  xPercent: 0,
  yVh: 2,
  rotX: 0.14,
  rotY: 0,
  rotZ: 0,
  scale: 0.82,
  lineupMix: 0,
  explodeMix: 0,
  othersExit: 1,
};
const CRAFT_BEAT0_EXPLODE = {
  xPercent: 0,
  yVh: 2,
  rotX: 0.14,
  rotY: 0,
  rotZ: 0,
  scale: 0.68,
  lineupMix: 0,
  explodeMix: 1,
  othersExit: 1,
};
const CRAFT_BEAT0_HOLD = {
  xPercent: 0,
  yVh: 2,
  rotX: 0.14,
  rotY: 0.04,
  rotZ: 0,
  scale: 0.68,
  lineupMix: 0,
  explodeMix: 1,
  othersExit: 1,
};
const CRAFT_BEAT0_EXIT = {
  xPercent: 0,
  yVh: 4,
  rotX: 0.14,
  rotY: Math.PI * 2 - 0.12,
  rotZ: 0,
  scale: 0.88,
  lineupMix: 0,
  explodeMix: 0,
  othersExit: 1,
};
const CRAFT_POSE_STEP_1 = {
  xPercent: 25,
  yVh: 2,
  rotX: 0.22,
  rotY: Math.PI * 2 + 0.15,
  rotZ: -0.04,
  scale: 0.96,
  lineupMix: 0,
  explodeMix: 0,
  othersExit: 1,
};
const CRAFT_POSE_ARC_MID = {
  xPercent: 0,
  yVh: 5,
  rotX: 0.24,
  rotY: Math.PI * 2 + 1.45,
  rotZ: 0.14,
  scale: 0.84,
  lineupMix: 0,
  explodeMix: 0,
  othersExit: 1,
};
const CRAFT_POSE_STEP_2 = {
  xPercent: -25,
  yVh: 0,
  rotX: 0.14,
  rotY: Math.PI * 2 + 2.65,
  rotZ: -0.05,
  scale: 0.96,
  lineupMix: 0,
  explodeMix: 0,
  othersExit: 1,
};
const CRAFT_POSE_STEP_3 = {
  xPercent: 0,
  yVh: -16,
  rotX: 0.12,
  rotY: Math.PI * 4 - 0.24,
  rotZ: 0,
  scale: 0.72,
  lineupMix: 0,
  explodeMix: 0,
  othersExit: 1,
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
  const craftRef = useRef<HTMLElement | null>(null);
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
    explodeMix: 0,
    othersExit: 0,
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
      if (heroRef.current && !reduceMotion) {
        const wordmark = heroRef.current.querySelector<HTMLElement>(
          "[data-hero-wordmark]"
        );
        if (wordmark) {
          gsap.to(wordmark, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.45,
            },
          });
        }
      }

      const lockPose = (
        pose:
          | typeof INTRO_POSE
          | typeof SHOWCASE_POSE
      ) => {
        Object.assign(cupStateRef.current, pose, { yVh: 0 });
      };

      if (introRef.current && !reduceMotion) {
        gsap.fromTo(
          cupStateRef.current,
          { ...HERO_POSE },
          {
            ...INTRO_POSE,
            ease: "none",
            scrollTrigger: {
              trigger: introRef.current,
              start: "top bottom",
              end: "top 10%",
              scrub: 0.5,
              onEnterBack: () => {
                lockPose(INTRO_POSE);
              },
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
              scrollTrigger: {
                trigger: showcaseRef.current,
                start: "top 75%",
                end: "top 15%",
                scrub: 0.5,
                onLeaveBack: () => {
                  lockPose(INTRO_POSE);
                },
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: showcaseRef.current,
          start: "top top",
          end: "bottom bottom",
          onEnter: () => {
            lockPose(SHOWCASE_POSE);
          },
          onUpdate: (self) => {
            if (self.isActive) {
              lockPose(SHOWCASE_POSE);
            }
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
            if (!craftRef.current) {
              cupStateRef.current.isStopped = true;
              setIsCupStopped(true);
            }
          },
          onEnterBack: () => {
            cupStateRef.current.isStopped = false;
            setIsCupStopped(false);
            lockPose(SHOWCASE_POSE);
          },
        });
      }

      if (craftRef.current) {
        if (!reduceMotion) {
          const beat0El = craftRef.current.querySelector<HTMLElement>("[data-craft-beat='0']");
          const beat1El = craftRef.current.querySelector<HTMLElement>("[data-craft-beat='1']");

          if (beat0El) {
            // Sticky pin Beat 0: cup diam di tengah, meledak kiri/kanan, tahan untuk baca penjelasan, lalu menyatu.
            const beat0Tl = gsap.timeline({
              scrollTrigger: {
                trigger: beat0El,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 0.45,
                onLeaveBack: () => {
                  lockPose(SHOWCASE_POSE);
                },
              },
            });

            beat0Tl
              .fromTo(
                cupStateRef.current,
                { ...SHOWCASE_POSE, yVh: 0 },
                {
                  ...CRAFT_BEAT0_ENTER,
                  ease: "power1.out",
                  duration: 0.2,
                  immediateRender: false,
                },
                0
              )
              .to(
                cupStateRef.current,
                { ...CRAFT_BEAT0_EXPLODE, ease: "power2.out", duration: 0.2 },
                0.2
              )
              .to(
                cupStateRef.current,
                { ...CRAFT_BEAT0_HOLD, ease: "none", duration: 0.34 },
                0.4
              )
              .to(
                cupStateRef.current,
                { ...CRAFT_BEAT0_EXIT, ease: "power2.inOut", duration: 0.26 },
                0.74
              );
          }

          if (beat1El) {
            const craftFlowTl = gsap.timeline({
              scrollTrigger: {
                trigger: beat1El,
                start: "top bottom",
                endTrigger: craftRef.current,
                end: "bottom bottom",
                scrub: 0.55,
              },
            });

            craftFlowTl
              .fromTo(
                cupStateRef.current,
                { ...CRAFT_BEAT0_EXIT },
                {
                  ...CRAFT_POSE_STEP_1,
                  ease: "power1.inOut",
                  duration: 0.26,
                  immediateRender: false,
                },
                0
              )
              .to(
                cupStateRef.current,
                { ...CRAFT_POSE_ARC_MID, ease: "power1.in", duration: 0.2 },
                0.26
              )
              .to(
                cupStateRef.current,
                { ...CRAFT_POSE_STEP_2, ease: "power1.out", duration: 0.22 },
                0.46
              )
              .to(
                cupStateRef.current,
                { ...CRAFT_POSE_STEP_3, ease: "power1.inOut", duration: 0.32 },
                0.68
              );
          }
        }

        ScrollTrigger.create({
          trigger: craftRef.current,
          start: "top 64px",
          end: "bottom top",
          onEnter: () => {
            onThemeChangeRef.current?.("stone");
          },
          onEnterBack: () => {
            onThemeChangeRef.current?.("stone");
          },
          onLeaveBack: () => {
            onThemeChangeRef.current?.("dark");
          },
        });

        ScrollTrigger.create({
          trigger: craftRef.current,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => {
            cupStateRef.current.isStopped = false;
            setIsCupStopped(false);
          },
          onEnterBack: () => {
            cupStateRef.current.isStopped = false;
            setIsCupStopped(false);
          },
        });
      }

      if (spaceRef.current) {
        if (!reduceMotion) {
          // Saat Beat 3 keluar ke atas menuju #ruang-kami, geser yVh -100vh
          // agar gelas menempel tepat di atas teks "Kirim ringkasan lewat WhatsApp".
          gsap.fromTo(
            cupStateRef.current,
            { yVh: CRAFT_POSE_STEP_3.yVh },
            {
              yVh: CRAFT_POSE_STEP_3.yVh - 100,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: spaceRef.current,
                start: "top bottom",
                end: "top top",
                scrub: true,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: spaceRef.current,
          start: "top 64px",
          end: "bottom top",
          onEnter: () => {
            onThemeChangeRef.current?.("light");
          },
          onLeaveBack: () => {
            onThemeChangeRef.current?.("stone");
          },
        });

        ScrollTrigger.create({
          trigger: spaceRef.current,
          start: "top 40%",
          end: "bottom top",
          invalidateOnRefresh: true,
          onEnter: () => {
            cupStateRef.current.isStopped = true;
            setIsCupStopped(true);
          },
          onEnterBack: () => {
            cupStateRef.current.isStopped = true;
            setIsCupStopped(true);
          },
          onLeaveBack: () => {
            cupStateRef.current.isStopped = false;
            setIsCupStopped(false);
          },
        });
      }
    });

    let safetyRafId = 0;
    const syncScrollSafety = () => {
      const spaceEl = spaceRef.current;
      if (!spaceEl) return;
      const shouldStop = spaceEl.getBoundingClientRect().top <= window.innerHeight * 0.4;
      if (cupStateRef.current.isStopped !== shouldStop) {
        cupStateRef.current.isStopped = shouldStop;
        setIsCupStopped(shouldStop);
      }
    };
    const handleScrollSafety = () => {
      if (safetyRafId !== 0) return;
      safetyRafId = window.requestAnimationFrame(() => {
        safetyRafId = 0;
        syncScrollSafety();
      });
    };
    window.addEventListener("scroll", handleScrollSafety, { passive: true });
    syncScrollSafety();

    return () => {
      window.removeEventListener("scroll", handleScrollSafety);
      if (safetyRafId !== 0) {
        window.cancelAnimationFrame(safetyRafId);
        safetyRafId = 0;
      }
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
      <ChapterNav />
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
            className="md:sticky md:top-0"
          />
        </div>
        <IntroSection sectionRef={introRef} />
        <SignatureShowcase
          sectionRef={showcaseRef}
          activeIndex={activeVariantIndex}
          onSelectVariant={handleSelectVariant}
        />
        <CraftStorySection sectionRef={craftRef} />
        <SpaceSection sectionRef={spaceRef} />
      </main>
    </>
  );
}
