import "@testing-library/jest-dom/vitest";
import { cleanup, render } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CupTransformState } from "../components/home/CupStage";

const loadCalls: Array<{
  url: string;
  onLoad?: (gltf: { scene: unknown }) => void;
  onError?: () => void;
}> = [];

let rafCallback: FrameRequestCallback | null = null;

vi.mock("three", () => {
  class Vector3 {
    x = 0;
    y = 0;
    z = 0;
    set(x: number, y: number, z: number) {
      this.x = x;
      this.y = y;
      this.z = z;
      return this;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
  }
  class Group {
    position = new Vector3();
    rotation = new Vector3();
    scale = { setScalar: () => {} };
    visible = true;
    add() {}
    traverse() {}
  }
  class Scene extends Group {
    environment: unknown = null;
  }
  class PerspectiveCamera {
    fov: number;
    aspect: number;
    position = new Vector3();
    constructor(fov: number, aspect: number) {
      this.fov = fov;
      this.aspect = aspect;
    }
    lookAt() {}
    updateProjectionMatrix() {}
  }
  class DirectionalLight {
    position = new Vector3();
  }
  class WebGLRenderer {
    toneMapping = 0;
    toneMappingExposure = 1;
    outputColorSpace = "";
    setPixelRatio() {}
    setSize() {}
    render() {}
    dispose() {}
  }
  class PMREMGenerator {
    fromScene() {
      return { texture: {}, dispose: () => {} };
    }
    dispose() {}
  }
  class Box3 {
    setFromObject() {
      return this;
    }
    getSize(v: Vector3) {
      v.set(1, 2, 1);
    }
    getCenter(v: Vector3) {
      v.set(0, 0, 0);
    }
  }
  class Mesh {}
  class Texture {}
  class Color {
    constructor(_hex?: number) {}
    clone() {
      return new Color();
    }
    copy() {
      return this;
    }
    lerp() {
      return this;
    }
  }
  return {
    ACESFilmicToneMapping: 1,
    SRGBColorSpace: "srgb",
    MathUtils: { degToRad: (d: number) => (d * Math.PI) / 180 },
    Vector3,
    Group,
    Scene,
    PerspectiveCamera,
    DirectionalLight,
    WebGLRenderer,
    PMREMGenerator,
    Box3,
    Mesh,
    Texture,
    Color,
  };
});

vi.mock("three/examples/jsm/environments/RoomEnvironment.js", () => ({
  RoomEnvironment: class {
    dispose() {}
  },
}));

vi.mock("three/examples/jsm/loaders/DRACOLoader.js", () => ({
  DRACOLoader: class {
    dispose() {}
  },
}));

vi.mock("three/examples/jsm/loaders/GLTFLoader.js", () => ({
  GLTFLoader: class {
    setDRACOLoader() {}
    load(
      url: string,
      onLoad: (gltf: { scene: unknown }) => void,
      _onProgress?: () => void,
      onError?: () => void
    ) {
      loadCalls.push({ url, onLoad, onError });
    }
  },
}));

import * as THREE from "three";
import { SIGNATURE_VARIANTS } from "../data/signatureModels";
import HeroCup3D, {
  computeLineupCupTransform,
} from "../components/home/HeroCup3D";

describe("HeroCup3D failed GLB handling", () => {
  afterEach(() => {
    cleanup();
    loadCalls.length = 0;
    rafCallback = null;
    vi.restoreAllMocks();
  });

  it("does not retry a failed variant on subsequent frames and triggers fallback + onReady when variant 0 fails", () => {
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      rafCallback = cb;
      return 1;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    const ref = createRef<CupTransformState>() as { current: CupTransformState };
    ref.current = {
      xPercent: 0,
      yVh: 0,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      scale: 1,
      activeVariantIndex: 0,
      isStopped: false,
    };

    const onReady = vi.fn();
    const onContextLost = vi.fn();

    render(
      <HeroCup3D
        stateRef={ref}
        activeVariantIndex={0}
        isStopped={false}
        onReady={onReady}
        onContextLost={onContextLost}
      />
    );

    expect(loadCalls).toHaveLength(1);
    loadCalls[0].onError?.();

    expect(onContextLost).toHaveBeenCalledTimes(1);
    expect(onReady).toHaveBeenCalledTimes(1);

    // Simulate next animation frame after failure
    rafCallback?.(16);
    expect(loadCalls).toHaveLength(1);
  });

  it("preloads variants 1..5 in parallel after variant 0 loads and skips duplicates", () => {
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(() => 1);
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    const ref = createRef<CupTransformState>() as { current: CupTransformState };
    ref.current = {
      xPercent: 0,
      yVh: 0,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      scale: 1,
      activeVariantIndex: 0,
      isStopped: false,
    };

    const onReady = vi.fn();
    const { unmount } = render(
      <HeroCup3D
        stateRef={ref}
        activeVariantIndex={0}
        isStopped={false}
        onReady={onReady}
        onContextLost={vi.fn()}
      />
    );

    expect(loadCalls).toHaveLength(1);
    expect(loadCalls[0].url).toBe(SIGNATURE_VARIANTS[0].modelPath);

    // Finish variant 0 -> triggers onReady and queues variants 1..5 in parallel
    loadCalls[0].onLoad?.({ scene: new THREE.Group() });
    expect(onReady).toHaveBeenCalledTimes(1);
    expect(loadCalls).toHaveLength(SIGNATURE_VARIANTS.length);
    for (let i = 1; i < SIGNATURE_VARIANTS.length; i += 1) {
      expect(loadCalls[i].url).toBe(SIGNATURE_VARIANTS[i].modelPath);
    }

    // Unmount before remaining resolve -> must not throw or queue duplicates
    unmount();
    loadCalls[1].onLoad?.({ scene: new THREE.Group() });
    expect(loadCalls).toHaveLength(SIGNATURE_VARIANTS.length);
  });
});

describe("computeLineupCupTransform othersExit", () => {
  const base = {
    cursor: 2,
    dist: 5.37,
    visibleWidth: 5.8,
    visibleHeight: 3.3,
    pivotX: 0,
    pivotScale: 1,
    dragOffsetY: 0,
    currentTiltY: 0,
  };

  it("keeps non-active cups at full horizontal position and lifts them upward while active cup settles", () => {
    const restingOther = computeLineupCupTransform({
      ...base,
      idx: 1,
      mix: 1,
      othersExit: 0,
    });
    const exitingOther = computeLineupCupTransform({
      ...base,
      idx: 1,
      mix: 0.5,
      othersExit: 0.5,
    });
    const hiddenOther = computeLineupCupTransform({
      ...base,
      idx: 1,
      mix: 0.5,
      othersExit: 1,
    });
    const normalFanOther = computeLineupCupTransform({
      ...base,
      idx: 1,
      mix: 0.5,
      othersExit: 0,
    });
    const settlingActive = computeLineupCupTransform({
      ...base,
      idx: 2,
      mix: 0.5,
      othersExit: 0.5,
    });

    expect(exitingOther.visible).toBe(true);
    expect(exitingOther.x).toBeCloseTo(restingOther.x);
    expect(exitingOther.z).toBeCloseTo(restingOther.z);
    expect(exitingOther.scale).toBeCloseTo(restingOther.scale);
    expect(exitingOther.rotY).toBeCloseTo(restingOther.rotY);
    expect(exitingOther.rotZ).toBeCloseTo(restingOther.rotZ);
    expect(exitingOther.y).toBeCloseTo(
      restingOther.y + 0.5 * base.visibleHeight * 1.15
    );

    expect(hiddenOther.visible).toBe(false);
    expect(normalFanOther.x).toBeCloseTo(restingOther.x * 0.5);

    expect(settlingActive.x).toBeCloseTo(0);
    expect(settlingActive.y).toBeCloseTo(0.08 * 0.5);
    expect(settlingActive.scale).toBeCloseTo(1 + (0.94 - 1) * 0.5);
  });
});
