import { useEffect } from "react";

const BASE_TITLE = "KOPILUR: Kopi Sedulur";

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | KOPILUR` : BASE_TITLE;
  }, [pageTitle]);
}
