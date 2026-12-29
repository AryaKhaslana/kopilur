import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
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
  scale: number;
  activeVariantIndex: number;
  isStopped: boolean;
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

  const fallbackImage = (
    <div className="flex h-full w-full items-center justify-center">
      <img
        src={variant.fallbackImage}
        alt={variant.name}
        width={320}
        height={320}
        className="h-auto max-h-[60vh] w-[min(72vw,320px)] object-contain"
      />
    </div>
  );

  return (
    <div
      aria-hidden={isStopped}
      className={`fixed inset-0 z-20 flex items-center justify-center pointer-events-none transition-opacity duration-[200ms] ease-[var(--ease-kopilur)] ${
        isStopped ? "opacity-0" : "opacity-100"
      }`}
    >
      {use3D ? (
        <CupErrorBoundary
          fallback={fallbackImage}
          onError={handleContextLost}
        >
          <div className="relative h-full w-full">
            {!isReady && (
              <div className="absolute inset-0">{fallbackImage}</div>
            )}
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
