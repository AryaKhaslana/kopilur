import { useLenisControl } from "../context/LenisContext";

// Lenis sekarang dikelola tunggal oleh LenisProvider agar tidak ada instance ganda.
export function useLenisGsap(_routeKey?: string) {
  return useLenisControl();
}
