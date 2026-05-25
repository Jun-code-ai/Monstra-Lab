"use client";

import { useEffect, useState, useCallback } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [data-cursor-hover], input, textarea, [role="button"], select, label';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isMobile || prefersReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    },
    [visible]
  );

  useEffect(() => {
    if (!enabled) return;

    const handleMouseOver = (e: Event) => {
      const target = e.target as Element;
      if (target.closest(INTERACTIVE_SELECTOR)) {
        setHovering(true);
      }
    };

    const handleMouseOut = (e: Event) => {
      const target = e.target as Element;
      const relatedTarget = (e as MouseEvent).relatedTarget as Element | null;
      if (
        target.closest(INTERACTIVE_SELECTOR) &&
        !relatedTarget?.closest(INTERACTIVE_SELECTOR)
      ) {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [onMouseMove, enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        className="fixed pointer-events-none z-[9999] transition-opacity duration-300"
        style={{
          left: pos.x - 16,
          top: pos.y - 16,
          opacity: visible ? 1 : 0,
        }}
      >
        <div
          className={`rounded-full transition-all duration-300 ease-out ${
            hovering
              ? "w-12 h-12 border-brand-red/50 bg-brand-red/10 scale-100"
              : "w-8 h-8 border-white/30 bg-transparent scale-75"
          } border`}
        />
      </div>
      <div
        className="fixed pointer-events-none z-[9998] transition-opacity duration-150"
        style={{
          left: pos.x - 2,
          top: pos.y - 2,
          opacity: visible ? 1 : 0,
        }}
      >
        <div
          className={`w-1 h-1 rounded-full transition-colors duration-300 ${
            hovering ? "bg-brand-red" : "bg-white"
          }`}
        />
      </div>
    </>
  );
}
