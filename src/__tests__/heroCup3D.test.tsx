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
const pixelRatioCalls: number[] = [];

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
    setPixelRatio(ratio: number) {
      pixelRatioCalls.push(ratio);
    }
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
import HeroCup3D from "../components/home/HeroCup3D";

type NavigatorWithCaps = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

const savedDescriptors = new Map<string, PropertyDescriptor | undefined>();

function stubDeviceCapabilities({
  hardwareConcurrency,
  deviceMemory,
  saveData,
}: {
  hardwareConcurrency: number;
  deviceMemory?: number;
  saveData?: boolean;
}) {
  const nav = navigator as NavigatorWithCaps;
  const entries: Array<[string, unknown]> = [
    ["hardwareConcurrency", hardwareConcurrency],
    ["deviceMemory", deviceMemory],
    ["connection", saveData === undefined ? undefined : { saveData }],
  ];
  for (const [key, value] of entries) {
    if (!savedDescriptors.has(key)) {
      savedDescriptors.set(key, Object.getOwnPropertyDescriptor(nav, key));
    }
    Object.defineProperty(nav, key, {
      configurable: true,
      writable: true,
      value,
    });
  }
}

function restoreDeviceCapabilities() {
  const nav = navigator as NavigatorWithCaps;
  for (const [key, descriptor] of savedDescriptors.entries()) {
    if (descriptor) {
      Object.defineProperty(nav, key, descriptor);
    } else {
      delete (nav as unknown as Record<string, unknown>)[key];
    }
  }
  savedDescriptors.clear();
}

