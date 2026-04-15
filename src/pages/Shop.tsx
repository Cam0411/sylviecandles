import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "../contexts/LanguageContext";
import { products } from "../data/translations";

export const Shop = () => {
  const { t, lang } = useLanguage();

  return (
    <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4">{t.shop.title}</h1>
          <p className="text-muted-foreground">{products.length} {t.shop.title}</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-full px-6 text-xs uppercase tracking-widest border-primary/20">
            {t.shop.filters}
          </Button>
          <Button variant="outline" className="rounded-full px-6 text-xs uppercase tracking-widest border-primary/20">
            {t.shop.sort}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: idx * 0.05, duration: 0.5 }}
          >
            <Card className="group border-none bg-transparent shadow-none overflow-hidden">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-muted mb-6">
                <Link to={`/product/${product.id}`}>
                  <img 
                    src={product.image} 
                    alt={product.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <Button variant="secondary" size="icon" className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <Button className="w-full rounded-full bg-white text-black hover:bg-white/90 text-[10px] uppercase tracking-widest py-6">
                    {t.shop.addToCart}
                  </Button>
                </div>
              </div>
              <CardContent className="p-0">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{product.category[lang]}</span>
                  <div className="flex items-center gap-1 text-[10px]">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="font-medium">4.9</span>
                  </div>
                </div>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-lg font-serif mb-1 group-hover:underline underline-offset-4 transition-all">{product.name[lang]}</h3>
                </Link>
                <p className="text-sm font-medium">{product.price[lang]}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </main>
  );
};
