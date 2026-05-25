"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { assets } from "@/lib/assetPaths";

export default function BrandStatement() {
  const t = useTranslations();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1, 0.5]);

  const vp = { once: true };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black flex items-center overflow-hidden"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          <motion.div style={{ opacity: textOpacity }}>
            <motion.span
              className="text-brand-red text-xs tracking-[0.3em] uppercase mb-6 block"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={vp}
              transition={{ duration: 0.6 }}
            >
              {t("about.title")}
            </motion.span>

            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-none mb-8 tracking-tight"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t("home.brandStatement.title")}
            </motion.h2>

            <motion.p
              className="text-white/50 text-base md:text-lg leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t("home.brandStatement.body")}
            </motion.p>

            <motion.div
              className="mt-10 flex gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={vp}
              transition={{ delay: 0.6 }}
            >
              {["BOLD", "EXPERIMENTAL", "REBELLIOUS"].map((word, i) => (
                <motion.span
                  key={word}
                  className="text-[10px] tracking-[0.2em] text-white/30 border border-white/10 px-3 py-1"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={vp}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative h-[60vh] md:h-[80vh] overflow-hidden"
            style={{ y: imageY }}
          >
            <motion.img
              src={assets.models[0]}
              alt="Monstra Lab"
              className="w-full h-full object-cover grayscale"
              initial={{ scale: 1.3 }}
              whileInView={{ scale: 1 }}
              viewport={vp}
              transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <motion.div
              className="absolute top-6 -left-3 w-20 h-20 border border-brand-red/30"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={vp}
              transition={{ delay: 0.8 }}
            />
            <motion.div
              className="absolute bottom-6 -right-3 w-20 h-20 border border-white/10"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={vp}
              transition={{ delay: 1 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
