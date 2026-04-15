import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Star, Heart, Share2, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "../contexts/LanguageContext";
import { products } from "../data/translations";

export const ProductDetail = () => {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  
  const product = products.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-2xl font-serif mb-4">Product not found</h1>
          <Button asChild variant="outline">
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <Link to="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-12">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="aspect-[4/5] rounded-sm overflow-hidden bg-muted"
        >
          <img 
            src={product.image} 
            alt={product.name[lang]} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">{product.category[lang]}</span>
            <h1 className="text-4xl md:text-5xl font-serif font-light mb-4">{product.name[lang]}</h1>
            <div className="flex items-center gap-4 mb-6">
              <p className="text-xl font-medium">{product.price[lang]}</p>
              <div className="flex items-center gap-1 text-sm text-muted-foreground border-l pl-4">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span>4.9 (128 reviews)</span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {product.description[lang]}
            </p>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col gap-4 mb-8">
            <div className="flex gap-4">
              <Button className="flex-1 rounded-full h-14 text-xs uppercase tracking-widest">
                {t.shop.addToCart}
              </Button>
              <Button variant="outline" size="icon" className="h-14 w-14 rounded-full shrink-0">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-14 w-14 rounded-full shrink-0">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-auto pt-8 border-t">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 mt-0.5 text-muted-foreground" />
              <div>
                <h4 className="text-sm font-medium mb-1">Free Shipping</h4>
                <p className="text-xs text-muted-foreground">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 mt-0.5 text-muted-foreground" />
              <div>
                <h4 className="text-sm font-medium mb-1">Easy Returns</h4>
                <p className="text-xs text-muted-foreground">30-day return policy</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
};
