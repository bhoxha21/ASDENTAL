"use client";
import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

const brands = [
  "Invisalign",
  "Straumann",
  "3M ESPE",
  "Ivoclar Vivadent",
  "Dentsply Sirona",
  "KaVo Dental",
  "Planmeca",
  "GC Corporation"
];

export function EquipmentBrands() {
  const { t } = useLanguage();
  
  // 4 times to ensure it covers the screen safely
  const duplicatedBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="py-12 bg-white border-y border-stone-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center text-stone-400 uppercase tracking-widest text-xs font-semibold">
        {t.equipment.title}
      </div>
      
      <div className="relative w-[100vw] ml-[calc(-50vw+50%)] overflow-hidden">
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

        <motion.div 
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex w-max items-center"
        >
          {duplicatedBrands.map((brand, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 mx-10 text-xl md:text-2xl font-serif text-stone-300 font-bold hover:text-stone-400 transition-colors"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
