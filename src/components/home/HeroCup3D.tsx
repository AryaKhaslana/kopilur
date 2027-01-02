import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { SIGNATURE_VARIANTS } from "../../data/signatureModels";
import type { CupTransformState } from "./CupStage";
import { isLowEndDevice } from "../../lib/webgl";

export interface LineupCupTransformInput {
  idx: number;
  cursor: number;
  mix: number;
  othersExit: number;
  dist: number;
  visibleWidth: number;
  visibleHeight: number;
  pivotX: number;
  pivotScale: number;
  dragOffsetY: number;
  currentTiltY: number;
}

export interface LineupCupTransformResult {
  visible: boolean;
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotZ: number;
  scale: number;
}

export function computeLineupCupTransform(
  input: LineupCupTransformInput
): LineupCupTransformResult {
  const {
    idx,
    cursor,
    mix,
    othersExit,
    dist,
    visibleWidth,
    visibleHeight,
    pivotX,
    pivotScale,
    dragOffsetY,
    currentTiltY,
  } = input;
  const spacing = Math.min(1.85, Math.max(1.35, visibleWidth * 0.3));
  const centerIdx = Math.round(cursor);
  const halfVisibleWidth = visibleWidth * 0.5;
  const offset = idx - cursor;
  const absOffset = Math.abs(offset);

  const targetX = offset * spacing;
  const targetY = 0.08 - absOffset * absOffset * 0.13;
  const targetZ = 0.22 - absOffset * 0.55;
  const targetScale = Math.max(0.62, 0.94 - absOffset * 0.14);
  const targetRotZ = -offset * 0.11;
  const targetRotY = -offset * 0.22;

  // Saat keluar menuju Beat 0, cup non-aktif tetap di lajur horizontalnya lalu naik keluar viewport.
  const isOtherExiting = idx !== centerIdx && othersExit > 0.001;
  const posX = isOtherExiting ? targetX : targetX * mix;
  const posY = isOtherExiting
    ? targetY + othersExit * visibleHeight * 1.15
    : targetY * mix;
  const posZ = isOtherExiting ? targetZ : targetZ * mix;
  const groupScale = isOtherExiting ? targetScale : 1 + (targetScale - 1) * mix;
  const rotY = isOtherExiting
    ? targetRotY
    : targetRotY * mix +
      (idx === centerIdx ? dragOffsetY + currentTiltY * 0.6 : 0);
  const rotZ = isOtherExiting ? targetRotZ : targetRotZ * mix;

  const curHalfFrustum =
    halfVisibleWidth * (Math.max(dist - posZ, 0.5) / dist);
  const finalHalfFrustum =
    halfVisibleWidth * (Math.max(dist - targetZ, 0.5) / dist);
  // Radius gelas ternormalisasi (~0.55 world unit pada skala 1) + buffer rotasi & transisi agar tidak pop-in.
  const cupHalfExtent = 0.65 * groupScale * pivotScale + 0.2;
  const visible =
    !(isOtherExiting && othersExit >= 0.99) &&
    Math.abs(pivotX + posX) <= curHalfFrustum + cupHalfExtent &&
    Math.abs(targetX) <= finalHalfFrustum + cupHalfExtent;

  return { visible, x: posX, y: posY, z: posZ, rotY, rotZ, scale: groupScale };
}

export interface HeroCup3DProps {
  stateRef: MutableRefObject<CupTransformState>;
  activeVariantIndex: number;
  isStopped: boolean;
  onReady?: () => void;
  onContextLost: () => void;
}

const MAX_TILT_RAD = (6 * Math.PI) / 180;
const EXPLODE_GLASS_TINT = new THREE.Color(0x5a534b);
// Posisi horizontal relatif terhadap visibleWidth (sejajar 5 kolom grid-cols-5 di Beat 0).
const EXPLODE_SLOT_FRACTION_X: Readonly<Record<string, number>> = {
  cup_rim: -0.37,
  cup_label_uv: -0.185,
  drink_surface: 0,
  ice_layer: 0.185,
  cup_body: 0.37,
};

