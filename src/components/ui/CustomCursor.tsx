import { useEffect, useRef, useState } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, select';
const TEXT_INPUT_SELECTOR =
  'input, textarea, [contenteditable="true"], [contenteditable=""]';
const RING_LERP = 0.22;

function canUseCustomCursor(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return (
    window.matchMedia(FINE_POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function isTerracottaSurface(element: Element | null): boolean {
  let current: Element | null = element;
  while (current && current !== document.body) {
    const bg = window.getComputedStyle(current).backgroundColor;
    if (
      bg === "rgb(185, 56, 44)" ||
      bg === "rgb(158, 44, 34)" ||
      bg === "rgb(132, 36, 27)"
    ) {
      return true;
    }
    if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
      return false;
    }
    current = current.parentElement;
  }
  return false;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(() => canUseCustomCursor());
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const fineMq = window.matchMedia(FINE_POINTER_QUERY);
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => {
      setEnabled(fineMq.matches && !motionMq.matches);
    };
    fineMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);
    return () => {
      fineMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return;

    document.documentElement.classList.add("has-custom-cursor");

    let rafId = 0;
    let scrollRafId = 0;
    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isTextInput = false;
    let isPressed = false;
    let isDark = true;
    let isOnTerracotta = false;
    let cursorLabel = "";
    let lastTarget: EventTarget | null = null;

    const applyVisualState = () => {
      const hidden = !isVisible || isTextInput;
      const hasLabel = Boolean(cursorLabel) && !hidden;

      dot.style.opacity = hidden || hasLabel ? "0" : "1";
      ring.style.opacity = hidden || hasLabel ? "0" : "1";
      labelEl.style.opacity = hasLabel ? "1" : "0";

      if (labelEl.textContent !== cursorLabel) {
        labelEl.textContent = cursorLabel;
      }

      if (isOnTerracotta) {
        labelEl.style.backgroundColor = "#fdfbf7";
        labelEl.style.color = "#9e2c22";
        labelEl.style.borderColor = "rgba(18, 17, 15, 0.16)";
        dot.style.backgroundColor = "#fdfbf7";
        dot.style.boxShadow = "0 0 0 1px rgba(18, 17, 15, 0.45)";
        ring.style.borderColor = "#fdfbf7";
        ring.style.backgroundColor = isHovering
          ? "rgba(253, 251, 247, 0.14)"
          : "transparent";
        ring.style.boxShadow = "0 0 0 1px rgba(18, 17, 15, 0.45)";
        return;
      }

      if (isDark) {
        labelEl.style.backgroundColor = "#efe9de";
        labelEl.style.color = "#12110f";
        labelEl.style.borderColor = "rgba(18, 17, 15, 0.12)";
      } else {
        labelEl.style.backgroundColor = "#1f1b16";
        labelEl.style.color = "#fdfbf7";
        labelEl.style.borderColor = "rgba(247, 244, 238, 0.18)";
      }

      if (isHovering) {
        dot.style.backgroundColor = "#b9382c";
        dot.style.boxShadow = isDark
          ? "0 0 0 1px rgba(239, 233, 222, 0.7)"
          : "0 0 0 1px rgba(247, 244, 238, 0.8)";
        ring.style.borderColor = "#b9382c";
        ring.style.backgroundColor = "rgba(185, 56, 44, 0.12)";
        ring.style.boxShadow = isDark
          ? "0 0 0 1px rgba(239, 233, 222, 0.55)"
          : "0 0 0 1px rgba(247, 244, 238, 0.65)";
        return;
      }

      dot.style.backgroundColor = isDark ? "#efe9de" : "#1f1b16";
      dot.style.boxShadow = isDark
        ? "0 0 0 1px rgba(18, 17, 15, 0.6)"
        : "0 0 0 1px rgba(247, 244, 238, 0.75)";
      ring.style.borderColor = isDark
        ? "rgba(239, 233, 222, 0.85)"
        : "rgba(31, 27, 22, 0.75)";
      ring.style.backgroundColor = "transparent";
      ring.style.boxShadow = isDark
        ? "0 0 0 1px rgba(18, 17, 15, 0.45)"
        : "0 0 0 1px rgba(247, 244, 238, 0.7)";
    };

    const stopTick = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const cancelScrollCheck = () => {
      if (scrollRafId !== 0) {
        window.cancelAnimationFrame(scrollRafId);
        scrollRafId = 0;
      }
    };

    const tick = () => {
      rafId = 0;
      if (!isVisible || document.hidden) return;

      ringX += (pointerX - ringX) * RING_LERP;
      ringY += (pointerY - ringY) * RING_LERP;

      const converged =
        Math.abs(pointerX - ringX) <= 0.1 && Math.abs(pointerY - ringY) <= 0.1;
      if (converged) {
        ringX = pointerX;
        ringY = pointerY;
      }

      const dotScale = isPressed ? 0.85 : 1;
      const ringBaseScale = isHovering ? 1.5 : 1;
      const ringScale = isPressed ? ringBaseScale * 0.85 : ringBaseScale;
      const labelScale = cursorLabel ? (isPressed ? 0.94 : 1) : 0.85;

      dot.style.transform = `translate3d(${pointerX - 4}px, ${pointerY - 4}px, 0) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX - 14}px, ${ringY - 14}px, 0) scale(${ringScale})`;
      labelEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${labelScale})`;

      if (!converged) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startTick = () => {
      if (rafId !== 0 || !isVisible || document.hidden) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const inspectTarget = (target: EventTarget | null) => {
      if (target === lastTarget) return;
      lastTarget = target;
      const el = target instanceof Element ? target : null;
      isTextInput = Boolean(el?.closest(TEXT_INPUT_SELECTOR));
      const interactiveEl = el?.closest(INTERACTIVE_SELECTOR) ?? null;
      isHovering = Boolean(interactiveEl);
      isDark = Boolean(el?.closest('[data-theme="dark"]'));
      isOnTerracotta = isTerracottaSurface(interactiveEl ?? el);
      const containerCursorEl = !interactiveEl ? el?.closest("[data-cursor]") : null;
      const rawLabel =
        interactiveEl?.getAttribute("data-cursor") ??
        containerCursorEl?.getAttribute("data-cursor") ??
        "";
      cursorLabel = isTextInput ? "" : rawLabel.trim();
      applyVisualState();
      startTick();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "") return;
      const wasHidden = !isVisible;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (wasHidden) {
        ringX = pointerX;
        ringY = pointerY;
        isVisible = true;
      }
      inspectTarget(event.target);
      if (wasHidden) {
        applyVisualState();
      }
      startTick();
    };

    const handlePointerDown = () => {
      isPressed = true;
      startTick();
    };

    const handlePointerUp = () => {
      isPressed = false;
      startTick();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      isPressed = false;
      stopTick();
      cancelScrollCheck();
      applyVisualState();
    };

    const handleScroll = () => {
      if (!isVisible || document.hidden || scrollRafId !== 0) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        if (!isVisible || document.hidden) return;
        const el = document.elementFromPoint(pointerX, pointerY);
        inspectTarget(el);
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopTick();
        cancelScrollCheck();
      } else if (isVisible) {
        startTick();
      }
    };

    applyVisualState();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", handleMouseLeave);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopTick();
      cancelScrollCheck();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", handleMouseLeave);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        data-testid="custom-cursor-ring"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] h-7 w-7 rounded-full border-[1.5px] opacity-0 transition-[opacity,background-color,border-color,box-shadow] duration-[160ms] ease-[var(--ease-kopilur)]"
      />
      <div
        ref={dotRef}
        data-testid="custom-cursor-dot"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] h-2 w-2 rounded-full opacity-0 transition-[opacity,background-color,box-shadow] duration-[160ms] ease-[var(--ease-kopilur)]"
      />
      <div
        ref={labelRef}
        data-testid="custom-cursor-label"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[200] rounded-full border px-3 py-1 text-[12px] leading-none font-medium tracking-[0.01em] whitespace-nowrap opacity-0 transition-[opacity,background-color,color,border-color] duration-[160ms] ease-[var(--ease-kopilur)]"
      />
    </>
  );
}
