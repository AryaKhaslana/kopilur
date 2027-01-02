import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "kopilur_preloader_seen";
const FILL_DURATION_MS = 900;
const MAX_WAIT_MS = 1800;
const FINISH_DURATION_MS = 180;
const EXIT_DURATION_MS = 400;

export function shouldSkipPreloader(
  prefersReducedMotion: boolean,
  sessionSeen: boolean
): boolean {
  return prefersReducedMotion || sessionSeen;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hasSeenInSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeenInSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Abaikan jika sessionStorage dibatasi browser.
  }
}

export function Preloader({
  onComplete,
  ready = true,
}: {
  onComplete: () => void;
  ready?: boolean;
}) {
  const [skip] = useState(() =>
    shouldSkipPreloader(getPrefersReducedMotion(), hasSeenInSession())
  );
  const [progress, setProgress] = useState(1);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(skip);

  const onCompleteRef = useRef(onComplete);
  const readyRef = useRef(ready);
  const completedRef = useRef(false);
  onCompleteRef.current = onComplete;
  readyRef.current = ready;

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    if (skip) {
      finish();
      return;
    }

    let rafId = 0;
    let exitTimerId: number | null = null;
    let finishingStart: number | null = null;
    let finishFrom = 92;
    let lastProgress = 1;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      if (finishingStart === null) {
        const ratio = Math.min(elapsed / FILL_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - ratio, 3);
        const nextValue = Math.max(1, Math.min(92, Math.round(1 + eased * 91)));
        if (nextValue !== lastProgress) {
          lastProgress = nextValue;
          setProgress(nextValue);
        }

        // Tahan di ~92% sampai aset 3D siap atau batas waktu aman 1.8 detik tercapai.
        if (ratio >= 1 && (readyRef.current || elapsed >= MAX_WAIT_MS)) {
          finishingStart = now;
          finishFrom = nextValue;
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const finishRatio = Math.min((now - finishingStart) / FINISH_DURATION_MS, 1);
      const nextValue = Math.round(finishFrom + finishRatio * (100 - finishFrom));
      if (nextValue !== lastProgress) {
        lastProgress = nextValue;
        setProgress(nextValue);
      }

      if (finishRatio < 1) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      markSeenInSession();
      setIsExiting(true);
      exitTimerId = window.setTimeout(() => {
        setIsDone(true);
        finish();
      }, EXIT_DURATION_MS);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimerId !== null) {
        window.clearTimeout(exitTimerId);
      }
    };
  }, [skip]);

  if (isDone) return null;

  const counterText = `${String(progress).padStart(3, "0")}%`;
  const stageCaption =
    progress < 45
      ? "Menyiapkan seduhan..."
      : progress < 92
        ? "Menata cangkir..."
        : "Siap dinikmati";

  return (
    <div
      role="status"
      aria-label="Memuat KOPILUR"
      className="fixed inset-0 z-[100] flex h-[100svh] items-center justify-center overflow-hidden bg-[var(--color-dark-deepest)] transition-[clip-path,opacity] duration-[400ms] ease-[var(--ease-kopilur)]"
      style={{
        clipPath: isExiting ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)",
        pointerEvents: isExiting ? "none" : "auto",
      }}
    >
      <div className="relative select-none px-4">
        <span
          className="font-display block text-[clamp(3.25rem,14vw,11rem)] leading-none font-medium tracking-[-0.03em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(239, 233, 222, 0.24)" }}
        >
          KOPILUR
        </span>
        <span
          aria-hidden="true"
          className="font-display absolute inset-0 block px-4 text-[clamp(3.25rem,14vw,11rem)] leading-none font-medium tracking-[-0.03em] text-[var(--color-dark-text)]"
          style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
        >
          KOPILUR
        </span>
      </div>

      <span className="absolute bottom-6 left-4 text-[13px] font-normal tracking-[0.01em] text-[var(--color-dark-text-secondary)] sm:bottom-8 sm:left-8">
        {stageCaption}
      </span>

      <span className="font-display tabular-nums absolute right-4 bottom-5 text-[clamp(2.5rem,7.2vw,5.5rem)] leading-[0.88] font-normal tracking-[-0.03em] text-[var(--color-dark-text)] sm:right-8 sm:bottom-7">
        {counterText}
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[rgba(239,233,222,0.08)]"
      >
        <div
          className="h-full w-full origin-left bg-[var(--color-terracotta-ink-dark)]"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </div>
  );
}
