"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Hero() {
  const { t } = useLanguage();
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], ["0%", "50%"]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-pearl pt-20">
      {/* Animated Clouds Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
      >
        <motion.div
          animate={{
            x: ["-20%", "20%", "-20%"],
            y: ["-10%", "10%", "-10%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 left-0 w-[150%] h-[150%] bg-gradient-to-tr from-sage-light/60 via-transparent to-sage/40 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: ["20%", "-20%", "20%"],
            y: ["10%", "-10%", "10%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-[20%] -right-[20%] w-[120%] h-[120%] bg-gradient-to-bl from-gold-light/30 via-transparent to-sage-dark/20 rounded-full blur-[120px]"
        />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-sage-dark font-medium tracking-widest uppercase text-sm mb-6 block">
            {t.hero.subtitle}
          </span>
          <h1 
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-stone-900 leading-tight mb-8"
            dangerouslySetInnerHTML={{ __html: t.hero.title }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-stone-900/20">
            {t.hero.cta_primary}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto bg-white/50 backdrop-blur border border-stone-300 text-stone-900 px-8 py-4 rounded-full font-medium hover:bg-white transition-all shadow-sm">
            {t.hero.cta_secondary}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
