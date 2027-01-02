import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider, useCart } from "../context/CartContext";
import { Navbar, resolveNavbarTheme } from "../components/layout/Navbar";
import { CartDrawer } from "../components/layout/CartDrawer";
import { NotFound } from "../pages/NotFound";

const mockStopScroll = vi.fn();
const mockStartScroll = vi.fn();
const mockScrollTo = vi.fn();

vi.mock("../context/LenisContext", () => ({
  useLenisControl: () => ({
    stopScroll: mockStopScroll,
    startScroll: mockStartScroll,
    scrollTo: mockScrollTo,
  }),
}));

function CartTrigger() {
  const { openCart } = useCart();
  return (
    <button type="button" onClick={openCart}>
      Buka
    </button>
  );
}

describe("resolveNavbarTheme", () => {
  it("resolves navbar surface theme based on pathname and homeTheme", () => {
    expect(resolveNavbarTheme("/menu", "dark")).toBe("light");
    expect(resolveNavbarTheme("/menu", "stone")).toBe("light");
    expect(resolveNavbarTheme("/tentang", "dark")).toBe("light");
    expect(resolveNavbarTheme("/tidak-ada", "dark")).toBe("light");
    expect(resolveNavbarTheme("/", "dark")).toBe("dark");
    expect(resolveNavbarTheme("/", "stone")).toBe("stone");
    expect(resolveNavbarTheme("/", "light")).toBe("light");
  });
});

describe("Navbar", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders Tentang, Menu, Keranjang without header open-hours or legacy links", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <CartProvider>
          <Navbar homeTheme="dark" />
        </CartProvider>
      </MemoryRouter>
    );

    expect(screen.queryByText("Buka 08.00-22.00")).toBeNull();

    const tentangLinks = screen.getAllByRole("link", { name: "Tentang" });
    expect(tentangLinks.some((el) => el.getAttribute("href") === "/tentang")).toBe(true);

    const menuLinks = screen.getAllByRole("link", { name: "Menu" });
    expect(menuLinks.some((el) => el.getAttribute("href") === "/menu")).toBe(true);

    const cartLink = screen.getByRole("link", { name: /keranjang/i });
    expect(cartLink).toHaveAttribute("href", "/keranjang");

    const allHrefs = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(allHrefs).not.toContain("/katalog");
    expect(allHrefs).not.toContain("/racik");
  });
});

describe("CartDrawer Lenis integration", () => {
  beforeEach(() => {
    mockStopScroll.mockClear();
    mockStartScroll.mockClear();
    mockScrollTo.mockClear();
  });

  afterEach(() => {
    cleanup();
  });

  it("calls stopScroll when opened and startScroll when closed via Escape or close button", () => {
    render(
      <CartProvider>
        <CartTrigger />
        <CartDrawer />
      </CartProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Buka" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(mockStopScroll).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mockStartScroll).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Buka" }));
    expect(mockStopScroll).toHaveBeenCalledTimes(2);

    fireEvent.click(screen.getByRole("button", { name: "Tutup keranjang" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mockStartScroll).toHaveBeenCalledTimes(2);
  });

  it("restores focus to opener button when closed and traps Tab inside dialog", () => {
    render(
      <CartProvider>
        <CartTrigger />
        <CartDrawer />
      </CartProvider>
    );

    const trigger = screen.getByRole("button", { name: "Buka" });
    trigger.focus();
    fireEvent.click(trigger);

    const closeBtn = screen.getByRole("button", { name: "Tutup keranjang" });
    expect(closeBtn).toHaveFocus();

    // Only closeBtn is focusable when cart is empty, so Tab stays on it
    const tabEvent = new KeyboardEvent("keydown", {
      key: "Tab",
      bubbles: true,
      cancelable: true,
    });
    window.dispatchEvent(tabEvent);
    expect(tabEvent.defaultPrevented).toBe(true);
    expect(closeBtn).toHaveFocus();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(trigger).toHaveFocus();
  });
});

describe("NotFound", () => {
  afterEach(() => {
    cleanup();
  });

  it("sets 404 document title while mounted and restores previous title on unmount", () => {
    document.title = "KOPILUR | Kopi Sedulur";
    const { unmount } = render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );
    expect(document.title).toBe("404 · Halaman tidak ditemukan | KOPILUR");
    unmount();
    expect(document.title).toBe("KOPILUR | Kopi Sedulur");
  });
});
