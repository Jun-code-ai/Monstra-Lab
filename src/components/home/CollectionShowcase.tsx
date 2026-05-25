"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { PRODUCTS } from "@/lib/constants";

export default function CollectionShowcase() {
  const locale = useLocale();
  const t = useTranslations();

  return (
    <section className="relative bg-black py-24 md:py-32">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 block">
            {t("collections.title")}
          </motion.span>
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-white"
            initial={{ y: 40 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t("home.collections.title")}
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-10%" }}
            >
              <Link
                href={`/${locale}/collections/${product.id}`}
                className="group block relative aspect-[3/4] overflow-hidden bg-zinc-900"
              >
                <motion.img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-white text-lg font-bold tracking-wider">
                    {product.name}
                  </h3>
                  <p className="text-white/60 text-sm mt-1">{product.price}</p>
                </div>
                <motion.div
                  className="absolute top-0 left-0 w-full h-px bg-brand-red origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.15 + 0.5 }}
                  viewport={{ once: true }}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Link
            href={`/${locale}/collections`}
            className="inline-block text-xs tracking-[0.3em] uppercase text-white/50 hover:text-white border-b border-white/20 hover:border-brand-red pb-2 transition-all duration-300"
          >
            {t("home.collections.cta")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
