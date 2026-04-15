import React from "react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "@/components/ui/button";

export const Services = () => {
  const { t } = useLanguage();

  return (
    <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">{t.nav.services}</span>
        <h1 className="text-5xl md:text-6xl font-serif font-light">Elevate Your Experience</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="aspect-[4/3] rounded-sm overflow-hidden"
        >
          <img 
            src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&q=80&w=1200" 
            alt="Corporate Gifts" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-6">{t.nav.corporateGifts}</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Create lasting impressions with our bespoke corporate gifting service. Whether you're showing appreciation to clients, celebrating team milestones, or planning an event, our artisanal candles offer a touch of luxury and thoughtfulness. We provide custom labeling, specialized packaging, and curated scent profiles to align with your brand identity.
          </p>
          <Button variant="outline" className="rounded-full px-8 h-12 text-xs uppercase tracking-widest">
            Inquire Now
          </Button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-row-reverse">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:order-2 aspect-[4/3] rounded-sm overflow-hidden"
        >
          <img 
            src="https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?auto=format&fit=crop&q=80&w=1200" 
            alt="Candle Workshop" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:order-1"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-6">{t.nav.workshops}</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Immerse yourself in the art of candle making. Our intimate workshops guide you through the entire process, from understanding fragrance notes and blending oils to pouring your own custom candle. Perfect for team building, private parties, or a unique weekend experience in our Brooklyn studio.
          </p>
          <Button variant="outline" className="rounded-full px-8 h-12 text-xs uppercase tracking-widest">
            Book a Session
          </Button>
        </motion.div>
      </div>
    </main>
  );
};
