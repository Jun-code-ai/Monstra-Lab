"use client";

import { useEffect, RefObject } from "react";

export function useMagnetic(ref: RefObject<HTMLElement | null>, strength: number = 0.4): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;

      const moveX = deltaX * strength;
      const moveY = deltaY * strength;

      element.style.translate = `${moveX}px ${moveY}px`;
    };

    const handleMouseLeave = () => {
      element.style.translate = "0px 0px";
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
      element.style.translate = "0px 0px";
    };
  }, [ref, strength]);
}
