"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { BRAND } from "@/lib/constants";

export default function ContactPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const newErrors: typeof errors = {};

    if (!name) newErrors.name = locale === "en" ? "Name is required" : "名前を入力してください";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = locale === "en" ? "Valid email required" : "有効なメールアドレスを入力してください";
    if (!message) newErrors.message = locale === "en" ? "Message is required" : "メッセージを入力してください";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative min-h-[60vh] bg-black flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,0,0,0.05),transparent_70%)]" />
        <div className="relative z-10 text-center px-6">
          <motion.span
            className="text-brand-red text-xs tracking-[0.3em] uppercase mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            MONSTRA LAB
          </motion.span>
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t("contact.title")}
          </motion.h1>
          <motion.p
            className="text-white/50 text-lg max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {t("contact.subtitle")}
          </motion.p>
        </div>
      </section>

      <section className="bg-black py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-2xl font-bold text-white mb-8 tracking-wider">
                {locale === "en" ? "Get In Touch" : "お問い合わせ"}
              </h2>

              {submitted ? (
                <motion.div
                  className="p-8 border border-brand-red/30 bg-brand-red/5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="text-white text-lg">
                    {locale === "en"
                      ? "Thank you for your message. We will get back to you shortly."
                      : "メッセージを送信しました。近日中にご連絡いたします。"}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-xs tracking-[0.2em] text-white/50 uppercase mb-2">
                      {t("contact.name")}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      aria-required="true"
                      aria-label={t("contact.name")}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/20 focus:border-brand-red outline-none transition-colors"
                      placeholder={locale === "en" ? "Your name" : "お名前"}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-brand-red-light text-xs mt-1" role="alert">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs tracking-[0.2em] text-white/50 uppercase mb-2">
                      {t("contact.email")}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      aria-label={t("contact.email")}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/20 focus:border-brand-red outline-none transition-colors"
                      placeholder="email@example.com"
                    />
                    {errors.email && (
                      <p id="email-error" className="text-brand-red-light text-xs mt-1" role="alert">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs tracking-[0.2em] text-white/50 uppercase mb-2">
                      {t("contact.message")}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      aria-required="true"
                      aria-label={t("contact.message")}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      rows={5}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/20 focus:border-brand-red outline-none transition-colors resize-none"
                      placeholder={locale === "en" ? "Your message" : "メッセージ"}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-brand-red-light text-xs mt-1" role="alert">{errors.message}</p>
                    )}
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full py-4 bg-brand-red text-white text-sm tracking-[0.2em] uppercase hover:bg-red-700 transition-colors"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {t("contact.send")}
                  </motion.button>
                </form>
              )}
            </motion.div>

            <motion.div
              className="space-y-12"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div>
                <h3 className="text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                  {locale === "en" ? "Contact" : "連絡先"}
                </h3>
                <div className="space-y-4 text-white/60">
                  <p>hello@monstralab.com</p>
                  <p>
                    {locale === "en"
                      ? "Tokyo, Japan"
                      : "東京、日本"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                  {locale === "en" ? "Follow" : "フォロー"}
                </h3>
                <div className="flex gap-6">
                  <a href={BRAND.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-sm transition-colors">Instagram</a>
                  <a href={BRAND.socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white text-sm transition-colors">TikTok</a>
                  <a href={`mailto:${locale === "en" ? "hello" : "hello"}@monstralab.com`} className="text-white/60 hover:text-white text-sm transition-colors">Email</a>
                </div>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.2em] text-white/40 uppercase mb-4">
                  {locale === "en" ? "For Collaborations" : "コラボレーション"}
                </h3>
                <p className="text-white/60 text-sm">
                  collaborate@monstralab.com
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-black py-24 border-t border-white/5">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <motion.p
            className="text-2xl md:text-3xl text-white/30 font-light tracking-wider"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {locale === "en"
              ? "Don't fit in. Stand out. Unleash the Monster."
              : "馴染むな。際立て。モンスターを解き放て。"}
          </motion.p>
        </div>
      </section>
    </>
  );
}
