"use client";

import { useEffect, useState, useCallback } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    },
    [visible]
  );

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    if (window.innerWidth < 768) return;

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const handleMouseEnter = () => setHovering(true);
    const handleMouseLeave = () => setHovering(false);

    const interactiveElements = document.querySelectorAll(
      'a, button, [data-cursor-hover], input, textarea, [role="button"]'
    );
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [onMouseMove]);

  if (isMobile) return null;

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
