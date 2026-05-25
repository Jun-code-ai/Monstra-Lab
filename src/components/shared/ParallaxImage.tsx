"use client";

import { useRef, useEffect } from "react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
}

export default function ParallaxImage({
  src,
  alt,
  speed = 0.3,
  className = "",
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    let rafId: number;

    const update = () => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(viewportHeight, rect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const elementHeight = rect.height;

      const progress =
        elementHeight > 0
          ? 1 -
            (rect.top + elementHeight / 2 - viewportHeight / 2) /
              (viewportHeight / 2 + elementHeight / 2)
          : 0.5;

      const clamped = Math.max(-0.5, Math.min(0.5, progress - 0.5));
      const offset = clamped * speed * 80;

      image.style.transform = `translate3d(0, ${offset}px, 0) scale(1.2)`;
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);

    return () => cancelAnimationFrame(rafId);
  }, [speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover will-change-transform"
        style={{ transform: "scale(1.2)" }}
        draggable={false}
        loading="lazy"
      />
    </div>
  );
}
