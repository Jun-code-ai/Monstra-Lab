"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { BRAND } from "@/lib/constants";

export default function Footer() {
  const locale = useLocale();

  return (
    <footer className="bg-black border-t border-white/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <h3 className="text-xl font-bold tracking-[0.2em] text-white mb-4">
              MONSTRA LAB
            </h3>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              {locale === "en"
                ? "A creative laboratory for bold minds. Unleash your inner monster."
                : "大胆な精神のための創造的実験室。内なるモンスターを解き放て。"}
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/60 mb-4">
              {locale === "en" ? "Navigate" : "ナビゲート"}
            </h4>
            <div className="flex flex-col gap-2">
              {["Home", "About", "Collections", "Lookbook", "Campaigns", "Stores", "Events", "Contact"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`/${locale}/${item === "Home" ? "" : item.toLowerCase()}`}
                    className="text-white/40 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white/60 mb-4">
              {locale === "en" ? "Connect" : "接続"}
            </h4>
            <div className="flex gap-4">
              <a
                href={BRAND.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-brand-red text-sm transition-colors"
              >
                Instagram
              </a>
              <a
                href={BRAND.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-brand-red text-sm transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wider">
            {new Date().getFullYear()} MONSTRA LAB. {locale === "en" ? "All rights reserved." : "全著作権所有。"}
          </p>
          <p className="text-white/20 text-xs tracking-[0.3em]">
            UNLEASH THE MONSTER
          </p>
        </div>
      </div>
    </footer>
  );
}
