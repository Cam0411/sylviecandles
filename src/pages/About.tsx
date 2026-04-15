import React from "react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

export const About = () => {
  const { t } = useLanguage();

  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">{t.about.subtitle}</span>
        <h1 className="text-5xl md:text-6xl font-serif font-light">{t.about.title}</h1>
      </motion.div>

      <div className="space-y-12 text-lg leading-relaxed text-muted-foreground">
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {t.about.content1}
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="aspect-video w-full rounded-sm overflow-hidden my-12"
        >
          <img 
            src="https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?auto=format&fit=crop&q=80&w=1200" 
            alt="Candle making" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {t.about.content2}
        </motion.p>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {t.about.content3}
        </motion.p>
      </div>
    </main>
  );
};
