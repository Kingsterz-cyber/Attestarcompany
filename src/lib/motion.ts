import { useEffect, type RefObject } from "react";

export function usePageMotion(pathname: string, mainRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
      mainRef.current?.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, mainRef]);
}
