import React from "react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  const { t } = useLanguage();

  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 block">{t.nav.contact}</span>
        <h1 className="text-5xl md:text-6xl font-serif font-light">Get in Touch</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h2 className="text-2xl font-serif mb-6">Send us a message</h2>
          <form className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Name</label>
              <Input className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
              <Input type="email" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Message</label>
              <textarea 
                className="w-full min-h-[100px] resize-none rounded-none border-t-0 border-x-0 border-b border-border bg-transparent px-0 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <Button className="w-full rounded-full h-14 text-xs uppercase tracking-widest">
              Send Message
            </Button>
          </form>
        </motion.div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-12"
        >
          <div>
            <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Customer Service</h3>
            <p className="text-muted-foreground">support@candeller.com</p>
            <p className="text-muted-foreground">+1 (555) 123-4567</p>
            <p className="text-sm text-muted-foreground mt-2">Mon-Fri, 9am-5pm EST</p>
          </div>
          
          <div>
            <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Studio Location</h3>
            <p className="text-muted-foreground">123 Artisan Way</p>
            <p className="text-muted-foreground">Brooklyn, NY 11201</p>
            <p className="text-sm text-muted-foreground mt-2">By appointment only</p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-bold mb-4">Wholesale Inquiries</h3>
            <p className="text-muted-foreground">wholesale@candeller.com</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
};
