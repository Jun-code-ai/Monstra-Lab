"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { assets } from "@/lib/assetPaths";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

// ─── Video Player (auto-play on viewport intersection) ──────────────────────

function AutoPlayVideo({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      className="w-full h-full object-cover"
    />
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function CampaignHero() {
  const t = useTranslations();
  const heroRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = heroRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        ref={heroRef}
        src={assets.videos[2]}
        poster={assets.models[4]}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <motion.span
          className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {t("campaigns.subtitle")}
        </motion.span>

        <motion.h1
          className="text-7xl md:text-[10rem] font-bold text-white tracking-[0.05em] leading-none mb-6"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          {t("campaigns.title").toUpperCase()}
        </motion.h1>

        <motion.p
          className="text-white/40 text-sm md:text-base tracking-[0.2em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {t("home.campaign.title")}
        </motion.p>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-px h-16 bg-white/20 mx-auto" />
      </motion.div>
    </section>
  );
}

// ─── Campaign Section ────────────────────────────────────────────────────────

interface CampaignData {
  nameKey: string;
  taglineKey: string;
  descriptionKey: string;
  video: string;
  images: string[];
}

function CampaignSection({
  campaign,
  index,
}: {
  campaign: CampaignData;
  index: number;
}) {
  const t = useTranslations();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const sectionOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );
  const y = useTransform(scrollYProgress, [0, 0.2], [80, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div className="mb-12" style={{ opacity: sectionOpacity, y }}>
          <motion.span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-2 block">
            {`Campaign ${String(index + 1).padStart(2, "0")}`}
          </motion.span>

          <motion.h2
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {t(campaign.nameKey)}
          </motion.h2>

          <motion.p
            className="text-white/40 text-sm md:text-base tracking-[0.15em] uppercase mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t(campaign.taglineKey)}
          </motion.p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden mb-8 md:mb-12"
          style={{ opacity: sectionOpacity }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <AutoPlayVideo src={campaign.video} />
          </motion.div>
          <div className="absolute inset-0 border border-white/5 pointer-events-none" />
        </motion.div>

        {/* Supporting Images */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-12"
          style={{ opacity: sectionOpacity }}
        >
          {campaign.images.map((img, i) => (
            <motion.div
              key={img}
              className="relative aspect-[4/5] overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
            >
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/10" />
            </motion.div>
          ))}
        </motion.div>

        {/* Description */}
        <motion.div
          className="max-w-3xl"
          style={{ opacity: sectionOpacity }}
        >
          <motion.div
            className="w-12 h-px bg-brand-red mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          <motion.p
            className="text-white/60 text-base md:text-lg leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t(campaign.descriptionKey)}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Behind The Design ───────────────────────────────────────────────────────

function BehindTheDesign() {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5, 0.8],
    [0, 0.7, 0.7, 1]
  );

  const creativeImages = [
    assets.events[6],
    assets.events[7],
    assets.events[8],
    assets.events[9],
  ];

  return (
    <section
      ref={ref}
      className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden"
    >
      {/* Background collage */}
      <div className="absolute inset-0 opacity-20">
        <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
          <div className="grid grid-cols-2 h-full">
            <img
              src={assets.events[0]}
              alt=""
              className="w-full h-full object-cover"
            />
            <img
              src={assets.events[1]}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/95 to-[#0A0A0A]" />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 block">
            {t("campaigns.title")}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            {t("campaigns.behindDesign.title")}
          </h2>
        </motion.div>

        {/* Split editorial layout */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.p
              className="text-white/50 text-base md:text-lg leading-relaxed font-light"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t("campaigns.behindDesign.body")}
            </motion.p>

            <motion.div
              className="w-16 h-px bg-brand-red"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-3 md:gap-4"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {creativeImages.map((img, i) => (
              <motion.div
                key={img}
                className={`relative overflow-hidden ${
                  i === 0 ? "col-span-2 row-span-1" : "aspect-square"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/20" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function CampaignsPage() {
  const t = useTranslations();
  useSmoothScroll();

  const campaigns: CampaignData[] = [
    {
      nameKey: "campaigns.campaign1.name",
      taglineKey: "campaigns.campaign1.tagline",
      descriptionKey: "campaigns.campaign1.description",
      video: assets.videos[3],
      images: [assets.events[0], assets.events[1], assets.events[2]],
    },
    {
      nameKey: "campaigns.campaign2.name",
      taglineKey: "campaigns.campaign2.tagline",
      descriptionKey: "campaigns.campaign2.description",
      video: assets.videos[4],
      images: [assets.events[3], assets.events[4], assets.events[5]],
    },
    {
      nameKey: "campaigns.campaign3.name",
      taglineKey: "campaigns.campaign3.tagline",
      descriptionKey: "campaigns.campaign3.description",
      video: assets.videos[5],
      images: [assets.events[6], assets.events[7], assets.events[8]],
    },
  ];

  return (
    <main className="bg-[#0A0A0A]">
      <CampaignHero />

      {campaigns.map((campaign, i) => (
        <CampaignSection key={campaign.video} campaign={campaign} index={i} />
      ))}

      {/* Separator */}
      <div className="w-full h-px bg-white/5" />

      <BehindTheDesign />
    </main>
  );
}
