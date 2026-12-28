import { useEffect } from "react";
import { useScrollControl } from "../context/ScrollContext";

export function useLenisGsap(routeKey: string) {
  const { scrollToTop } = useScrollControl();

  useEffect(() => {
    scrollToTop();
  }, [routeKey, scrollToTop]);
}
