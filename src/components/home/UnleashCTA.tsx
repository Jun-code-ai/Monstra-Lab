"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export default function UnleashCTA() {
  const locale = useLocale();
  const t = useTranslations();

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,0,0,0.08),transparent_70%)]" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-brand-red text-xs tracking-[0.3em] uppercase mb-6">
            MONSTRA LAB
          </p>
          <motion.h2
            className="text-5xl md:text-8xl lg:text-[12rem] font-bold text-white leading-none tracking-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {t("home.cta.title")}
          </motion.h2>
        </motion.div>

        <motion.p
          className="text-white/40 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {locale === "en"
            ? "Everyone has a monster inside. A unique voice, an untamed creativity. Stop holding back. It's time to unleash."
            : "誰もが内なるモンスターを持っている。それはあなただけの声、飼い慣らされていない創造性。もう抑えないで。解き放つ時だ。"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Link
            href={`/${locale}/collections`}
            className="inline-block group relative px-12 py-5 text-sm tracking-[0.25em] uppercase text-white bg-brand-red hover:bg-red-700 transition-colors duration-300"
          >
            <span className="relative z-10">{t("home.cta.button")}</span>
            <motion.span
              className="absolute inset-0 bg-white"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.4 }}
              style={{ originX: 0 }}
            />
          </Link>
        </motion.div>

        <motion.div
          className="mt-20 flex items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {["BOLD", "EXPERIMENTAL", "REBELLIOUS", "CREATIVE"].map((word, i) => (
            <motion.span
              key={word}
              className="text-[10px] tracking-[0.3em] text-white/20"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.3 + i * 0.1 }}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
