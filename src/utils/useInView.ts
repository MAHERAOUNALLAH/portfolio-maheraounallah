import { RefObject, useEffect, useState } from "react";

/**
 * true once the element has come within `rootMargin` of the viewport, and stays true.
 * Used to mount a WebGL canvas (and download its model) only when its section is close,
 * so the page never holds more canvases than it needs.
 */
export const useInView = (
  ref: RefObject<Element>,
  rootMargin = "0px"
): boolean => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, inView]);

  return inView;
};
