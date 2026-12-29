import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.hoisted(() => {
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
import { SPACE_PHOTOS } from "../data/spacePhotos";
import { SpaceSection } from "../components/home/SpaceSection";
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
