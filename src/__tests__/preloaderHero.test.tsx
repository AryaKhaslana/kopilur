import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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
});

describe("IntroSection", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders label, headline, and binds sectionRef", () => {
    const sectionRef = createRef<HTMLElement | null>();
    render(<IntroSection sectionRef={sectionRef} />);

    expect(screen.getByText("Tentang KOPILUR")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Seduhan jujur untuk hari yang panjang" })
    ).toBeInTheDocument();
    expect(sectionRef.current).not.toBeNull();
  });
});
