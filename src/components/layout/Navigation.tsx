"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { NAV_ITEMS, BRAND } from "@/lib/constants";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const switchLocale = locale === "en" ? "jp" : "en";
  const cleanPath = pathname.replace(`/${locale}`, "") || "/";

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 transition-colors duration-500 ${
          scrolled ? "bg-black/90 backdrop-blur-xl" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <nav className="flex items-center justify-between h-20 max-w-[1800px] mx-auto">
          <Link
            href={`/${locale}`}
            className="text-white font-bold text-xl tracking-[0.2em] hover:text-brand-red transition-colors z-50"
          >
            MONSTRA LAB
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const itemPath = `/${locale}${item.href === "/" ? "" : item.href}`;
              const isActive = pathname === itemPath;
              return (
                <Link
                  key={item.key}
                  href={itemPath}
                  className={`relative text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-brand-red"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href={`/${switchLocale}${cleanPath}`}
              className="text-xs tracking-[0.15em] text-white/50 hover:text-white transition-colors ml-4 pl-4 border-l border-white/20"
            >
              {switchLocale.toUpperCase()}
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden z-50 w-11 h-11 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-white"
            />
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-px bg-white"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-white"
            />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-6 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {NAV_ITEMS.map((item, i) => {
              const itemPath = `/${locale}${item.href === "/" ? "" : item.href}`;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={itemPath}
                    className="text-2xl font-bold tracking-[0.15em] text-white hover:text-brand-red transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: NAV_ITEMS.length * 0.05 }}
            >
              <Link
                href={`/${switchLocale}${cleanPath}`}
                className="text-lg tracking-[0.15em] text-white/50 hover:text-white transition-colors mt-4"
                onClick={() => setIsOpen(false)}
              >
                {switchLocale.toUpperCase()}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
