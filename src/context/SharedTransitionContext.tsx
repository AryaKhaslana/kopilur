import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

export interface SharedTransitionPayload {
  slug: string;
  imageSrc: string;
  alt: string;
  accentColor: string;
  fromRect: { left: number; top: number; width: number; height: number };
  fromRadius?: number;
}

interface SharedTransitionContextValue {
  startTransition: (payload: SharedTransitionPayload, to: string) => void;
  completeTransition: (slug: string, targetEl: HTMLElement | null) => boolean;
}

const NOOP_CONTEXT: SharedTransitionContextValue = {
  startTransition: () => {},
  completeTransition: () => false,
};

const SharedTransitionContext =
  createContext<SharedTransitionContextValue>(NOOP_CONTEXT);

const SAFETY_TIMEOUT_MS = 650;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function SharedTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [active, setActive] = useState<SharedTransitionPayload | null>(null);

  const activeRef = useRef<SharedTransitionPayload | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const resetOverlay = useCallback(() => {
    clearTimer();
    tweenRef.current?.kill();
    tweenRef.current = null;
    if (targetRef.current) {
      targetRef.current.style.opacity = "";
      targetRef.current = null;
    }
    activeRef.current = null;
    setActive(null);
  }, [clearTimer]);

  useEffect(() => resetOverlay, [resetOverlay]);

  const startTransition = useCallback(
    (payload: SharedTransitionPayload, to: string) => {
      if (prefersReducedMotion()) {
        resetOverlay();
        navigate(to);
        return;
      }

      void import("../pages/MenuDetail");
      if (typeof Image !== "undefined") {
        const img = new Image();
        img.src = payload.imageSrc;
      }

      clearTimer();
      tweenRef.current?.kill();
      tweenRef.current = null;
      if (targetRef.current) {
        targetRef.current.style.opacity = "";
        targetRef.current = null;
      }

      activeRef.current = payload;
      setActive(payload);
      navigate(to);

      timerRef.current = window.setTimeout(() => {
        resetOverlay();
      }, SAFETY_TIMEOUT_MS);
    },
    [clearTimer, navigate, resetOverlay]
  );

  const completeTransition = useCallback(
    (slug: string, targetEl: HTMLElement | null): boolean => {
      const payload = activeRef.current;
      if (!payload || payload.slug !== slug) return false;

      clearTimer();
      const overlay = overlayRef.current;
      if (!targetEl || !overlay || prefersReducedMotion()) {
        resetOverlay();
        return false;
      }

      // Clear ref immediately so React StrictMode's second layout pass won't re-run.
      activeRef.current = null;
      targetRef.current = targetEl;
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      const targetRect = targetEl.getBoundingClientRect();
      targetEl.style.opacity = "0";

      tweenRef.current = gsap.to(overlay, {
        left: targetRect.left,
        top: targetRect.top,
        width: targetRect.width,
        height: targetRect.height,
        borderRadius: 16,
        duration: 0.46,
        ease: "power3.out",
        overwrite: "auto",
        onComplete: () => {
          targetEl.style.opacity = "";
          if (targetRef.current === targetEl) {
            targetRef.current = null;
          }
          tweenRef.current = gsap.to(overlay, {
            opacity: 0,
            duration: 0.14,
            ease: "power2.out",
            onComplete: () => {
              tweenRef.current = null;
              setActive(null);
            },
          });
        },
      });

      return true;
    },
    [clearTimer, resetOverlay]
  );

  const value = useMemo(
    () => ({ startTransition, completeTransition }),
    [startTransition, completeTransition]
  );

  return (
    <SharedTransitionContext.Provider value={value}>
      {children}
      {active && (
        <div
          ref={overlayRef}
          data-shared-overlay={active.slug}
          aria-hidden="true"
          style={{
            left: active.fromRect.left,
            top: active.fromRect.top,
            width: active.fromRect.width,
            height: active.fromRect.height,
            borderRadius: active.fromRadius ?? 12,
          }}
          className="pointer-events-none fixed z-[150] overflow-hidden bg-[var(--color-light-raised)]"
        >
          <img
            src={active.imageSrc}
            alt={active.alt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}
    </SharedTransitionContext.Provider>
  );
}

export function useSharedTransition(): SharedTransitionContextValue {
  return useContext(SharedTransitionContext);
}
