import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Preloader, shouldSkipPreloader } from "../components/home/Preloader";
import { HeroSection } from "../components/home/HeroSection";
import { IntroSection } from "../components/home/IntroSection";

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? matches : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("shouldSkipPreloader", () => {
  it("skips when reduced motion or session already seen", () => {
    expect(shouldSkipPreloader(true, false)).toBe(true);
    expect(shouldSkipPreloader(false, true)).toBe(true);
    expect(shouldSkipPreloader(false, false)).toBe(false);
  });
});

describe("Preloader", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it("renders null and calls onComplete immediately when prefers-reduced-motion is active", () => {
    mockMatchMedia(true);
    const onComplete = vi.fn();

    const { container } = render(<Preloader onComplete={onComplete} />);

    expect(container.firstChild).toBeNull();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("holds at 92% while ready is false and completes after ready turns true", () => {
    mockMatchMedia(false);
    vi.useFakeTimers();
    const onComplete = vi.fn();

    const { rerender } = render(
      <Preloader ready={false} onComplete={onComplete} />
    );

    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByText("092%")).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();

    rerender(<Preloader ready={true} onComplete={onComplete} />);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it("finishes via safe timeout (~1.8s) even if ready stays false", () => {
    mockMatchMedia(false);
    vi.useFakeTimers();
    const onComplete = vi.fn();

    render(<Preloader ready={false} onComplete={onComplete} />);

    act(() => {
      vi.advanceTimersByTime(2600);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });
});

describe("HeroSection", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders wordmark, tagline, Lihat menu link, Jelajahi suasana button, and static scroll hint", () => {
    const onExploreSpace = vi.fn();
    render(
      <MemoryRouter>
        <HeroSection onExploreSpace={onExploreSpace} />
      </MemoryRouter>
    );

    expect(screen.getByText("KOPILUR")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Kopi lokal hangat dari sudut jalan, siap diambil sebelum aktivitasmu mulai"
      )
    ).toBeInTheDocument();

    const menuLink = screen.getByRole("link", { name: "Lihat menu" });
    expect(menuLink).toHaveAttribute("href", "/menu");

    fireEvent.click(screen.getByRole("button", { name: "Jelajahi suasana" }));
    expect(onExploreSpace).toHaveBeenCalledTimes(1);

    const hint = screen.getByText("Scroll untuk jelajah");
    expect(hint).toBeInTheDocument();
    const hintContainer = hint.closest("div") ?? hint;
    expect(hintContainer.innerHTML).not.toMatch(/animate-bounce|animate-pulse/);
    expect(hintContainer.className).not.toMatch(/animate-bounce|animate-pulse/);

    const heroSection = screen.getByText("KOPILUR").closest("section");
    expect(heroSection?.className).toContain("md:min-h-[calc(100svh-4rem)]");
    expect(heroSection?.className).not.toContain("min-h-[100svh]");
  });

  it("supports revealed prop for fade and rise entrance after preloader", () => {
    const { rerender } = render(
      <MemoryRouter>
        <HeroSection onExploreSpace={vi.fn()} revealed={false} />
      </MemoryRouter>
    );

    const heading = screen.getByRole("heading", { name: "KOPILUR" });
    expect(heading.className).toContain("opacity-0");

    rerender(
      <MemoryRouter>
        <HeroSection onExploreSpace={vi.fn()} revealed={true} />
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: "KOPILUR" }).className).toContain(
      "opacity-100"
    );
  });
});

describe("IntroSection", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders label, headline, 3 facts, 2 highlights, /tentang link, gallery caption, and binds sectionRef", () => {
    const sectionRef = createRef<HTMLElement | null>();
    render(
      <MemoryRouter>
        <IntroSection sectionRef={sectionRef} />
      </MemoryRouter>
    );

    expect(screen.getByText("Tentang KOPILUR")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Seduhan jujur untuk hari yang panjang" })
    ).toBeInTheDocument();

    expect(screen.getByText("14")).toBeInTheDocument();
    expect(screen.getByText("Rp 12rb")).toBeInTheDocument();
    expect(screen.getByText("08.00-22.00")).toBeInTheDocument();

    expect(screen.getByText("Pesan lewat WhatsApp")).toBeInTheDocument();
    expect(screen.getByText("Ruang tenang untuk nugas")).toBeInTheDocument();

    const aboutLink = screen.getByRole("link", { name: /Kenali kedai kami/i });
    expect(aboutLink).toHaveAttribute("href", "/tentang");

    expect(
      screen.getByText("Kopi Susu Sedulur · Racikan signature")
    ).toBeInTheDocument();

    expect(sectionRef.current).not.toBeNull();
  });
});
