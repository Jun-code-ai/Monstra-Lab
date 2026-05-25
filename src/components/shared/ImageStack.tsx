"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ImageStackProps {
  images: string[];
  className?: string;
}

function StackImage({
  src,
  index,
  total,
  scrollYProgress,
}: {
  src: string;
  index: number;
  total: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const rotation = total > 1 ? -3 + (index / (total - 1)) * 6 : 0;

  const yOffset = useTransform(
    scrollYProgress,
    [0, 0.4, 0.8, 1],
    [0, index * 20, index * 50, index * 80]
  );

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - index * 0.04]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    index === 0 ? [1, 1, 1, 1] : [0.6, 0.8, 1, 1]
  );

  return (
    <motion.div
      className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl"
      style={{
        rotate: `${rotation}deg`,
        y: yOffset,
        scale: imageScale,
        opacity,
        zIndex: total - index,
      }}
    >
      <img
        src={src}
        alt={`Stack image ${index + 1}`}
        className="w-full h-full object-cover"
        draggable={false}
        loading="lazy"
      />
    </motion.div>
  );
}

export default function ImageStack({
  images,
  className = "",
}: ImageStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={containerRef} className={`relative h-[200vh] ${className}`}>
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <div className="relative w-72 h-96 md:w-96 md:h-[28rem]">
          {images.map((src, i) => (
            <StackImage
              key={i}
              src={src}
              index={i}
              total={images.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
