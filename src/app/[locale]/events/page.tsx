"use client";

import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { assets } from "@/lib/assetPaths";

export default function EventsPage() {
  const t = useTranslations();
  const locale = useLocale();
  useSmoothScroll();

  const eventImages = assets.events.slice(0, 8);

  return (
    <>
      <section className="relative h-[70vh] bg-black flex items-center justify-center overflow-hidden">
        <motion.img
          src={assets.events[0]}
          alt="Events"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="relative z-10 text-center px-6">
          <motion.span
            className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            MONSTRA LAB
          </motion.span>
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t("events.title")}
          </motion.h1>
          <motion.p
            className="text-white/50 text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {t("events.subtitle")}
          </motion.p>
        </div>
      </section>

      <section className="bg-black py-24 md:py-32">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {eventImages.map((src, i) => (
              <motion.div
                key={src}
                className={`overflow-hidden ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""} ${i === 3 ? "lg:col-span-2" : ""}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-5%" }}
              >
                <motion.img
                  src={src}
                  alt={`Event ${i + 1}`}
                  className="w-full h-full object-cover aspect-square"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-24 md:py-32 border-t border-white/5">
        <div className="max-w-[800px] mx-auto px-6 md:px-12">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-white mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {locale === "en" ? "Brand Milestones" : "ブランドマイルストーン"}
          </motion.h2>

          <div className="space-y-12">
            {[
              { year: "2024", event: locale === "en" ? "Monstra Lab Founded" : "モンストララボ設立" },
              { year: "2024", event: locale === "en" ? "First Drop — Unleash Tee Collection" : "ファーストドロップ — アンリッシュTシャツコレクション" },
              { year: "2025", event: locale === "en" ? "First Pop-Up Store" : "初のポップアップストア" },
              { year: "2025", event: locale === "en" ? "Tokyo Fashion Week Debut" : "東京ファッションウィークデビュー" },
              { year: "2026", event: locale === "en" ? "Global Campaign Launch" : "グローバルキャンペーン開始" },
            ].map((item, i) => (
              <motion.div
                key={item.year + i}
                className="flex gap-8 items-start pb-12 border-b border-white/5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="text-brand-red text-sm tracking-[0.2em] font-bold min-w-[60px]">
                  {item.year}
                </span>
                <p className="text-white/70 text-lg">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
