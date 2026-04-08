"use client";
import { useState, useEffect } from "react";
import { Menu, X, Calendar, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => {
    setLang(lang === "sq" ? "en" : "sq");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-pearl/80 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-2xl font-bold text-stone-900 tracking-wider">
            A.S.S
          </span>
          <span className="text-[10px] tracking-widest text-stone-500 uppercase">
            Dental Clinic
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide">
          <a href="#about" className="hover:text-sage-dark transition-colors">
            {t.nav.studio}
          </a>
          <a href="#services" className="hover:text-sage-dark transition-colors">
            {t.nav.services}
          </a>
          <a href="#reviews" className="hover:text-sage-dark transition-colors">
            {t.nav.reviews}
          </a>
          <button 
            onClick={toggleLang} 
            className="flex items-center gap-1 hover:text-sage-dark font-medium transition-colors"
          >
            <Globe className="w-4 h-4" /> {lang.toUpperCase()}
          </button>
          <button className="bg-sage text-stone-900 px-6 py-2 rounded-full font-medium hover:bg-sage-dark hover:text-white transition-all flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {t.nav.book}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleLang} className="text-sm font-medium flex items-center gap-1">
            <Globe className="w-4 h-4" /> {lang.toUpperCase()}
          </button>
          <button
            className="text-stone-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-pearl shadow-lg pb-6 px-6 flex flex-col gap-4 md:hidden"
          >
            <a
              href="#about"
              className="text-lg py-2 border-b border-stone-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.nav.studio}
            </a>
            <a
              href="#services"
              className="text-lg py-2 border-b border-stone-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.nav.services}
            </a>
            <a
              href="#reviews"
              className="text-lg py-2 border-b border-stone-200"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.nav.reviews}
            </a>
            <button className="mt-4 bg-sage text-stone-900 w-full py-3 rounded-full font-medium flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              {t.nav.book}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
