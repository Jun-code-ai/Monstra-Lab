"use client";

import { useRef } from "react";
import { motion, useInView, type Transition } from "framer-motion";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span";

interface RevealTextProps {
  children: string;
  className?: string;
  as?: HeadingTag;
  delay?: number;
}

const wordTransition: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 24,
};

export default function RevealText({
  children,
  className = "",
  as: Tag = "p",
  delay = 0.1,
}: RevealTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const hasCJK = /[一-鿿぀-ゟ゠-ヿ]/.test(children);
  const words = hasCJK ? children.split("") : children.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { y: "100%" },
    visible: { y: 0 },
  };

  return (
    <Tag className={className}>
      <motion.span
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="inline-flex flex-wrap"
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden mr-[0.25em] last:mr-0"
          >
            <motion.span
              className="inline-block"
              variants={wordVariants}
              transition={wordTransition}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
