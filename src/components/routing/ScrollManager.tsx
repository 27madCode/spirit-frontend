import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HASH_SCROLL_DELAY_MS = 120;
const SCROLL_OFFSET = -80;

export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const delay = hash ? HASH_SCROLL_DELAY_MS : 0;
    const timer = window.setTimeout(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      const lenis = window.__lenis;

      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { offset: SCROLL_OFFSET });
        } else {
          target.scrollIntoView();
        }
        return;
      }

      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}