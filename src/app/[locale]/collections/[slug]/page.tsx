"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { PRODUCTS } from "@/lib/constants";

export default function ProductDetailPage() {
  useSmoothScroll();
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const slug = params.slug as string;

  const product = PRODUCTS.find((p) => p.id === slug);
  const [selectedSize, setSelectedSize] = useState<string>("");

  const addToCartRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = addToCartRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
    el.style.transform = `translate(${dx * 10}px, ${dy * 10}px)`;
  };

  const handleMouseLeave = () => {
    const el = addToCartRef.current;
    if (el) el.style.transform = "translate(0px, 0px)";
  };

  // --- Not Found ---
  if (!product) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <motion.div
          className="text-center px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-hijack text-white mb-6">
            Product Not Found
          </h1>
          <p className="text-white/50 text-sm tracking-[0.2em] uppercase mb-8">
            The product you are looking for does not exist.
          </p>
          <Link
            href={`/${locale}/collections`}
            className="inline-block text-xs tracking-[0.3em] uppercase text-white/50 hover:text-white border-b border-white/20 hover:border-brand-red pb-2 transition-all duration-300"
          >
            Back to Collections
          </Link>
        </motion.div>
      </div>
    );
  }

  // --- Related Products ---
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  // --- "The Moment" hardcoded editorial text, locale-aware ---
  const moment =
    locale === "jp"
      ? {
          title: "THE MOMENT",
          body: "勇気と恐怖の狭間で、変容は始まる。Monstra Labのすべてのコレクションは、未知の領域への招待状。慣れ親しんだ殻を破り、野性的で飼いならされない自分自身を受け入れるための誘い。これは単なる衣服ではない。これは、覚醒だ。",
        }
      : {
          title: "THE MOMENT",
          body: "In the space between courage and fear, transformation begins. Every collection from Monstra Lab is an invitation to step into the unknown — to shed the familiar and embrace the raw, untamed version of yourself. This is not just fashion. This is a metamorphosis.",
        };

  return (
    <>
      {/* ===== PRODUCT DETAIL ===== */}
      <section className="bg-black py-16 md:py-24">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <Link
              href={`/${locale}/collections`}
              className="text-white/30 hover:text-white text-xs tracking-[0.2em] uppercase transition-colors duration-300"
            >
              &larr; {t("collections.title")}
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            {/* ===== LEFT: Image Gallery ===== */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {product.images.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="relative overflow-hidden bg-zinc-900"
                >
                  <motion.img
                    src={src}
                    alt={`${product.name} - Image ${i + 1}`}
                    className="w-full object-cover"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* ===== RIGHT: Product Info ===== */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col lg:sticky lg:top-24 lg:self-start"
            >
              <span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4">
                {product.category}
              </span>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {product.name}
              </h1>

              <p className="text-3xl md:text-4xl font-bold text-white mb-10">
                {product.price}
              </p>

              {/* Size Selector */}
              <div className="mb-10">
                <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4">
                  {t("product.size")}
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 text-sm tracking-wider uppercase border transition-all duration-300 ${
                        selectedSize === size
                          ? "bg-white text-black border-white"
                          : "bg-transparent text-white/60 border-white/20 hover:text-white hover:border-white/50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart — magnetic hover */}
              <button
                ref={addToCartRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="w-full bg-brand-red text-white py-4 px-8 text-sm tracking-[0.25em] uppercase font-bold transition-colors duration-300 hover:bg-brand-deepred will-change-transform"
              >
                {t("product.addToCart")}
              </button>

              {/* Description */}
              <div className="mt-12 pt-10 border-t border-white/10">
                <h3 className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4">
                  {t("product.description")}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {t("product.details")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== THE MOMENT ===== */}
      <section className="relative bg-brand-black py-32 md:py-48 overflow-hidden">
        {/* Subtle decorative line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-brand-red to-transparent" />

        <div className="max-w-[1800px] mx-auto px-6 md:px-12 text-center">
          <motion.h2
            className="text-5xl md:text-8xl font-hijack text-white mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {moment.title}
          </motion.h2>

          <motion.div
            className="w-12 h-0.5 bg-brand-red mx-auto mb-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          />

          <motion.p
            className="text-white/50 text-base md:text-lg max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {moment.body}
          </motion.p>
        </div>
      </section>

      {/* ===== RELATED PRODUCTS ===== */}
      {relatedProducts.length > 0 && (
        <section className="bg-black py-24 md:py-32">
          <div className="max-w-[1800px] mx-auto px-6 md:px-12">
            <motion.h2
              className="text-xl md:text-3xl font-bold text-white mb-16 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {t("home.collections.title")}
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true, margin: "-10%" }}
                >
                  <Link
                    href={`/${locale}/collections/${p.id}`}
                    className="group block relative aspect-[3/4] overflow-hidden bg-zinc-900"
                  >
                    <motion.img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <h3 className="text-white text-lg font-bold tracking-wider">
                        {p.name}
                      </h3>
                      <p className="text-white/60 text-sm mt-1">{p.price}</p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                      <h3 className="text-white text-base font-bold tracking-wider">
                        {p.name}
                      </h3>
                      <p className="text-white/60 text-sm mt-1">{p.price}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
