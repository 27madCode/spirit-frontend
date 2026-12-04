import Lenis from "lenis";
import { useEffect } from "react";

const LENIS_OPTIONS = {
  duration: 1.15,
  smoothWheel: true,
} as const;

export function useLenis(): void {
  useEffect(() => {
    const lenis = new Lenis(LENIS_OPTIONS);
    window.__lenis = lenis;

    let frameId = 0;
    const onFrame = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(onFrame);
    };
    frameId = requestAnimationFrame(onFrame);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
}