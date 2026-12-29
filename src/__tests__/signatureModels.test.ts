/// <reference types="node" />
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import menuData from "../data/menu.json";
import {
  SIGNATURE_VARIANTS,
  getSignatureVariantBySlug,
} from "../data/signatureModels";

describe("signatureModels", () => {
  it("contains exactly 6 signature variants matching menu.json slugs and existing GLB files", () => {
    const publicModelsDir = path.resolve(process.cwd(), "public/models");
    const glbFiles = fs
      .readdirSync(publicModelsDir)
      .filter((file) => file.endsWith(".glb"));

    expect(SIGNATURE_VARIANTS).toHaveLength(6);
    expect(glbFiles).toHaveLength(6);

    const menuSlugs = new Set(menuData.map((item) => item.slug));

    for (const variant of SIGNATURE_VARIANTS) {
      expect(menuSlugs.has(variant.slug)).toBe(true);

      const diskPath = path.resolve(
        process.cwd(),
        "public",
        variant.modelPath.replace(/^\/+/, "")
      );
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("places kopi-susu-sedulur at index 0 and resolves black-mont modelPath by slug", () => {
    expect(SIGNATURE_VARIANTS[0]?.slug).toBe("kopi-susu-sedulur");
    expect(getSignatureVariantBySlug("black-mont")?.modelPath).toBe(
      "/models/kopilur-black-mont.glb"
    );
  });
});
