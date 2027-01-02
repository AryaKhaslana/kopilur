import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import gsap from "gsap";
import { CartProvider } from "../context/CartContext";
import {
  SharedTransitionProvider,
  useSharedTransition,
} from "../context/SharedTransitionContext";
import { SignatureShowcase } from "../components/home/SignatureShowcase";
import MenuDetail from "../pages/MenuDetail";

function mockMatchMedia(reducedMotion: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? reducedMotion : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

function Harness({ activeIndex = 0 }: { activeIndex?: number }) {
  return (
    <CartProvider>
      <SharedTransitionProvider>
        <Routes>
          <Route
            path="/"
            element={
              <SignatureShowcase
                activeIndex={activeIndex}
                onSelectVariant={() => {}}
              />
            }
          />
          <Route path="/menu/:slug" element={<MenuDetail />} />
        </Routes>
      </SharedTransitionProvider>
    </CartProvider>
  );
}

function TimeoutTrigger() {
  const { startTransition } = useSharedTransition();
  return (
    <button
      type="button"
      onClick={() =>
        startTransition(
          {
            slug: "kopi-susu-sedulur",
            imageSrc: "/images/menu/kopi-susu-sedulur.webp",
            alt: "Kopi Susu Sedulur",
            accentColor: "#B9382C",
            fromRect: { left: 100, top: 100, width: 240, height: 300 },
          },
          "/unmatched"
        )
      }
    >
      Mulai
    </button>
  );
}

describe("SharedTransition", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("skips overlay and navigates directly when prefers-reduced-motion is reduce", () => {
    mockMatchMedia(true);

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <Harness activeIndex={4} />
      </MemoryRouter>
    );

    const cta = screen.getByRole("link", { name: "Racik & pesan" });
    fireEvent.click(cta);

    expect(container.querySelector("[data-shared-overlay]")).toBeNull();
    expect(
      container.querySelector('[data-shared-media="black-mont"]')
    ).toBeInTheDocument();
  });

  it("mounts overlay on normal click, lands on target media, restores target opacity, and cleans up overlay", () => {
    mockMatchMedia(false);
    const callOrder: string[] = [];
    const scrollToSpy = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {
        callOrder.push("scrollTo");
      });
    const origGetRect = HTMLElement.prototype.getBoundingClientRect;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        if (this.dataset?.sharedMedia === "kopi-susu-sedulur") {
          callOrder.push("getBoundingClientRect");
        }
        return origGetRect.call(this);
      }
    );

    vi.spyOn(gsap, "to").mockImplementation((_target, vars) => {
      const onComplete = (vars as { onComplete?: () => void }).onComplete;
      if (typeof onComplete === "function") {
        onComplete();
      }
      return { kill: vi.fn() } as unknown as gsap.core.Tween;
    });

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <Harness activeIndex={0} />
      </MemoryRouter>
    );

    const cta = screen.getByRole("link", { name: "Racik & pesan" });
    fireEvent.click(cta);

    const target = container.querySelector<HTMLElement>(
      '[data-shared-media="kopi-susu-sedulur"]'
    );
    expect(target).toBeInTheDocument();
    expect(target?.style.opacity).toBe("");
    expect(container.querySelector("[data-shared-overlay]")).toBeNull();
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
    expect(callOrder.indexOf("scrollTo")).toBeGreaterThanOrEqual(0);
    expect(callOrder.indexOf("scrollTo")).toBeLessThan(
      callOrder.indexOf("getBoundingClientRect")
    );
    expect(gsap.to).toHaveBeenCalled();
  });

  it("does not preventDefault or mount overlay on modifier clicks", () => {
    mockMatchMedia(false);

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <Harness activeIndex={0} />
      </MemoryRouter>
    );

    const cta = screen.getByRole("link", { name: "Racik & pesan" });

    const ctrlEvent = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      button: 0,
      ctrlKey: true,
    });
    cta.dispatchEvent(ctrlEvent);
    expect(ctrlEvent.defaultPrevented).toBe(false);
    expect(container.querySelector("[data-shared-overlay]")).toBeNull();

    const metaEvent = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      button: 0,
      metaKey: true,
    });
    cta.dispatchEvent(metaEvent);
    expect(metaEvent.defaultPrevented).toBe(false);
    expect(container.querySelector("[data-shared-overlay]")).toBeNull();
  });

  it("cleans up stuck overlay after 650ms safety timeout if target never completes", () => {
    mockMatchMedia(false);

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <SharedTransitionProvider>
          <Routes>
            <Route path="/" element={<TimeoutTrigger />} />
            <Route path="/unmatched" element={<div>Halaman lain</div>} />
          </Routes>
        </SharedTransitionProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: "Mulai" }));
    expect(container.querySelector("[data-shared-overlay]")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(650);
    });
    expect(container.querySelector("[data-shared-overlay]")).toBeNull();
  });
});