// Geser sumbu Y lokal agar titik tengah tiap bagian sejajar di satu baris pameran.
const EXPLODE_SHIFT_Y: Readonly<Record<string, number>> = {
  cup_rim: -0.05,
  cup_label_uv: -0.01,
  drink_surface: 0.004,
  ice_layer: -0.026,
  cup_body: 0.002,
};

interface BaseTransform {
  x: number;
  y: number;
  z: number;
  rotZ: number;
}
const TEXTURE_KEYS = [
  "map",
  "normalMap",
  "roughnessMap",
  "metalnessMap",
  "alphaMap",
  "emissiveMap",
  "aoMap",
] as const;

function disposeObjectResources(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    if (obj.geometry) geometries.add(obj.geometry);
    const list = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of list) {
      if (!mat) continue;
      materials.add(mat);
      const record = mat as unknown as Record<string, unknown>;
      for (const key of TEXTURE_KEYS) {
        const tex = record[key];
        if (tex instanceof THREE.Texture) {
          textures.add(tex);
        }
      }
    }
  });

  textures.forEach((tex) => tex.dispose());
  materials.forEach((mat) => mat.dispose());
  geometries.forEach((geo) => geo.dispose());
}

function normalizeCupModel(gltfScene: THREE.Group): THREE.Group {
  const wrapper = new THREE.Group();
  const box = new THREE.Box3().setFromObject(gltfScene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  // Proporsional ~52% tinggi viewport pada kamera FOV 34 dan jarak ~5.37.
  const normScale = 1.72 / maxDim;
  if (!gltfScene.userData) gltfScene.userData = {};
  gltfScene.userData.normScale = normScale;
  gltfScene.scale.setScalar(normScale);
  gltfScene.position.set(
    -center.x * normScale,
    -center.y * normScale,
    -center.z * normScale
  );

  gltfScene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    if (!obj.userData.baseTransform) {
      obj.userData.baseTransform = {
        x: obj.position.x,
        y: obj.position.y,
        z: obj.position.z,
        rotZ: obj.rotation.z,
      };
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      if (!mat) continue;
      // Pastikan sablon logo KOPILUR dirender bersih di atas dinding gelas transparan.
      if (mat.name.includes("cup_body")) {
        obj.renderOrder = 1;
      } else if (mat.name.includes("cup_label_uv")) {
        mat.depthWrite = false;
        obj.renderOrder = 2;
      }
      if (mat.name.includes("cup_body") || mat.name.includes("cup_rim")) {
        if (!mat.userData) mat.userData = {};
        if (typeof mat.userData.baseOpacity !== "number") {
          mat.userData.baseOpacity = mat.opacity;
        }
        const coloredMat = mat as THREE.Material & { color?: THREE.Color };
        if (
          coloredMat.color &&
          typeof coloredMat.color.clone === "function" &&
          !mat.userData.baseColor
        ) {
          mat.userData.baseColor = coloredMat.color.clone();
        }
      }
    }
  });

  wrapper.add(gltfScene);
  return wrapper;
}

