"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { assets } from "@/lib/assetPaths";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

// ─── Hero ────────────────────────────────────────────────────────────────────

function StoresHero() {
  const t = useTranslations();

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <img
          src={assets.interior[0]}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/90" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <motion.span
          className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {t("stores.subtitle")}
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
          {t("stores.title").toUpperCase()}
        </motion.h1>

        <motion.p
          className="text-white/40 text-sm md:text-base tracking-[0.2em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {t("stores.info")}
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

// ─── Asymmetric Gallery ──────────────────────────────────────────────────────

function StoreGallery() {
  const t = useTranslations();
  const galleryImages = [
    assets.interior[1],
    assets.interior[2],
    assets.interior[3],
    assets.interior[4],
    assets.interior[5],
    assets.interior[6],
    assets.interior[7],
  ];

  return (
    <section className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-2 block">
            {t("stores.title")}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            {t("lookbook.subtitle")}
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => {
            let colSpan = "";
            let rowSpan = "";
            let aspect = "aspect-[4/5]";

            // Asymmetric layout variations
            if (i === 0) {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-2";
              aspect = "aspect-[4/5] md:aspect-auto";
            } else if (i === 2) {
              colSpan = "md:col-span-1";
              rowSpan = "md:row-span-1";
              aspect = "aspect-square";
            } else if (i === 5) {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-1";
            }

            return (
              <motion.div
                key={img}
                className={`relative overflow-hidden group ${colSpan} ${rowSpan} ${aspect}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Store Info Cards ────────────────────────────────────────────────────────

interface StoreLocation {
  nameKey: string;
  addressKey: string;
  hoursKey: string;
}

function StoreInfoCard({
  store,
  index,
}: {
  store: StoreLocation;
  index: number;
}) {
  const t = useTranslations();

  return (
    <motion.div
      className="group relative bg-[#0A0A0A] border border-white/10 hover:border-brand-red/50 transition-colors duration-500 p-8 md:p-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
    >
      {/* Red accent border on hover */}
      <div className="absolute top-0 left-0 w-0 h-px bg-brand-red transition-all duration-500 group-hover:w-full" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-brand-red text-xs font-mono">
            {`${String(index + 1).padStart(2, "0")}`}
          </span>
          <div className="w-8 h-px bg-white/20" />
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-brand-red transition-colors duration-500">
          {t(store.nameKey)}
        </h3>

        <div className="space-y-3 text-white/50 text-sm">
          <div className="flex items-start gap-3">
            <svg
              className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>{t(store.addressKey)}</span>
          </div>
          <div className="flex items-start gap-3">
            <svg
              className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{t(store.hoursKey)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StoreInfo() {
  const t = useTranslations();
  const stores: StoreLocation[] = [
    {
      nameKey: "stores.locations.0.name",
      addressKey: "stores.locations.0.address",
      hoursKey: "stores.locations.0.hours",
    },
    {
      nameKey: "stores.locations.1.name",
      addressKey: "stores.locations.1.address",
      hoursKey: "stores.locations.1.hours",
    },
    {
      nameKey: "stores.locations.2.name",
      addressKey: "stores.locations.2.address",
      hoursKey: "stores.locations.2.hours",
    },
    {
      nameKey: "stores.locations.3.name",
      addressKey: "stores.locations.3.address",
      hoursKey: "stores.locations.3.hours",
    },
    {
      nameKey: "stores.locations.4.name",
      addressKey: "stores.locations.4.address",
      hoursKey: "stores.locations.4.hours",
    },
  ];

  return (
    <section className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-2 block">
            {t("stores.title")}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            {t("stores.subtitle")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {stores.map((store, i) => (
            <StoreInfoCard key={store.nameKey} store={store} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Architecture Section ────────────────────────────────────────────────────

function ArchitectureSection() {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftImgScale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);
  const rightImgY = useTransform(scrollYProgress, [0, 0.5], [80, 0]);
  const sectionOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={ref}
      className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-2 block">
            {t("stores.title")}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            {t("stores.architecture.title")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left: Large parallax image */}
          <motion.div
            className="relative overflow-hidden aspect-[4/5]"
            style={{ scale: leftImgScale, opacity: sectionOpacity }}
          >
            <img
              src={assets.interior[8]}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
          </motion.div>

          {/* Right: Editorial content */}
          <motion.div
            className="flex flex-col justify-center"
            style={{ y: rightImgY, opacity: sectionOpacity }}
          >
            <motion.div
              className="w-16 h-px bg-brand-red mb-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />

            <motion.p
              className="text-white/60 text-base md:text-lg leading-relaxed font-light mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t("stores.architecture.body")}
            </motion.p>

            {/* Secondary image */}
            <motion.div
              className="relative overflow-hidden aspect-[16/9] w-full max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <img
                src={assets.interior[9]}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
            </motion.div>

            <motion.div
              className="mt-4 text-[10px] tracking-[0.2em] uppercase text-white/20"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              {t("stores.architecture.caption")}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function StoresPage() {
  useSmoothScroll();

  return (
    <main className="bg-[#0A0A0A]">
      <StoresHero />
      <StoreGallery />
      <StoreInfo />
      <ArchitectureSection />
    </main>
  );
}
