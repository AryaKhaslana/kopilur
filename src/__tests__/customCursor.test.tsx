import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CustomCursor } from "../components/ui/CustomCursor";

function mockMatchMedia({
  finePointer,
  reducedMotion,
}: {
  finePointer: boolean;
  reducedMotion: boolean;
}) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion")
        ? reducedMotion
        : query.includes("pointer: fine")
          ? finePointer
          : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("CustomCursor", () => {
  afterEach(() => {
    cleanup();
    document.documentElement.classList.remove("has-custom-cursor");
    vi.restoreAllMocks();
  });

  it("returns null and keeps native cursor on coarse pointer devices", () => {
    mockMatchMedia({ finePointer: false, reducedMotion: false });
    const { container } = render(<CustomCursor />);

    expect(container.firstChild).toBeNull();
    expect(
      document.documentElement.classList.contains("has-custom-cursor")
    ).toBe(false);
  });

  it("returns null when prefers-reduced-motion is active", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: true });
    const { container } = render(<CustomCursor />);

    expect(container.firstChild).toBeNull();
    expect(
      document.documentElement.classList.contains("has-custom-cursor")
    ).toBe(false);
  });

  it("renders dot and ring with pointer-events-none on fine pointer desktop and cleans up html class", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    const { getByTestId, unmount } = render(<CustomCursor />);

    const dot = getByTestId("custom-cursor-dot");
    const ring = getByTestId("custom-cursor-ring");

    expect(dot.className).toContain("pointer-events-none");
    expect(dot.className).toContain("fixed");
    expect(ring.className).toContain("pointer-events-none");
    expect(ring.className).toContain("fixed");
    expect(
      document.documentElement.classList.contains("has-custom-cursor")
    ).toBe(true);

    unmount();
    expect(
      document.documentElement.classList.contains("has-custom-cursor")
    ).toBe(false);
  });

  it("switches to cream contrast over active terracotta buttons (#84241b)", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    const { getByTestId, getByRole } = render(
      <>
        <button
          type="button"
          style={{ backgroundColor: "rgb(132, 36, 27)" }}
        >
          Pesan
        </button>
        <CustomCursor />
      </>
    );

    const btn = getByRole("button", { name: "Pesan" });
    fireEvent.pointerMove(btn, {
      clientX: 40,
      clientY: 40,
      pointerType: "mouse",
    });

    expect(getByTestId("custom-cursor-dot").style.backgroundColor).toBe(
      "rgb(253, 251, 247)"
    );
  });

  it("shows contextual label over data-cursor interactive elements and hides dot/ring", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    const { getByTestId, getByRole } = render(
      <>
        <a href="/menu/kopi-susu-sedulur" data-cursor="Lihat">
          <img alt="Kopi" src="/images/menu/kopi-susu-sedulur.webp" />
        </a>
        <CustomCursor />
      </>
    );

    const img = getByRole("img", { name: "Kopi" });
    fireEvent.pointerMove(img, {
      clientX: 60,
      clientY: 60,
      pointerType: "mouse",
    });

    const label = getByTestId("custom-cursor-label");
    expect(label.textContent).toBe("Lihat");
    expect(label.style.opacity).toBe("1");
    expect(getByTestId("custom-cursor-dot").style.opacity).toBe("0");
    expect(getByTestId("custom-cursor-ring").style.opacity).toBe("0");
  });

  it("shows container data-cursor label on open areas but not on nested buttons", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    const { getByTestId, getByRole } = render(
      <>
        <section data-testid="stage" data-theme="dark" data-cursor="Putar">
          <button type="button">Racik</button>
        </section>
        <CustomCursor />
      </>
    );

    fireEvent.pointerMove(getByTestId("stage"), {
      clientX: 80,
      clientY: 80,
      pointerType: "mouse",
    });
    expect(getByTestId("custom-cursor-label").textContent).toBe("Putar");
    expect(getByTestId("custom-cursor-label").style.opacity).toBe("1");

    fireEvent.pointerMove(getByRole("button", { name: "Racik" }), {
      clientX: 90,
      clientY: 90,
      pointerType: "mouse",
    });
    expect(getByTestId("custom-cursor-label").style.opacity).toBe("0");
    expect(getByTestId("custom-cursor-ring").style.opacity).toBe("1");
  });

  it("sleeps rAF loop when idle and applies scale transform on pointerdown/pointerup while stationary", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    let nextId = 1;
    const rafQueue = new Map<number, FrameRequestCallback>();
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = nextId++;
      rafQueue.set(id, cb);
      return id;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
      rafQueue.delete(id);
    });

    const flushFrame = () => {
      const batch = Array.from(rafQueue.entries());
      rafQueue.clear();
      for (const [, cb] of batch) cb(16);
    };

    const { getByTestId } = render(<CustomCursor />);
    const dot = getByTestId("custom-cursor-dot");
    const ring = getByTestId("custom-cursor-ring");

    // Tidak menjalankan rAF saat kursor belum terlihat
    expect(rafQueue.size).toBe(0);

    fireEvent.pointerMove(document.body, {
      clientX: 100,
      clientY: 100,
      pointerType: "mouse",
    });
    expect(rafQueue.size).toBe(1);
    flushFrame();
    expect(dot.style.transform).toContain("translate3d(96px, 96px, 0) scale(1)");
    expect(rafQueue.size).toBe(0);

    // Gerak jauh: lerp hingga konvergen lalu berhenti otomatis
    fireEvent.pointerMove(document.body, {
      clientX: 200,
      clientY: 100,
      pointerType: "mouse",
    });
    expect(rafQueue.size).toBe(1);
    let frames = 0;
    while (rafQueue.size > 0 && frames < 100) {
      flushFrame();
      frames += 1;
    }
    expect(frames).toBeGreaterThan(1);
    expect(frames).toBeLessThan(100);
    expect(rafQueue.size).toBe(0);
    expect(ring.style.transform).toBe("translate3d(186px, 86px, 0) scale(1)");

    // Klik saat diam: update scale ke DOM lalu tidur lagi
    fireEvent.pointerDown(window);
    expect(rafQueue.size).toBe(1);
    flushFrame();
    expect(dot.style.transform).toContain("scale(0.85)");
    expect(rafQueue.size).toBe(0);

    fireEvent.pointerUp(window);
    expect(rafQueue.size).toBe(1);
    flushFrame();
    expect(dot.style.transform).toContain("scale(1)");
    expect(rafQueue.size).toBe(0);
  });

  it("stops rAF loop when tab is hidden and resumes on visibilitychange", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    let nextId = 1;
    const rafQueue = new Map<number, FrameRequestCallback>();
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = nextId++;
      rafQueue.set(id, cb);
      return id;
    });
    const cancelSpy = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation((id) => {
        rafQueue.delete(id);
      });

    const hiddenDesc = Object.getOwnPropertyDescriptor(document, "hidden");
    const setHidden = (value: boolean) => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get: () => value,
      });
    };

    try {
      setHidden(false);
      render(<CustomCursor />);

      fireEvent.pointerMove(document.body, {
        clientX: 100,
        clientY: 100,
        pointerType: "mouse",
      });
      fireEvent.pointerMove(document.body, {
        clientX: 260,
        clientY: 100,
        pointerType: "mouse",
      });
      expect(rafQueue.size).toBe(1);

      setHidden(true);
      document.dispatchEvent(new Event("visibilitychange"));
      expect(cancelSpy).toHaveBeenCalled();
      expect(rafQueue.size).toBe(0);

      setHidden(false);
      document.dispatchEvent(new Event("visibilitychange"));
      expect(rafQueue.size).toBe(1);
    } finally {
      if (hiddenDesc) {
        Object.defineProperty(document, "hidden", hiddenDesc);
      } else {
        delete (document as unknown as Record<string, unknown>).hidden;
      }
    }
  });

  it("coalesces multiple scroll events into one elementFromPoint call per frame", () => {
    mockMatchMedia({ finePointer: true, reducedMotion: false });
    let nextId = 1;
    const rafQueue = new Map<number, FrameRequestCallback>();
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = nextId++;
      rafQueue.set(id, cb);
      return id;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
      rafQueue.delete(id);
    });

    const { getByRole } = render(
      <>
        <button type="button">Menu</button>
        <CustomCursor />
      </>
    );
    const btn = getByRole("button", { name: "Menu" });

    const origElementFromPoint = document.elementFromPoint;
    const elementFromPointMock = vi.fn().mockReturnValue(btn);
    Object.defineProperty(document, "elementFromPoint", {
      configurable: true,
      writable: true,
      value: elementFromPointMock,
    });

    try {
      fireEvent.pointerMove(document.body, {
        clientX: 50,
        clientY: 50,
        pointerType: "mouse",
      });
      // Kosongkan tick awal
      const initial = Array.from(rafQueue.entries());
      rafQueue.clear();
      for (const [, cb] of initial) cb(16);

      for (let i = 0; i < 5; i += 1) {
        window.dispatchEvent(new Event("scroll"));
      }
      expect(elementFromPointMock).not.toHaveBeenCalled();
      expect(rafQueue.size).toBe(1);

      const batch = Array.from(rafQueue.entries());
      rafQueue.clear();
      for (const [, cb] of batch) cb(32);

      expect(elementFromPointMock).toHaveBeenCalledTimes(1);
      expect(elementFromPointMock).toHaveBeenCalledWith(50, 50);
    } finally {
      if (origElementFromPoint) {
        Object.defineProperty(document, "elementFromPoint", {
          configurable: true,
          writable: true,
          value: origElementFromPoint,
        });
      } else {
        delete (document as unknown as Record<string, unknown>).elementFromPoint;
      }
    }
  });
});
