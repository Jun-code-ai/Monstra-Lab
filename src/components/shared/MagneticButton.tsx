"use client";

import { useRef, type MouseEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-red text-brand-white hover:bg-brand-deepred border border-transparent",
  secondary:
    "border border-brand-silver/60 text-brand-silver bg-transparent hover:bg-brand-white/5",
  ghost:
    "text-brand-white bg-transparent hover:underline underline-offset-4 decoration-1 decoration-brand-red",
};

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) / rect.width;
    const deltaY = (e.clientY - centerY) / rect.height;

    el.style.translate = `${deltaX * 10}px ${deltaY * 10}px`;
  };

  const handleMouseLeave = () => {
    const el = wrapperRef.current;
    if (el) {
      el.style.translate = "0px 0px";
    }
  };

  const baseClasses =
    "inline-flex items-center justify-center px-8 py-3 font-filson text-sm uppercase tracking-[0.15em] transition-colors duration-300 cursor-pointer select-none";

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  const content = href ? (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <button className={classes} onClick={onClick} type="button">
      {children}
    </button>
  );

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
}
