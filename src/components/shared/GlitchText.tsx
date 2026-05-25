"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type HeadingTag = "h1" | "h2" | "span";

interface GlitchTextProps {
  children: string;
  className?: string;
  as?: HeadingTag;
}

export default function GlitchText({
  children,
  className = "",
  as: Tag = "span",
}: GlitchTextProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Tag
      className={`relative inline-block cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="relative z-10">{children}</span>

      <AnimatePresence>
        {isHovered && (
          <motion.span
            key="glitch-offset"
            aria-hidden
            className="absolute inset-0 text-brand-red select-none pointer-events-none"
            initial={{ x: 0, opacity: 0 }}
            animate={{
              x: [0, 2, -1, 3, -2, 1, 0],
              opacity: [0, 0.55, 0.3, 0.7, 0.4, 0.5, 0],
            }}
            exit={{ opacity: 0, x: 0 }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </Tag>
  );
}
