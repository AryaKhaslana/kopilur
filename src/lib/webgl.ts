export interface WebGLGateParams {
  viewportWidth: number;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  contextLost?: boolean;
}

export function shouldUse3D({
  viewportWidth,
  prefersReducedMotion,
  webglSupported,
  contextLost = false,
}: WebGLGateParams): boolean {
  return (
    viewportWidth >= 768 &&
    !prefersReducedMotion &&
    webglSupported &&
    !contextLost
  );
}

export function isLowEndDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return true;
  return false;
}

export function detectWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}
