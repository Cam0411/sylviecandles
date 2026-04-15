import React from "react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

export const Blog = () => {
  const { t } = useLanguage();

  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">{t.nav.blog}</span>
        <h1 className="text-5xl md:text-6xl font-serif font-light">{t.nav.candleTips}</h1>
      </motion.div>

      <div className="space-y-12 text-lg leading-relaxed text-muted-foreground">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="aspect-video w-full rounded-sm overflow-hidden mb-8"
        >
          <img 
            src="https://images.unsplash.com/photo-1608528577891-eb055944f2e7?auto=format&fit=crop&q=80&w=1200" 
            alt="Candle care" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h2 className="text-2xl font-serif text-foreground mb-4">1. Trim the Wick</h2>
          <p>Before every burn, trim your wick to 1/4 inch. This prevents the flame from becoming too large, reduces soot, and ensures a cleaner, longer burn.</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <h2 className="text-2xl font-serif text-foreground mb-4">2. The First Burn is Crucial</h2>
          <p>When lighting your candle for the first time, allow it to burn until the wax melts completely across the surface. This prevents "tunneling" and ensures an even burn for the life of the candle.</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h2 className="text-2xl font-serif text-foreground mb-4">3. Keep it Clean</h2>
          <p>Keep the wax pool free of wick trimmings, matches, and debris at all times.</p>
        </motion.div>
      </div>
    </main>
  );
};