describe("HeroCup3D failed GLB handling", () => {
  afterEach(() => {
    vi.useRealTimers();
    restoreDeviceCapabilities();
    cleanup();
    loadCalls.length = 0;
    pixelRatioCalls.length = 0;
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

  it("preloads variants 1..5 sequentially after variant 0 loads and stops if unmounted", () => {
    stubDeviceCapabilities({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      saveData: false,
    });
    vi.useFakeTimers();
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

    // Finish variant 0 -> triggers onReady, defers preloading variant 1 by 1200ms
    loadCalls[0].onLoad?.({ scene: new THREE.Group() });
    expect(onReady).toHaveBeenCalledTimes(1);
    expect(loadCalls).toHaveLength(1);

    vi.advanceTimersByTime(1199);
    expect(loadCalls).toHaveLength(1);

    vi.advanceTimersByTime(1);
    expect(loadCalls).toHaveLength(2);
    expect(loadCalls[1].url).toBe(SIGNATURE_VARIANTS[1].modelPath);

    // Finish variant 1 -> starts preloading variant 2
    loadCalls[1].onLoad?.({ scene: new THREE.Group() });
    expect(loadCalls).toHaveLength(3);
    expect(loadCalls[2].url).toBe(SIGNATURE_VARIANTS[2].modelPath);

    // Unmount before variant 2 resolves -> must not queue variant 3
    unmount();
    loadCalls[2].onLoad?.({ scene: new THREE.Group() });
    expect(loadCalls).toHaveLength(3);
  });

  it("cancels pending idle preload timer when unmounted before 1200ms", () => {
    stubDeviceCapabilities({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      saveData: false,
    });
    vi.useFakeTimers();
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

    const { unmount } = render(
      <HeroCup3D
        stateRef={ref}
        activeVariantIndex={0}
        isStopped={false}
        onReady={vi.fn()}
        onContextLost={vi.fn()}
      />
    );

    loadCalls[0].onLoad?.({ scene: new THREE.Group() });
    expect(loadCalls).toHaveLength(1);

    unmount();
    vi.advanceTimersByTime(2000);
    expect(loadCalls).toHaveLength(1);
  });

  it("skips background variant preloading on low-end devices", () => {
    stubDeviceCapabilities({
      hardwareConcurrency: 4,
      deviceMemory: 4,
      saveData: false,
    });
    vi.useFakeTimers();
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
    render(
      <HeroCup3D
        stateRef={ref}
        activeVariantIndex={0}
        isStopped={false}
        onReady={onReady}
        onContextLost={vi.fn()}
      />
    );

    loadCalls[0].onLoad?.({ scene: new THREE.Group() });
    expect(onReady).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(5000);
    expect(loadCalls).toHaveLength(1);
  });

  it("keeps DPR steady at ~16ms frames and ignores single slow spikes, idle gaps, or >1000ms pauses", () => {
    stubDeviceCapabilities({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      saveData: false,
    });
    const origDpr = Object.getOwnPropertyDescriptor(window, "devicePixelRatio");
    Object.defineProperty(window, "devicePixelRatio", {
      configurable: true,
      writable: true,
      value: 1.5,
    });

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

    try {
      render(
        <HeroCup3D
          stateRef={ref}
          activeVariantIndex={0}
          isStopped={false}
          onReady={vi.fn()}
          onContextLost={vi.fn()}
        />
      );

      expect(pixelRatioCalls).toEqual([1.5]);

      let now = 100;
      const stepRendered = (dt: number) => {
        now += dt;
        ref.current.rotY += 0.05;
        rafCallback?.(now);
      };

      // Frame normal ~16ms tidak menurunkan DPR
      for (let i = 0; i < 10; i += 1) {
        stepRendered(16);
      }
      expect(pixelRatioCalls).toEqual([1.5]);

      // 1 spike tunggal tidak menurunkan DPR
      stepRendered(120);
      stepRendered(16);
      stepRendered(16);
      expect(pixelRatioCalls).toEqual([1.5]);

      // 5 frame lambat lalu 1 frame idle (di-skip) -> reset streak
      for (let i = 0; i < 5; i += 1) {
        stepRendered(70);
      }
      now += 16;
      rafCallback?.(now); // idle frame (rotY tidak berubah)
      stepRendered(70); // frame pertama setelah idle (baseline baru)
      for (let i = 0; i < 5; i += 1) {
        stepRendered(70);
      }
      expect(pixelRatioCalls).toEqual([1.5]);

      // Jeda >1000ms mereset streak
      stepRendered(1500);
      for (let i = 0; i < 5; i += 1) {
        stepRendered(70);
      }
      expect(pixelRatioCalls).toEqual([1.5]);
    } finally {
      if (origDpr) {
        Object.defineProperty(window, "devicePixelRatio", origDpr);
      } else {
        delete (window as unknown as Record<string, unknown>).devicePixelRatio;
      }
    }
  });

  it("steps DPR down gradually after 6 consecutive slow frames with cooldown, clamps on resize, and steps up after 45 fast frames", () => {
    stubDeviceCapabilities({
      hardwareConcurrency: 8,
      deviceMemory: 8,
      saveData: false,
    });
    const origDpr = Object.getOwnPropertyDescriptor(window, "devicePixelRatio");
    Object.defineProperty(window, "devicePixelRatio", {
      configurable: true,
      writable: true,
      value: 1.5,
    });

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

    try {
      render(
        <HeroCup3D
          stateRef={ref}
          activeVariantIndex={0}
          isStopped={false}
          onReady={vi.fn()}
          onContextLost={vi.fn()}
        />
      );

      expect(pixelRatioCalls).toEqual([1.5]);

      let now = 100;
      const stepRendered = (dt: number) => {
        now += dt;
        ref.current.rotY += 0.05;
        rafCallback?.(now);
      };

      // Baseline render frame + 6 frame lambat (>55ms) -> turun 1.5 -> 1
      stepRendered(0);
      for (let i = 0; i < 6; i += 1) {
        stepRendered(70);
      }
      expect(pixelRatioCalls).toEqual([1.5, 1]);

      // 6 frame lambat lagi masih dalam cooldown 1500ms -> belum turun ke 0.75
      for (let i = 0; i < 6; i += 1) {
        stepRendered(70);
      }
      expect(pixelRatioCalls).toEqual([1.5, 1]);

      // Lanjut lambat melewati cooldown 1500ms -> turun 1 -> 0.75
      for (let i = 0; i < 20; i += 1) {
        stepRendered(70);
      }
      expect(pixelRatioCalls).toEqual([1.5, 1, 0.75]);

      // Resize tidak mereset paksa DPR kembali ke 1.5 saat sedang adaptif turun
      window.dispatchEvent(new Event("resize"));
      expect(pixelRatioCalls[pixelRatioCalls.length - 1]).toBe(0.75);

      // 45+ frame cepat (<28ms) melewati cooldown 1500ms -> naik 0.75 -> 1
      for (let i = 0; i < 110; i += 1) {
        stepRendered(16);
      }
      expect(pixelRatioCalls[pixelRatioCalls.length - 1]).toBe(1);
    } finally {
      if (origDpr) {
        Object.defineProperty(window, "devicePixelRatio", origDpr);
      } else {
        delete (window as unknown as Record<string, unknown>).devicePixelRatio;
      }
    }
  });
});
