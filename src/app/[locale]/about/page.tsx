"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useParallax } from "@/hooks/useParallax";
import { assets } from "@/lib/assetPaths";
import { BRAND } from "@/lib/constants";

export default function AboutPage() {
  useSmoothScroll();
  const t = useTranslations();

  const heroParallax = useParallax(0.3);
  const storyParallax = useParallax(0.4);
  const monsterParallax = useParallax(0.2);

  const philosophyItems = t.raw("about.philosophy.items") as Array<{
    title: string;
    body: string;
  }>;

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div ref={heroParallax.ref} className="absolute inset-0">
          <motion.img
            src={assets.models[3]}
            alt="Monstra Lab"
            className="w-full h-full object-cover will-change-transform"
            style={{ y: heroParallax.y, scale: 1.2 }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-7xl md:text-9xl font-hijack text-white tracking-wider"
          >
            {BRAND.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-sm md:text-base text-white/60 tracking-[0.3em] uppercase mt-6"
          >
            {t("about.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* ===== BRAND STORY ===== */}
      <section className="bg-brand-black py-24 md:py-32">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-10%" }}
            >
              <motion.span
                className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 block"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                {t("about.title")}
              </motion.span>
              <p className="text-white/80 text-base md:text-lg leading-relaxed font-filson">
                {t("about.story")}
              </p>
            </motion.div>

            <div
              ref={storyParallax.ref}
              className="relative h-[60vh] md:h-[70vh] overflow-hidden"
            >
              <motion.img
                src={assets.models[4]}
                alt="Monstra Lab Story"
                className="w-full h-full object-cover will-change-transform"
                style={{ y: storyParallax.y, scale: 1.15 }}
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PHILOSOPHY ===== */}
      <section className="bg-black py-24 md:py-32">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t("about.philosophy.title")}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16">
            {philosophyItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-10%" }}
                className="group"
              >
                <div className="w-12 h-0.5 bg-brand-red mb-8" />
                <span className="text-7xl md:text-8xl font-bold text-white/5 block mb-4 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm md:text-base leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IP 3D SHOWCASE ===== */}
      <section className="bg-brand-black py-24 md:py-32">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-white mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            3D Renders
          </motion.h2>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {assets.ip3d.slice(0, 4).map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-10%" }}
                className="relative aspect-[4/5] overflow-hidden bg-zinc-900"
              >
                <motion.img
                  src={src}
                  alt={`3D Render ${i + 1}`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== THE MONSTER ===== */}
      <section className="relative h-screen overflow-hidden">
        <div ref={monsterParallax.ref} className="absolute inset-0">
          <motion.img
            src={assets.models[6]}
            alt="The Monster"
            className="w-full h-full object-cover will-change-transform"
            style={{ y: monsterParallax.y, scale: 1.2 }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.h2
            className="text-5xl md:text-8xl font-hijack text-white mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t("home.brandStatement.title")}
          </motion.h2>
          <motion.p
            className="text-white/50 text-base md:text-lg max-w-2xl leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t("home.brandStatement.body")}
          </motion.p>
        </div>
      </section>
    </>
  );
}
