import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { SIGNATURE_VARIANTS } from "../../data/signatureModels";
import { detectWebGL, shouldUse3D } from "../../lib/webgl";
import { CupErrorBoundary } from "./CupErrorBoundary";

const LazyHeroCup3D = lazy(() => import("./HeroCup3D"));

export interface CupTransformState {
  xPercent: number;
  yVh: number;
  rotX: number;
  rotY: number;
  rotZ?: number;
  scale: number;
  activeVariantIndex: number;
  isStopped: boolean;
  lineupMix?: number;
  lineupProgress?: number;
  explodeMix?: number;
  othersExit?: number;
}

export interface CupStageProps {
  stateRef: MutableRefObject<CupTransformState>;
  activeVariantIndex: number;
  isStopped: boolean;
  onReady?: () => void;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CupStage({
  stateRef,
  activeVariantIndex,
  isStopped,
  onReady,
}: CupStageProps) {
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === "undefined" ? 1280 : window.innerWidth
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    getPrefersReducedMotion()
  );
  const [webglSupported] = useState(() => detectWebGL());
  const [contextLost, setContextLost] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const fallbackReadyFiredRef = useRef(false);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
    setIsReady(false);
  }, []);

  const handleReady = useCallback(() => {
    setIsReady(true);
    onReady?.();
  }, [onReady]);

  const safeIndex = Math.min(
    Math.max(activeVariantIndex, 0),
    SIGNATURE_VARIANTS.length - 1
  );
  const variant = SIGNATURE_VARIANTS[safeIndex];

  const use3D = shouldUse3D({
    viewportWidth,
    prefersReducedMotion,
    webglSupported,
    contextLost,
  });

  useEffect(() => {
    if (use3D) {
      fallbackReadyFiredRef.current = false;
      return;
    }
    if (!fallbackReadyFiredRef.current) {
      fallbackReadyFiredRef.current = true;
      onReady?.();
    }
  }, [use3D, onReady]);

  const fallbackImage = (
    <div className="hidden h-full w-full items-center justify-center md:flex">
      <div className="aspect-[4/5] w-[min(28vw,280px)] overflow-hidden rounded-[16px] bg-[var(--color-light-raised)]">
        <img
          src={variant.fallbackImage}
          alt={variant.name}
          width={320}
          height={400}
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  );

  return (
    <div
      aria-hidden={isStopped}
      className={`fixed inset-0 z-20 hidden items-center justify-center pointer-events-none transition-opacity duration-[200ms] ease-[var(--ease-kopilur)] md:flex ${
        isStopped ? "opacity-0" : "opacity-100"
      }`}
    >
      {use3D ? (
        <CupErrorBoundary
          fallback={fallbackImage}
          onError={handleContextLost}
        >
          <div
            className={`relative h-full w-full transition-opacity duration-[400ms] ease-[var(--ease-kopilur)] ${
              isReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <Suspense fallback={null}>
              <LazyHeroCup3D
                stateRef={stateRef}
                activeVariantIndex={safeIndex}
                isStopped={isStopped}
                onReady={handleReady}
                onContextLost={handleContextLost}
              />
            </Suspense>
          </div>
        </CupErrorBoundary>
      ) : (
        fallbackImage
      )}
    </div>
  );
}
