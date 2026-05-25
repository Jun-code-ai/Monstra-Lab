"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { assets } from "@/lib/assetPaths";

export default function LookbookTeaser() {
  const locale = useLocale();
  const t = useTranslations();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const images = assets.models.slice(0, 8);

  return (
    <section ref={containerRef} className="relative bg-black py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mb-16">
        <motion.span
          className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 block"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("lookbook.title")}
        </motion.span>
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-white mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t("home.lookbook.title")}
        </motion.h2>
        <Link
          href={`/${locale}/lookbook`}
          className="text-xs tracking-[0.3em] uppercase text-white/50 hover:text-white border-b border-white/20 hover:border-brand-red pb-2 transition-all duration-300"
        >
          {t("home.lookbook.cta")}
        </Link>
      </div>

      <motion.div className="flex gap-4 md:gap-6 px-6 md:px-12" style={{ x }}>
        {images.map((src, i) => (
          <motion.div
            key={src}
            className="flex-shrink-0 w-[55vw] md:w-[30vw] aspect-[3/4] overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <motion.img
              src={src}
              alt={`Lookbook ${i + 1}`}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="h-20 md:h-32" />
    </section>
  );
}
