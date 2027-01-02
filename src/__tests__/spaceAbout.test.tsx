import "@testing-library/jest-dom/vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.hoisted(() => {
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

import { LenisProvider } from "../context/LenisContext";
import { CartProvider } from "../context/CartContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SPACE_PHOTOS } from "../data/spacePhotos";
import { SpaceSection } from "../components/home/SpaceSection";
import { CraftStorySection } from "../components/home/CraftStorySection";
import { About } from "../pages/About";
import { Home } from "../pages/Home";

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

describe("SPACE_PHOTOS", () => {
  it("contains 12 photos spanning all 4 frame shapes, all 3 corners, and non-empty alt text", () => {
    expect(SPACE_PHOTOS).toHaveLength(12);

    const shapes = new Set(SPACE_PHOTOS.map((photo) => photo.shape));
    expect(shapes).toEqual(
      new Set(["rect", "rounded-vertical", "oval", "circle"])
    );

    const corners = new Set(SPACE_PHOTOS.map((photo) => photo.corner));
    expect(corners).toEqual(
      new Set(["Teras depan", "Depan bar", "Ruang duduk"])
    );

    for (const photo of SPACE_PHOTOS) {
      expect(photo.alt.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("SpaceSection", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders #ruang-kami copy, closing CTA band, and zero figcaption elements", () => {
    mockMatchMedia(true);
    const { container } = render(
      <MemoryRouter>
        <CartProvider>
          <SpaceSection />
        </CartProvider>
      </MemoryRouter>
    );

    const section = container.querySelector("#ruang-kami");
    expect(section).not.toBeNull();
    expect(screen.getByText("Ruang kami")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Di sudut jalan, dekat sedulur" })
    ).toBeInTheDocument();
    expect(screen.getByText("Buka setiap hari 08.00-22.00")).toBeInTheDocument();

    const menuLink = screen.getByRole("link", { name: "Lihat semua menu" });
    expect(menuLink).toHaveAttribute("href", "/menu");

    expect(container.querySelectorAll("figcaption")).toHaveLength(0);
  });
});

describe("Home assembly", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it("renders Hero, Intro, SignatureShowcase, and SpaceSection #ruang-kami without error", () => {
    mockMatchMedia(true);
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const onThemeChange = vi.fn();

    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <LenisProvider>
          <CartProvider>
            <Home onThemeChange={onThemeChange} />
          </CartProvider>
        </LenisProvider>
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "KOPILUR" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Seduhan jujur untuk hari yang panjang",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Menu signature")).toBeInTheDocument();
    expect(container.querySelector("#ruang-kami")).not.toBeNull();
  });

  it("renders #beranda-alur in Warm Stone theme with dark-to-stone top curve and stone-to-light bottom curve", () => {
    mockMatchMedia(true);
    const { container } = render(
      <MemoryRouter>
        <CraftStorySection />
      </MemoryRouter>
    );

    const section = container.querySelector("#beranda-alur");
    expect(section).not.toBeNull();
    expect(section).not.toHaveAttribute("data-theme", "dark");
    expect(section?.className).toContain("bg-[var(--color-stone-page)]");
    expect(section?.className).toContain("text-[var(--color-light-text)]");

    const svgs = section?.querySelectorAll("svg") ?? [];
    expect(svgs).toHaveLength(2);
    expect(svgs[0].parentElement?.className).toContain(
      "bg-[var(--color-dark-deepest)]"
    );
    expect(svgs[0].getAttribute("class")).toContain(
      "fill-[var(--color-stone-page)]"
    );
    expect(svgs[1].getAttribute("class")).toContain(
      "fill-[var(--color-light-page)]"
    );
    expect(section?.innerHTML).not.toContain("239,233,222");
    expect(section?.innerHTML).not.toContain("--color-dark-text");
    expect(section?.innerHTML).not.toContain("--color-light-text-secondary");
    expect(section?.innerHTML).not.toContain("--color-light-text-muted");
  });

  it("flips Navbar theme to stone at #beranda-alur, light at #ruang-kami, and back on leaveBack", () => {
    mockMatchMedia(true);
    window.sessionStorage.setItem("kopilur_preloader_seen", "1");
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const onThemeChange = vi.fn();
    const createSpy = vi.spyOn(ScrollTrigger, "create");

    render(
      <MemoryRouter initialEntries={["/"]}>
        <LenisProvider>
          <CartProvider>
            <Home onThemeChange={onThemeChange} />
          </CartProvider>
        </LenisProvider>
      </MemoryRouter>
    );

    const craftThemeConfig = createSpy.mock.calls
      .map(([cfg]) => cfg as ScrollTrigger.Vars)
      .find(
        (cfg) =>
          (cfg.trigger as Element | undefined)?.id === "beranda-alur" &&
          cfg.start === "top 64px" &&
          cfg.end === "bottom top"
      );
    expect(craftThemeConfig).toBeDefined();

    onThemeChange.mockClear();
    act(() => {
      craftThemeConfig?.onEnter?.({} as ScrollTrigger);
    });
    expect(onThemeChange).toHaveBeenLastCalledWith("stone");

    act(() => {
      craftThemeConfig?.onLeaveBack?.({} as ScrollTrigger);
    });
    expect(onThemeChange).toHaveBeenLastCalledWith("dark");

    const spaceThemeConfig = createSpy.mock.calls
      .map(([cfg]) => cfg as ScrollTrigger.Vars)
      .find(
        (cfg) =>
          (cfg.trigger as Element | undefined)?.id === "ruang-kami" &&
          cfg.start === "top 64px"
      );
    expect(spaceThemeConfig).toBeDefined();

    onThemeChange.mockClear();
    act(() => {
      spaceThemeConfig?.onEnter?.({} as ScrollTrigger);
    });
    expect(onThemeChange).toHaveBeenLastCalledWith("light");

    act(() => {
      spaceThemeConfig?.onLeaveBack?.({} as ScrollTrigger);
    });
    expect(onThemeChange).toHaveBeenLastCalledWith("stone");
  });

  it("configures non-overlapping scrub ScrollTriggers without overwrite:auto and locks SHOWCASE_POSE on reverse", () => {
    mockMatchMedia(false);
    window.sessionStorage.setItem("kopilur_preloader_seen", "1");
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const fromToSpy = vi.spyOn(gsap, "fromTo");
    const tlFromToSpy = vi.spyOn(gsap.core.Timeline.prototype, "fromTo");
    const createSpy = vi.spyOn(ScrollTrigger, "create");

    render(
      <MemoryRouter initialEntries={["/"]}>
        <LenisProvider>
          <CartProvider>
            <Home onThemeChange={vi.fn()} />
          </CartProvider>
        </LenisProvider>
      </MemoryRouter>
    );

    const scrubFromToCalls = fromToSpy.mock.calls.filter(
      ([, , toVars]) => Boolean((toVars as Record<string, unknown>)?.scrollTrigger)
    );
    expect(scrubFromToCalls.length).toBeGreaterThanOrEqual(3);

    for (const [, , toVars] of scrubFromToCalls) {
      expect((toVars as Record<string, unknown>).overwrite).not.toBe("auto");
    }

    const showcaseEntrance = scrubFromToCalls.find(
      ([, , toVars]) => (toVars as Record<string, unknown>).lineupMix === 1
    );
    expect(showcaseEntrance).toBeDefined();
    expect(
      (showcaseEntrance?.[1] as unknown as Record<string, unknown>).othersExit
    ).toBe(0);
    expect(
      (showcaseEntrance?.[2] as unknown as Record<string, unknown>).othersExit
    ).toBe(0);
    const showcaseSt = (showcaseEntrance?.[2] as { scrollTrigger?: Record<string, unknown> })
      ?.scrollTrigger;
    expect(showcaseSt?.start).toBe("top 75%");
    expect(showcaseSt?.end).toBe("top 15%");

    const beat0EnterCall = tlFromToSpy.mock.calls.find(
      ([, fromVars, toVars]) =>
        (fromVars as unknown as Record<string, unknown>)?.lineupMix === 1 &&
        (toVars as unknown as Record<string, unknown>)?.lineupMix === 0
    );
    expect(beat0EnterCall).toBeDefined();
    expect(
      (beat0EnterCall?.[1] as unknown as Record<string, unknown>).othersExit
    ).toBe(0);
    expect(
      (beat0EnterCall?.[2] as unknown as Record<string, unknown>).othersExit
    ).toBe(1);

    const spaceDocking = scrubFromToCalls.find(([, , toVars]) => {
      const st = (toVars as { scrollTrigger?: { trigger?: Element } })
        ?.scrollTrigger;
      return st?.trigger?.id === "ruang-kami";
    });
    expect(spaceDocking).toBeDefined();
    const spaceToVars = spaceDocking?.[2] as Record<string, unknown>;
    expect(spaceToVars.yVh).toBeDefined();
    expect(spaceToVars.xPercent).toBeUndefined();
    expect(spaceToVars.lineupMix).toBeUndefined();
    expect(spaceToVars.othersExit).toBeUndefined();

    // Simulate drifting to craft pose then scrolling back into SignatureShowcase
    const cupState = showcaseEntrance?.[0] as Record<string, number | boolean>;
    cupState.xPercent = 25;
    cupState.yVh = -16;
    cupState.lineupMix = 0;
    cupState.othersExit = 1;

    const showcaseTrackerConfig = createSpy.mock.calls
      .map(([cfg]) => cfg as ScrollTrigger.Vars)
      .find(
        (cfg) =>
          cfg.trigger === showcaseSt?.trigger &&
          cfg.start === "top top" &&
          cfg.end === "bottom bottom"
      );
    expect(showcaseTrackerConfig).toBeDefined();

    act(() => {
      showcaseTrackerConfig?.onEnterBack?.({} as ScrollTrigger);
    });
    expect(cupState.xPercent).toBe(0);
    expect(cupState.yVh).toBe(0);
    expect(cupState.lineupMix).toBe(1);
    expect(cupState.othersExit).toBe(0);
    expect(cupState.scale).toBe(1);
  });
});

describe("About", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders opening heading, 3 corners without legacy labels, safe Maps and WhatsApp links, and facilities", () => {
    const { container } = render(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        name: "Kedai kecil untuk jeda di antara jadwalmu",
      })
    ).toBeInTheDocument();

    expect(screen.getByText("Teras depan")).toBeInTheDocument();
    expect(screen.getByText("Depan bar")).toBeInTheDocument();
    expect(screen.getByText("Ruang duduk")).toBeInTheDocument();
    expect(container.textContent).not.toContain("01 //");
    expect(container.textContent).not.toContain("02 //");

    const mapsLink = screen.getByRole("link", { name: "Buka di Maps" });
    expect(mapsLink.getAttribute("href")).toMatch(/^https:\/\//);
    expect(mapsLink).toHaveAttribute("rel", "noopener noreferrer");

    const waLink = screen.getByRole("link", { name: "Hubungi lewat WhatsApp" });
    expect(waLink.getAttribute("href")).toMatch(/^https:\/\/wa\.me\//);
    expect(waLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByText("Fasilitas kedai")).toBeInTheDocument();
    expect(container.textContent).not.toContain("ITC 9.0");
  });
});
