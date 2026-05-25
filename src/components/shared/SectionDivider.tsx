"use client";

import { motion } from "framer-motion";

type DividerVariant = "line" | "gradient" | "text";

interface SectionDividerProps {
  variant?: DividerVariant;
  text?: string;
}

export default function SectionDivider({
  variant = "line",
  text = "MONSTRA LAB",
}: SectionDividerProps) {
  if (variant === "line") {
    return (
      <div className="w-full flex justify-center py-16">
        <motion.div
          className="h-px bg-brand-red"
          initial={{ width: 0 }}
          whileInView={{ width: "6rem" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    );
  }

  if (variant === "gradient") {
    return (
      <div className="w-full h-32 bg-gradient-to-b from-transparent via-brand-black/30 to-transparent" />
    );
  }

  if (variant === "text") {
    return (
      <div className="w-full flex justify-center py-20 select-none">
        <span className="text-4xl md:text-7xl font-hijack text-brand-white/5 tracking-[0.3em] uppercase leading-none">
          {text}
        </span>
      </div>
    );
  }

  return null;
}
