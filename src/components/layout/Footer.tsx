import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "../../contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-serif tracking-[0.3em] font-light mb-8 block">
              CANDÉLLER
            </Link>
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
              {t.footer.desc}
            </p>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8">{t.footer.shop}</h4>
            <ul className="flex flex-col gap-4 text-sm text-primary-foreground/60">
              {t.footer.shopLinks.map(link => (
                <li key={link}><Link to="/shop" className="hover:text-white transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8">{t.footer.about}</h4>
            <ul className="flex flex-col gap-4 text-sm text-primary-foreground/60 mb-8">
              {t.footer.aboutLinks.map(link => (
                <li key={link}><Link to="/about" className="hover:text-white transition-colors">{link}</Link></li>
              ))}
            </ul>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8">{t.footer.services}</h4>
            <ul className="flex flex-col gap-4 text-sm text-primary-foreground/60">
              {t.footer.servicesLinks.map(link => (
                <li key={link}><Link to="/services" className="hover:text-white transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8">{t.footer.contact}</h4>
            <ul className="flex flex-col gap-4 text-sm text-primary-foreground/60">
              {t.footer.contactLinks.map(link => (
                <li key={link}><Link to="/contact" className="hover:text-white transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-8">{t.footer.follow}</h4>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        
        <Separator className="bg-white/10 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-primary-foreground/40">
          <p>{t.footer.rights}</p>
          <div className="flex gap-8">
            <Link to="/about" className="hover:text-white transition-colors">{t.footer.privacy}</Link>
            <Link to="/about" className="hover:text-white transition-colors">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
