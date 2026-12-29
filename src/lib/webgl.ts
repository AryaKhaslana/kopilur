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
