import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { formatRupiah } from "../lib/format";
import { SIGNATURE_VARIANTS } from "../data/signatureModels";
import {
  SignatureShowcase,
  resolveVariantIndexFromProgress,
} from "../components/home/SignatureShowcase";

describe("resolveVariantIndexFromProgress", () => {
  it("maps scroll progress 0..1 across total variants and clamps out-of-range values", () => {
    expect(resolveVariantIndexFromProgress(0, 6)).toBe(0);
    expect(resolveVariantIndexFromProgress(0.5, 6)).toBe(3);
    expect(resolveVariantIndexFromProgress(1, 6)).toBe(5);
    expect(resolveVariantIndexFromProgress(-0.3, 6)).toBe(0);
    expect(resolveVariantIndexFromProgress(1.4, 6)).toBe(5);
  });
});

describe("SignatureShowcase", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders active variant counter, heading, formatted price, CTA link, and handles switcher clicks without rounded-full", () => {
    const onSelectVariant = vi.fn();

    render(
      <MemoryRouter>
        <SignatureShowcase activeIndex={4} onSelectVariant={onSelectVariant} />
      </MemoryRouter>
    );

    const counter = screen.getByText("5 / 6");
    expect(counter).toBeInTheDocument();
    expect(counter.className).toContain("tabular-nums");

    expect(
      screen.getByRole("heading", { name: "Black Mont" })
    ).toBeInTheDocument();
    expect(screen.getAllByText(formatRupiah(25000)).length).toBeGreaterThanOrEqual(
      1
    );

    const cta = screen.getByRole("link", { name: "Racik & pesan" });
    expect(cta).toHaveAttribute("href", "/menu/black-mont");

    const switcher = screen.getByRole("group", {
      name: "Pilih varian signature",
    });
    const switcherButtons = within(switcher).getAllByRole("button");
    expect(switcherButtons).toHaveLength(6);

    for (const button of switcherButtons) {
      expect(button.className).not.toContain("rounded-full");
    }

    fireEvent.click(within(switcher).getByRole("button", { name: "Americano" }));
    expect(onSelectVariant).toHaveBeenCalledTimes(1);
    expect(onSelectVariant).toHaveBeenCalledWith(1);
  });

  it("does not render tasting notes behind the cup or shortNote under the heading", () => {
    const activeVariant = SIGNATURE_VARIANTS[4];
    const joinedNotes = activeVariant.tastingNotes.slice(0, 3).join(" · ");
    const shortNote = activeVariant.shortNote.replace(/\.$/, "");

    render(
      <MemoryRouter>
        <SignatureShowcase activeIndex={4} onSelectVariant={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.queryByText(joinedNotes)).not.toBeInTheDocument();
    expect(screen.queryByText(shortNote)).not.toBeInTheDocument();
  });
});
