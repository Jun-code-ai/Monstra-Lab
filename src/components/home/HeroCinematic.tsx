"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { assets } from "@/lib/assetPaths";

export default function HeroCinematic() {
  const locale = useLocale();
  const t = useTranslations();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || isMobile) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [isMobile]);

  const revealChars = "UNLEASH THE MONSTER".split("");

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {isMobile ? (
        <img
          src={assets.models[0]}
          alt="Monstra Lab"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          src={assets.videos[0]}
          poster={assets.models[0]}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/90" />
      <div className="absolute inset-0 bg-black/20" />

      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-[clamp(3rem,8vw,10rem)] font-bold tracking-[0.05em] text-white leading-none mb-6"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
          >
            MONSTRA LAB
          </motion.h1>

          <motion.div
            className="flex justify-center gap-[0.15em] overflow-hidden mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {revealChars.map((char, i) => (
              <motion.span
                key={i}
                className="text-sm md:text-lg tracking-[0.3em] text-white/60 font-light"
                initial={{ y: 40 }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.9 + i * 0.04,
                  duration: 0.6,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
          >
            <Link
              href={`/${locale}/collections`}
              className="inline-block group relative px-10 py-4 text-sm tracking-[0.2em] uppercase text-white border border-white/30 hover:border-brand-red transition-colors duration-500"
            >
              <span className="relative z-10">{t("home.hero.cta")}</span>
              <motion.span
                className="absolute inset-0 bg-brand-red"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                style={{ originX: 0 }}
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: 3, ease: "easeInOut" }}
      >
        <div className="w-px h-12 bg-white/30 mx-auto" />
        <span className="block text-[10px] tracking-[0.3em] text-white/30 mt-2 uppercase">
          {locale === "en" ? "Scroll" : "スクロール"}
        </span>
      </motion.div>
    </section>
  );
}
