"use client";

import { useRef, useEffect } from "react";
import { useMotionValue } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxReturn {
  ref: React.RefObject<HTMLDivElement | null>;
  y: ReturnType<typeof useMotionValue<number>>;
}

export function useParallax(speed: number = 0.5): ParallaxReturn {
  const ref = useRef<HTMLDivElement | null>(null);
  const y = useMotionValue(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const distance = speed * window.innerHeight;
        const offset = (self.progress - 0.5) * distance * 2;
        y.set(offset);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [speed, y]);

  return { ref, y };
}
