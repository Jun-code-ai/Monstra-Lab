"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { PRODUCTS } from "@/lib/constants";

const FILTERS = ["all", "shirts", "hoodies", "accessories"] as const;

export default function CollectionsPage() {
  useSmoothScroll();
  const t = useTranslations();
  const locale = useLocale();
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "shirts") return product.category === "T-Shirts";
    if (activeFilter === "hoodies") return product.category === "Hoodies";
    if (activeFilter === "accessories") return product.category === "Accessories";
    return true;
  });

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative bg-black pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-6xl md:text-9xl font-hijack text-white tracking-wider"
          >
            COLLECTIONS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/50 text-sm md:text-base tracking-[0.3em] uppercase mt-4"
          >
            {t("collections.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* ===== FILTER BAR ===== */}
      <section className="bg-brand-black border-t border-white/5 border-b border-white/5">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="flex flex-wrap gap-3 py-6">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="relative px-6 py-2.5 text-xs tracking-[0.2em] uppercase rounded-full transition-all duration-300"
                style={{
                  color:
                    activeFilter === filter ? "#FAFAFA" : "rgba(255,255,255,0.5)",
                  border: `1px solid ${
                    activeFilter === filter ? "#CC0000" : "rgba(255,255,255,0.2)"
                  }`,
                }}
              >
                {activeFilter === filter && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="absolute inset-0 bg-brand-red rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 35,
                    }}
                  />
                )}
                <span className="relative z-10">
                  {t(`collections.filter.${filter}`)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCT GRID ===== */}
      <section className="bg-black py-16 md:py-24">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true, margin: "-10%" }}
                  className={
                    i === 0 || i === 3
                      ? "md:col-span-2 md:row-span-2"
                      : ""
                  }
                >
                  <Link
                    href={`/${locale}/collections/${product.id}`}
                    className="group block relative w-full h-full min-h-[300px] md:min-h-[400px] overflow-hidden bg-zinc-900"
                  >
                    <motion.img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{
                        duration: 0.7,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500" />

                    {/* Hover info */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-white/50 text-xs tracking-[0.2em] uppercase mb-1">
                        {product.category}
                      </span>
                      <h3 className="text-white text-lg font-bold tracking-wider">
                        {product.name}
                      </h3>
                      <p className="text-white/60 text-sm mt-1">
                        {product.price}
                      </p>
                    </div>

                    {/* Always-visible bottom gradient info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                      <h3 className="text-white text-base font-bold tracking-wider">
                        {product.name}
                      </h3>
                      <p className="text-white/60 text-sm mt-1">
                        {product.price}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-white/30 text-sm tracking-[0.2em] uppercase py-32"
            >
              No products found
            </motion.p>
          )}
        </div>
      </section>
    </>
  );
}
