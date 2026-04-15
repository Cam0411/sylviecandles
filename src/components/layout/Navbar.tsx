import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  ChevronDown,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "../../contexts/LanguageContext";

const NavItem: React.FC<{ title: string, items: { label: string, href: string }[] }> = ({ title, items }) => (
  <div className="relative group">
    <button className="flex items-center gap-1 hover:opacity-50 transition-opacity py-4">
      {title} <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
    </button>
    <div className="absolute top-[calc(100%-0.5rem)] left-0 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
      <div className="bg-background/95 backdrop-blur-md border border-border/50 p-4 rounded-sm min-w-[200px] flex flex-col gap-3 shadow-xl">
        {items.map(item => (
          <Link key={item.label} to={item.href} className="text-sm hover:text-muted-foreground transition-colors font-sans normal-case tracking-normal">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, t, toggleLanguage } = useLanguage();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuData = [
    {
      title: t.nav.shop,
      items: [
        { label: t.nav.luxuryCandles, href: "/shop" },
        { label: t.nav.aromatherapyCandles, href: "/shop" },
        { label: t.nav.giftSets, href: "/shop" },
        { label: t.nav.candleAccessories, href: "/shop" },
        { label: t.nav.explore, href: "/shop" },
        { label: t.nav.newArrivals, href: "/shop" },
        { label: t.nav.bestSellers, href: "/shop" },
        { label: t.nav.onSale, href: "/shop" },
      ]
    },
    {
      title: t.nav.aboutUs,
      items: [
        { label: t.nav.ourStory, href: "/about" },
        { label: t.nav.safetyIngredients, href: "/about" },
      ]
    },
    {
      title: t.nav.scentJournal,
      items: [
        { label: t.nav.candleCareTips, href: "/journal" },
        { label: t.nav.scentMeanings, href: "/journal" },
      ]
    },
    {
      title: t.nav.services,
      items: [
        { label: t.nav.corporateGifts, href: "/services" },
        { label: t.nav.workshops, href: "/services" },
      ]
    },
    {
      title: t.nav.contact,
      items: [
        { label: t.nav.faq, href: "/contact" },
        { label: t.nav.shippingInfo, href: "/contact" },
        { label: t.nav.howToOrder, href: "/contact" },
        { label: t.nav.loyaltyClub, href: "/contact" },
      ]
    }
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 flex items-center justify-between ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger 
            render={
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            }
          />
          <SheetContent side="left" className="w-[300px] sm:w-[400px] overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="text-2xl font-serif tracking-widest">CANDÉLLER</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col mt-8 w-full">
              <Accordion type="single" collapsible className="w-full">
                {menuData.map((menu, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-b-0">
                    <AccordionTrigger className="text-lg font-medium hover:text-muted-foreground transition-colors hover:no-underline py-4">
                      {menu.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-3 pl-4 pb-2">
                        {menu.items.map(item => (
                          <Link 
                            key={item.label} 
                            to={item.href} 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-muted-foreground hover:text-foreground transition-colors text-base"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </SheetContent>
        </Sheet>
        
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[10px] xl:text-xs uppercase tracking-[0.2em] font-medium">
          {menuData.slice(0, 3).map(menu => (
            <NavItem key={menu.title} title={menu.title} items={menu.items} />
          ))}
        </div>
      </div>

      <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-2xl lg:text-3xl font-serif tracking-[0.3em] font-light">
        CANDÉLLER
      </Link>

      <div className="flex items-center gap-4 lg:gap-6">
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[10px] xl:text-xs uppercase tracking-[0.2em] font-medium mr-2 xl:mr-4">
          {menuData.slice(3, 5).map(menu => (
            <NavItem key={menu.title} title={menu.title} items={menu.items} />
          ))}
        </div>
        <Button variant="ghost" size="icon" onClick={toggleLanguage} className="hidden sm:flex" title="Change Language">
          <Globe className="w-4 h-4 mr-1" />
          <span className="text-[10px] font-bold uppercase">{lang}</span>
        </Button>
        <Button variant="ghost" size="icon" className="hidden sm:flex">
          <Search className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingBag className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </Button>
        <div className="hidden lg:block">
          <Button variant="outline" className="rounded-full px-6 text-xs uppercase tracking-widest border-primary/20">
            {t.nav.account}
          </Button>
        </div>
      </div>
    </nav>
  );
};
