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
});
