"use client";

import { useEffect } from "react";

export default function ParallaxController() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactLayout = window.matchMedia("(max-width: 960px)");
    let animationFrame: number | null = null;

    const reset = () => {
      sections.forEach((section) => section.style.removeProperty("--parallax-y"));
    };

    const update = () => {
      animationFrame = null;

      if (reducedMotion.matches || compactLayout.matches) {
        reset();
        return;
      }

      const viewportCenter = window.innerHeight / 2;

      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;

        const sectionCenter = bounds.top + bounds.height / 2;
        const distanceFromCenter = sectionCenter - viewportCenter;
        const maximumShift = Math.min(90, bounds.height * 0.1);
        const shift = Math.max(
          -maximumShift,
          Math.min(maximumShift, distanceFromCenter * -0.2),
        );

        section.style.setProperty("--parallax-y", `${shift.toFixed(2)}px`);
      });
    };

    const scheduleUpdate = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    compactLayout.addEventListener("change", scheduleUpdate);

    return () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      compactLayout.removeEventListener("change", scheduleUpdate);
      reset();
    };
  }, []);

  return null;
}
