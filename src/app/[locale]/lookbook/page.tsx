"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { assets } from "@/lib/assetPaths";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

// ─── Hero ────────────────────────────────────────────────────────────────────

function LookbookHero() {
  const t = useTranslations();

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <img
          src={assets.models[5]}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/90" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <motion.span
          className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {t("lookbook.subtitle")}
        </motion.span>

        <motion.h1
          className="text-7xl md:text-[12rem] font-bold text-white tracking-[0.05em] leading-none"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          {t("lookbook.title").toUpperCase()}
        </motion.h1>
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

// ─── Typography Moment ──────────────────────────────────────────────────────

function TypographyMoment({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full bg-[#0A0A0A] flex items-center justify-center overflow-hidden"
    >
      <motion.h2
        className="text-4xl md:text-7xl lg:text-[8rem] font-bold text-white text-center leading-[0.9] px-6 max-w-6xl select-none tracking-tight"
        style={{ opacity, scale }}
      >
        {text}
      </motion.h2>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-24 h-px bg-white/10" />
    </section>
  );
}

// ─── Spread 1: Full Bleed ───────────────────────────────────────────────────

function FullBleedSpread({
  image,
  index,
}: {
  image: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );
  const y = useTransform(scrollYProgress, [0, 0.5], [60, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-8 md:left-16 z-10"
        style={{ opacity, y }}
      >
        <span className="inline-block text-brand-red text-xs tracking-[0.3em] uppercase mb-2">
          {`${String(index + 1).padStart(2, "0")}`}
        </span>
        <div className="w-16 h-px bg-white/20" />
      </motion.div>
    </section>
  );
}

// ─── Spread 2: Side by Side ─────────────────────────────────────────────────

function SideBySideSpread({
  left,
  right,
  index,
}: {
  left: string;
  right: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );
  const xL = useTransform(scrollYProgress, [0, 0.5], [-80, 0]);
  const xR = useTransform(scrollYProgress, [0, 0.5], [80, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <motion.div className="flex h-full w-full" style={{ opacity }}>
        <motion.div
          className="relative w-1/2 h-full overflow-hidden"
          style={{ x: xL }}
        >
          <motion.img
            src={left}
            alt=""
            className="w-full h-full object-cover"
            style={{ scale: imgScale }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/10" />
        </motion.div>

        <motion.div
          className="relative w-1/2 h-full overflow-hidden"
          style={{ x: xR }}
        >
          <motion.img
            src={right}
            alt=""
            className="w-full h-full object-cover"
            style={{ scale: imgScale }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/50 via-transparent to-black/10" />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        style={{ opacity }}
      >
        <span className="inline-block text-brand-red text-xs tracking-[0.3em] uppercase">
          {`${String(index + 1).padStart(2, "0")}`}
        </span>
        <div className="w-16 h-px bg-white/20 mx-auto mt-2" />
      </motion.div>
    </section>
  );
}

// ─── Spread 3: Large + Offset Overlay ───────────────────────────────────────

function OverlaySpread({
  main,
  overlay,
  index,
}: {
  main: string;
  overlay: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const mainScale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);
  const overlayY = useTransform(scrollYProgress, [0, 0.5], [120, 0]);
  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0, 1, 1, 0]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <motion.div className="absolute inset-0" style={{ scale: mainScale }}>
        <img src={main} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-8 md:bottom-16 md:right-16 w-[45vw] md:w-[35vw] aspect-[3/4] overflow-hidden shadow-2xl z-10 border border-white/5"
        style={{ y: overlayY, opacity: overlayOpacity }}
      >
        <img src={overlay} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div className="absolute top-12 left-8 md:left-16 z-10" style={{ opacity }}>
        <span className="text-brand-red text-xs tracking-[0.3em] uppercase">
          {`${String(index + 1).padStart(2, "0")}`}
        </span>
      </motion.div>
    </section>
  );
}

// ─── Spread 4: Watermark ────────────────────────────────────────────────────

function WatermarkSpread({
  image,
  index,
}: {
  image: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [120, 0]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 0.12, 0.12, 0]
  );
  const infoOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      <motion.h2
        className="absolute inset-0 flex items-center justify-center text-[clamp(4rem,18vw,14rem)] font-bold text-white select-none pointer-events-none tracking-[0.03em]"
        style={{ y: textY, opacity: textOpacity }}
      >
        MONSTRA LAB
      </motion.h2>

      <motion.div
        className="absolute bottom-12 left-8 md:left-16 z-10"
        style={{ opacity: infoOpacity }}
      >
        <span className="text-brand-red text-xs tracking-[0.3em] uppercase">
          {`${String(index + 1).padStart(2, "0")}`}
        </span>
        <div className="w-16 h-px bg-white/20 mt-2" />
      </motion.div>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function LookbookPage() {
  const t = useTranslations();
  useSmoothScroll();

  return (
    <main className="bg-[#0A0A0A]">
      <LookbookHero />

      <TypographyMoment text={t("lookbook.quote1")} />

      <FullBleedSpread image={assets.models[0]} index={0} />

      <TypographyMoment text={t("lookbook.quote2")} />

      <SideBySideSpread
        left={assets.models[2]}
        right={assets.models[3]}
        index={1}
      />

      <TypographyMoment text={t("lookbook.quote3")} />

      <OverlaySpread
        main={assets.models[6]}
        overlay={assets.models[7]}
        index={2}
      />

      <TypographyMoment text={t("lookbook.quote4")} />

      <WatermarkSpread image={assets.models[8]} index={3} />
    </main>
  );
}
