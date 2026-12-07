import type React from "react";

/**
 * Menu link click: scroll to the section so its header lands just under the fixed navbar
 * (the gap comes from the section's scroll-margin-top, see SectionWrapper).
 * Content that loads during a smooth scroll (3D canvases, images) can move the target,
 * so the position is checked once when the scroll ends and corrected if needed.
 */
export const scrollToSection = (e: React.MouseEvent, id: string) => {
  const el = document.getElementById(id);
  if (!el) return; // let the browser follow the plain #link
  e.preventDefault();

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  window.history.pushState(null, "", `#${id}`);

  let done = false;
  const settle = () => {
    if (done) return;
    done = true;
    window.removeEventListener("scrollend", settle);
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (Math.abs(el.getBoundingClientRect().top - margin) > 2) {
      el.scrollIntoView({ behavior: "auto" });
    }
  };
  window.addEventListener("scrollend", settle);
  // browsers without the scrollend event
  window.setTimeout(settle, reduceMotion ? 100 : 1500);
};
