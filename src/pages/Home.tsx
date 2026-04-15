import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "../contexts/LanguageContext";
import { products } from "../data/translations";

export const Home = () => {
  const { t, lang } = useLanguage();

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1596433809252-260c2745dfdd?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Candle" 
            className="w-full h-full object-cover brightness-[0.85]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="text-xs uppercase tracking-[0.5em] font-medium mb-6 block">{t.hero.subtitle}</span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-light leading-none mb-8 tracking-tight">
              {t.hero.title1} <br />
              <span className="italic">{t.hero.title2}</span>
            </h1>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="rounded-full px-10 py-7 text-xs uppercase tracking-widest bg-white text-black hover:bg-white/90">
                <Link to="/shop">{t.hero.shopBtn}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-full px-10 py-7 text-xs uppercase tracking-widest border-white text-white hover:bg-white hover:text-black">
                <Link to="/shop">{t.hero.discoverBtn}</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">{t.hero.scroll}</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 lg:py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">{t.featured.subtitle}</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">{t.featured.title}</h2>
          </div>
          <Link to="/shop" className="group flex items-center gap-2 text-xs uppercase tracking-widest font-medium border-b border-primary/20 pb-1">
            {t.featured.viewAll}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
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
                      {t.featured.quickAdd}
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
      </section>

      {/* The Craft Section */}
      <section className="bg-secondary/30 py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="relative z-10 aspect-square rounded-sm overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Candle making process" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square rounded-sm overflow-hidden border-[12px] border-background z-20 hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1595122245592-45429785de18?auto=format&fit=crop&q=80&w=800" 
                  alt="Artisanal detail" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-12 -left-12 text-[180px] font-serif text-primary/5 select-none pointer-events-none hidden lg:block">
                Craft
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6 block">{t.craft.subtitle}</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 leading-tight">
                {t.craft.title1} <br />
                <span className="italic">{t.craft.title2}</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg">
                {t.craft.desc}
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div>
                  <h4 className="font-serif text-xl mb-2">{t.craft.waxTitle}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{t.craft.waxDesc}</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">{t.craft.scentTitle}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{t.craft.scentDesc}</p>
                </div>
              </div>
              <Button variant="outline" asChild className="rounded-full px-10 py-7 text-xs uppercase tracking-widest border-primary/20">
                <Link to="/about">{t.craft.learnBtn}</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 mb-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif italic font-light mb-12 leading-snug">
            {t.testimonial.quote}
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full overflow-hidden mb-4">
              <img src="https://i.pravatar.cc/150?u=1" alt="Customer" referrerPolicy="no-referrer" />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold">{t.testimonial.author}</span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{t.testimonial.role}</span>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 lg:py-32 px-6 border-t">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">{t.newsletter.title}</h2>
            <p className="text-muted-foreground max-w-md">
              {t.newsletter.desc}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder={t.newsletter.placeholder}
              className="rounded-full h-14 px-8 bg-muted/50 border-none focus-visible:ring-primary/20"
            />
            <Button className="rounded-full h-14 px-10 text-xs uppercase tracking-widest">
              {t.newsletter.btn}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};
