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

  it("preloads variants 1..5 sequentially after variant 0 loads and stops if unmounted", () => {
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

    // Finish variant 0 -> triggers onReady and starts preloading variant 1
    loadCalls[0].onLoad?.({ scene: new THREE.Group() });
    expect(onReady).toHaveBeenCalledTimes(1);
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
});
