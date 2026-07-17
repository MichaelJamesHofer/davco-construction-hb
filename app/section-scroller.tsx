"use client";

import { useEffect } from "react";

const navigationKeys = new Set([
  "ArrowDown",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp",
  " ",
]);

export default function SectionScroller() {
  useEffect(() => {
    let animationFrame: number | null = null;

    const cancelScroll = () => {
      if (animationFrame === null) return;
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    };

    const fixedHeaderOffset = () => {
      const header = document.querySelector<HTMLElement>(".site-header");
      if (!header || window.getComputedStyle(header).position !== "fixed") return 0;

      return header.getBoundingClientRect().height + (window.innerWidth <= 640 ? 10 : 12);
    };

    const targetPosition = (target: HTMLElement) =>
      Math.max(
        0,
        Math.round(window.scrollY + target.getBoundingClientRect().top - fixedHeaderOffset()),
      );

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const clickedElement = event.target instanceof Element ? event.target : null;
      const link = clickedElement?.closest<HTMLAnchorElement>("a[data-scroll-link][href^='#']");
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      event.preventDefault();
      cancelScroll();

      if (window.location.hash === hash) {
        window.history.replaceState(null, "", hash);
      } else {
        window.history.pushState(null, "", hash);
      }

      const startPosition = window.scrollY;
      const endPosition = targetPosition(target);
      const distance = endPosition - startPosition;

      if (Math.abs(distance) < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: endPosition, behavior: "auto" });
        return;
      }

      const duration = Math.min(650, Math.max(320, Math.abs(distance) * 0.35));
      const startTime = window.performance.now();

      const animate = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo({
          top: startPosition + distance * easedProgress,
          behavior: "auto",
        });

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate);
          return;
        }

        animationFrame = null;
        window.scrollTo({ top: targetPosition(target), behavior: "auto" });
      };

      animationFrame = window.requestAnimationFrame(animate);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (navigationKeys.has(event.key)) cancelScroll();
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("wheel", cancelScroll, { passive: true });
    window.addEventListener("touchstart", cancelScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelScroll();
      document.removeEventListener("click", handleClick);
      window.removeEventListener("wheel", cancelScroll);
      window.removeEventListener("touchstart", cancelScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
