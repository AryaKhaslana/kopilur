import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { shouldUse3D } from "../lib/webgl";
import { CupErrorBoundary } from "../components/home/CupErrorBoundary";
import { CupStage, type CupTransformState } from "../components/home/CupStage";

function makeStateRef() {
  const ref = createRef<CupTransformState>() as { current: CupTransformState };
  ref.current = {
    xPercent: 0,
    yVh: 0,
    rotX: 0,
    rotY: 0,
    scale: 1,
    activeVariantIndex: 0,
    isStopped: false,
  };
  return ref;
}

function ThrowingChild(): never {
  throw new Error("WebGL boom");
}

describe("shouldUse3D", () => {
  it("returns false when viewportWidth < 768, reduced motion, no WebGL, or contextLost", () => {
    expect(
      shouldUse3D({
        viewportWidth: 767,
        prefersReducedMotion: false,
        webglSupported: true,
        contextLost: false,
      })
    ).toBe(false);

    expect(
      shouldUse3D({
        viewportWidth: 1280,
        prefersReducedMotion: true,
        webglSupported: true,
        contextLost: false,
      })
    ).toBe(false);

    expect(
      shouldUse3D({
        viewportWidth: 1280,
        prefersReducedMotion: false,
        webglSupported: false,
        contextLost: false,
      })
    ).toBe(false);

    expect(
      shouldUse3D({
        viewportWidth: 1280,
        prefersReducedMotion: false,
        webglSupported: true,
        contextLost: true,
      })
    ).toBe(false);
  });

  it("returns true only on desktop width with motion allowed, WebGL supported, and no context loss", () => {
    expect(
      shouldUse3D({
        viewportWidth: 768,
        prefersReducedMotion: false,
        webglSupported: true,
        contextLost: false,
      })
    ).toBe(true);

    expect(
      shouldUse3D({
        viewportWidth: 1440,
        prefersReducedMotion: false,
        webglSupported: true,
      })
    ).toBe(true);
  });
});

describe("CupStage fallback and unpin", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders 2D fallback image without canvas when shouldUse3D is false and marks pointer-events-none when stopped", () => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 390,
    });

    const ref = makeStateRef();
    const { container, rerender } = render(
      <CupStage stateRef={ref} activeVariantIndex={0} isStopped={false} />
    );

    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "/images/menu/kopi-susu-sedulur.webp");
    expect(container.querySelector("canvas")).toBeNull();

    rerender(<CupStage stateRef={ref} activeVariantIndex={0} isStopped={true} />);
    const stage = container.firstElementChild as HTMLElement;
    expect(stage.className).toContain("pointer-events-none");
  });
});

describe("CupErrorBoundary", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("catches thrown child error and renders fallback without crashing", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const onError = vi.fn();

    render(
      <CupErrorBoundary fallback={<div>2D Fallback</div>} onError={onError}>
        <ThrowingChild />
      </CupErrorBoundary>
    );

    expect(screen.getByText("2D Fallback")).toBeInTheDocument();
    expect(onError).toHaveBeenCalledTimes(1);
    consoleSpy.mockRestore();
  });
});