export default function HeroCup3D({
  stateRef,
  activeVariantIndex,
  isStopped,
  onReady,
  onContextLost,
}: HeroCup3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);
  const onContextLostRef = useRef(onContextLost);
  const activeVariantRef = useRef(activeVariantIndex);
  const isStoppedRef = useRef(isStopped);
  const syncVariantRef = useRef<((index: number) => void) | null>(null);
  const setLoopRunningRef = useRef<((running: boolean) => void) | null>(null);

  onReadyRef.current = onReady;
  onContextLostRef.current = onContextLost;
  activeVariantRef.current = activeVariantIndex;
  isStoppedRef.current = isStopped;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let rafId: number | null = null;
    let currentIndex = -1;
    let readyFired = false;
    let needsRender = true;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let dragOffsetY = 0;
    let dragVelocityY = 0;
    let lastRenderedSignature = "";

    const width = Math.max(container.clientWidth || window.innerWidth, 1);
    const height = Math.max(container.clientHeight || window.innerHeight, 1);

    const lowEnd = isLowEndDevice();
    const computeBaseDpr = () =>
      lowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const buildDprLadder = (base: number) => {
      const raw = [base, Math.min(base, 1), 0.75];
      return raw.filter((v, idx) => idx === 0 || v < raw[idx - 1]);
    };
    let dprLadder = buildDprLadder(computeBaseDpr());
    let dprIndex = 0;
    let currentDpr = dprLadder[0];
    let lastRenderTime: number | null = null;
    let slowStreak = 0;
    let fastStreak = 0;
    let lastDprChangeTime = -Infinity;

    const resetAdaptiveTiming = () => {
      lastRenderTime = null;
      slowStreak = 0;
      fastStreak = 0;
    };

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !lowEnd,
      powerPreference: lowEnd ? "low-power" : "high-performance",
    });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(currentDpr);
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    // Sudut 3/4 top-down ringan (~14.5°) agar bibir gelas & permukaan minuman terlihat.
    camera.position.set(0, 1.35, 5.2);
    camera.lookAt(0, 0, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnvironment, 0.04);
    scene.environment = envRT.texture;
    roomEnvironment.dispose();

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.4);
    keyLight.position.set(3, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef2f6, 0.5);
    rimLight.position.set(-3.5, 2.5, -3);
    scene.add(rimLight);

    const cupPivot = new THREE.Group();
    scene.add(cupPivot);

    const dracoLoader = new DRACOLoader();
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const modelCache = new Map<number, THREE.Group>();
    const inFlight = new Set<number>();
    const failed = new Set<number>();

    const showModel = (index: number) => {
      const target = modelCache.get(index);
      if (!target) return;
      const inLineup = (stateRef.current.lineupMix ?? 0) > 0.01;
      for (const [idx, group] of modelCache.entries()) {
        group.visible = inLineup ? true : idx === index;
      }
      currentIndex = index;
    };

    const applyPose = () => {
      const s = stateRef.current;
      const dist = camera.position.length();
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const visibleHeight = 2 * Math.tan(vFovRad / 2) * dist;
      const visibleWidth = visibleHeight * camera.aspect;

      const mix = Math.min(1, Math.max(0, s.lineupMix ?? 0));
      const cursor = s.lineupProgress ?? s.activeVariantIndex;
      const explode = Math.min(1, Math.max(0, s.explodeMix ?? 0));
      const othersExit = Math.min(1, Math.max(0, s.othersExit ?? 0));
      const exitingOthers = othersExit > 0.001 && othersExit < 0.99;
      const lockSingleRotation = explode > 0.05;

      // Positif yVh menggeser cangkir ke bawah agar selaras dengan koordinat scroll viewport.
      cupPivot.position.x = (s.xPercent / 100) * visibleWidth;
      cupPivot.position.y = (-s.yVh / 100) * visibleHeight;
      cupPivot.rotation.x =
        s.rotX + (mix > 0.01 || exitingOthers || lockSingleRotation ? 0 : currentTiltX);
      cupPivot.rotation.y =
        s.rotY +
        (mix > 0.01 || exitingOthers || lockSingleRotation
          ? 0
          : currentTiltY + dragOffsetY);
      cupPivot.rotation.z = s.rotZ ?? 0;
      cupPivot.scale.setScalar(s.scale);

      const applyExplode = (group: THREE.Group, amount: number) => {
        const innerScene = group.children?.[0];
        const normScale =
          typeof innerScene?.userData?.normScale === "number"
            ? innerScene.userData.normScale
            : 16.2;
        const unitPerWorldX = 1 / Math.max(normScale * s.scale, 0.001);

        // Di GLB, cup_body adalah parent dari 4 mesh lain; kurangi offset parent agar posisi dunia tiap komponen presisi.
        const visit = (
          obj: THREE.Object3D,
          parentFracX: number,
          parentShiftY: number
        ) => {
          let curFracX = parentFracX;
          let curShiftY = parentShiftY;

          if (obj instanceof THREE.Mesh) {
            const base = obj.userData?.baseTransform as BaseTransform | undefined;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            const mat = mats[0];
            for (const m of mats) {
              const baseOpacity = m?.userData?.baseOpacity;
              if (typeof baseOpacity !== "number") continue;
              const baseColor = m.userData?.baseColor as THREE.Color | undefined;
              const coloredMat = m as THREE.Material & { color?: THREE.Color };
              if (m.name.includes("cup_body")) {
                m.opacity =
                  amount > 0.01
                    ? Math.min(0.16, baseOpacity + 0.09 * amount)
                    : baseOpacity;
                if (baseColor && coloredMat.color) {
                  coloredMat.color.copy(baseColor);
                  if (amount > 0.01) {
                    coloredMat.color.lerp(EXPLODE_GLASS_TINT, 0.38 * amount);
                  }
                }
              } else if (m.name.includes("cup_rim")) {
                m.opacity =
                  amount > 0.01
                    ? Math.min(0.36, baseOpacity + 0.14 * amount)
                    : baseOpacity;
                if (baseColor && coloredMat.color) {
                  coloredMat.color.copy(baseColor);
                  if (amount > 0.01) {
                    coloredMat.color.lerp(EXPLODE_GLASS_TINT, 0.28 * amount);
                  }
                }
              }
            }
            const key = obj.name || mat?.name || "";
            const targetFracX = EXPLODE_SLOT_FRACTION_X[key];
            if (base && targetFracX !== undefined) {
              curFracX = targetFracX;
              curShiftY = EXPLODE_SHIFT_Y[key] ?? 0;
              const localShiftX =
                (curFracX - parentFracX) * visibleWidth * unitPerWorldX;
              const localShiftY = curShiftY - parentShiftY;
              obj.position.set(
                base.x + localShiftX * amount,
                base.y + localShiftY * amount,
                base.z
              );
              obj.rotation.z = base.rotZ;
            }
          }

          for (const child of obj.children ?? []) {
            visit(child, curFracX, curShiftY);
          }
        };

        visit(group, 0, 0);
      };

      if (mix <= 0.01 && !exitingOthers) {
        const activeIdx =
          currentIndex >= 0 ? currentIndex : s.activeVariantIndex;
        for (const [idx, group] of modelCache.entries()) {
          const isVisible = idx === activeIdx;
          group.visible = isVisible;
          if (!isVisible) continue;
          group.position.set(0, 0, 0);
          group.rotation.set(0, 0, 0);
          group.scale.setScalar(1);
          applyExplode(group, explode);
        }
        return;
      }

      // Tata 6 model 3D berdampingan; drag hanya memutar cup aktif di tengah agar barisan tidak ikut berputar.
      const centerIdx = Math.round(cursor);
      for (const [idx, group] of modelCache.entries()) {
        const t = computeLineupCupTransform({
          idx,
          cursor,
          mix,
          othersExit,
          dist,
          visibleWidth,
          visibleHeight,
          pivotX: cupPivot.position.x,
          pivotScale: s.scale,
          dragOffsetY,
          currentTiltY,
        });
        group.visible = t.visible;
        if (!t.visible) continue;

        group.position.set(t.x, t.y, t.z);
        group.rotation.set(0, t.rotY, t.rotZ);
        group.scale.setScalar(t.scale);
        applyExplode(group, idx === centerIdx ? explode : 0);
      }
    };

    const preloadRemaining = () => {
      if (disposed) return;
      for (let i = 1; i < SIGNATURE_VARIANTS.length; i += 1) {
        loadVariant(i);
      }
    };

    const loadVariant = (index: number, onSettled?: () => void) => {
      const variant = SIGNATURE_VARIANTS[index];
      if (
        !variant ||
        modelCache.has(index) ||
        inFlight.has(index) ||
        failed.has(index)
      ) {
        return;
      }

      inFlight.add(index);
      gltfLoader.load(
        variant.modelPath,
        (gltf) => {
          inFlight.delete(index);
          const normalized = normalizeCupModel(gltf.scene);
          if (disposed) {
            disposeObjectResources(normalized);
            return;
          }
          normalized.visible = false;
          modelCache.set(index, normalized);
          cupPivot.add(normalized);

          const desired = stateRef.current.activeVariantIndex ?? activeVariantRef.current;
          if (index === desired || currentIndex === -1) {
            showModel(index);
          }

          if (!readyFired && index === 0) {
            applyPose();
            renderer.render(scene, camera);
            readyFired = true;
            needsRender = false;
            onReadyRef.current?.();
            // Preload paralel varian 1..5 lewat HTTP/2 setelah gelas 0 siap agar barisan tidak bolong.
            preloadRemaining();
          } else {
            needsRender = true;
          }

          onSettled?.();
        },
        undefined,
        () => {
          inFlight.delete(index);
          failed.add(index);
          if (index === 0 && !readyFired) {
            readyFired = true;
            onContextLostRef.current();
            onReadyRef.current?.();
          }
          if (!disposed) {
            onSettled?.();
          }
        }
      );
    };

    const requestVariant = (index: number) => {
      const safeIndex = Math.min(
        Math.max(index, 0),
        SIGNATURE_VARIANTS.length - 1
      );
      if (modelCache.has(safeIndex)) {
        showModel(safeIndex);
        needsRender = true;
      } else {
        loadVariant(safeIndex);
      }
    };

    syncVariantRef.current = requestVariant;

    // Preload varian pertama segera; sisanya dimuat on-demand saat scroll berganti.
    loadVariant(0);
    if (activeVariantRef.current !== 0) {
      loadVariant(activeVariantRef.current);
    }

    const handleResize = () => {
      if (disposed) return;
      const nextWidth = Math.max(container.clientWidth || window.innerWidth, 1);
      const nextHeight = Math.max(container.clientHeight || window.innerHeight, 1);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      const nextBaseDpr = computeBaseDpr();
      dprLadder = buildDprLadder(nextBaseDpr);
      currentDpr = Math.min(currentDpr, nextBaseDpr);
      const nextIdx = dprLadder.findIndex((v) => v <= currentDpr + 0.001);
      dprIndex = nextIdx === -1 ? dprLadder.length - 1 : nextIdx;
      renderer.setPixelRatio(currentDpr);
      renderer.setSize(nextWidth, nextHeight, false);
      needsRender = true;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (isStoppedRef.current) return;
      if (event.button !== 0 && event.pointerType === "mouse") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, input, select, textarea, [role='button'], nav, header")) {
        return;
      }
      isDragging = true;
      lastDragX = event.clientX;
      dragVelocityY = 0;
      document.body.style.userSelect = "none";
      window.getSelection()?.removeAllRanges();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (isStoppedRef.current) return;
      if (isDragging) {
        const dx = event.clientX - lastDragX;
        lastDragX = event.clientX;
        dragVelocityY = dx * 0.008;
        dragOffsetY += dragVelocityY;
        needsRender = true;
        return;
      }
      const normX = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const normY = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetTiltY = normX * MAX_TILT_RAD;
      targetTiltX = normY * MAX_TILT_RAD;
    };

    const handlePointerUp = () => {
      isDragging = false;
      document.body.style.userSelect = "";
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      stopLoop();
      onContextLostRef.current();
    };

    const stopLoop = () => {
      resetAdaptiveTiming();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const renderFrame = (now: number) => {
      if (disposed) return;
      const s = stateRef.current;
      if (isStoppedRef.current || s.isStopped) {
        stopLoop();
        return;
      }

      if (s.activeVariantIndex !== currentIndex) {
        requestVariant(s.activeVariantIndex);
      }

      currentTiltX += (targetTiltX - currentTiltX) * 0.08;
      currentTiltY += (targetTiltY - currentTiltY) * 0.08;

      if (!isDragging) {
        dragOffsetY += dragVelocityY;
        dragVelocityY *= 0.9;
        // Kembalikan sudut drag secara perlahan ke posisi semula setelah dilepas.
        dragOffsetY *= 0.96;
        if (Math.abs(dragVelocityY) < 0.0002) dragVelocityY = 0;
        if (Math.abs(dragOffsetY) < 0.0005) dragOffsetY = 0;
      }

      const tiltMoving =
        isDragging ||
        Math.abs(targetTiltX - currentTiltX) > 0.0004 ||
        Math.abs(targetTiltY - currentTiltY) > 0.0004 ||
        Math.abs(dragVelocityY) > 0 ||
        Math.abs(dragOffsetY) > 0;

      const signature = `${s.xPercent.toFixed(2)}|${s.yVh.toFixed(2)}|${s.rotX.toFixed(3)}|${s.rotY.toFixed(3)}|${(s.rotZ ?? 0).toFixed(3)}|${s.scale.toFixed(3)}|${(s.lineupMix ?? 0).toFixed(3)}|${(s.lineupProgress ?? s.activeVariantIndex).toFixed(3)}|${(s.explodeMix ?? 0).toFixed(3)}|${(s.othersExit ?? 0).toFixed(3)}|${currentTiltX.toFixed(3)}|${currentTiltY.toFixed(3)}|${dragOffsetY.toFixed(3)}|${currentIndex}`;

      if (needsRender || tiltMoving || signature !== lastRenderedSignature) {
        applyPose();
        renderer.render(scene, camera);
        lastRenderedSignature = signature;
        needsRender = false;

        if (lastRenderTime !== null) {
          const dt = now - lastRenderTime;
          if (dt > 1000 || dt < 0) {
            slowStreak = 0;
            fastStreak = 0;
          } else if (dt > 55) {
            slowStreak += 1;
            fastStreak = 0;
            if (
              slowStreak >= 6 &&
              dprIndex < dprLadder.length - 1 &&
              now - lastDprChangeTime >= 1500
            ) {
              dprIndex += 1;
              currentDpr = dprLadder[dprIndex];
              renderer.setPixelRatio(currentDpr);
              lastDprChangeTime = now;
              slowStreak = 0;
              fastStreak = 0;
              needsRender = true;
            }
          } else if (dt < 28) {
            fastStreak += 1;
            slowStreak = 0;
            if (
              fastStreak >= 45 &&
              dprIndex > 0 &&
              now - lastDprChangeTime >= 1500
            ) {
              dprIndex -= 1;
              currentDpr = dprLadder[dprIndex];
              renderer.setPixelRatio(currentDpr);
              lastDprChangeTime = now;
              slowStreak = 0;
              fastStreak = 0;
              needsRender = true;
            }
          } else {
            slowStreak = 0;
            fastStreak = 0;
          }
        }
        lastRenderTime = now;
      } else {
        resetAdaptiveTiming();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (disposed || rafId !== null) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    setLoopRunningRef.current = (running: boolean) => {
      if (running) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleVisibilityChange = () => {
      resetAdaptiveTiming();
      if (document.hidden) {
        stopLoop();
      } else if (!isStoppedRef.current && !stateRef.current.isStopped) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    canvas.addEventListener("webglcontextlost", handleContextLost, false);

    if (!isStoppedRef.current && !stateRef.current.isStopped) {
      startLoop();
    }

    return () => {
      disposed = true;
      document.body.style.userSelect = "";
      syncVariantRef.current = null;
      setLoopRunningRef.current = null;
      stopLoop();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      for (const group of modelCache.values()) {
        disposeObjectResources(group);
      }
      modelCache.clear();
      inFlight.clear();
      failed.clear();

      envRT.dispose();
      pmremGenerator.dispose();
      dracoLoader.dispose();
      renderer.dispose();
    };
  }, [stateRef]);

  useEffect(() => {
    syncVariantRef.current?.(activeVariantIndex);
  }, [activeVariantIndex]);

  useEffect(() => {
    setLoopRunningRef.current?.(!isStopped);
  }, [isStopped]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
