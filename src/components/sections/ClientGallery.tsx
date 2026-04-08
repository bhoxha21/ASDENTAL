"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export function ClientGallery() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-stone-900 mb-6"
          >
            {t.gallery.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-600 text-lg max-w-2xl mx-auto"
          >
            {t.gallery.subtitle}
          </motion.p>
        </div>

        {/* Shrunken pictures gallery with elegant framing */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 flex-wrap">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden shadow-lg border-[12px] border-white bg-white"
          >
            <Image 
              src="/images/clients.png" 
              alt="Happy Client" 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-700" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative w-72 h-[400px] md:w-80 md:h-[450px] rounded-2xl overflow-hidden shadow-xl border-[14px] border-white bg-white md:-translate-y-6"
          >
            <Image 
              src="/images/clients2.png" 
              alt="Happy Client 2" 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-700" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden shadow-lg border-[12px] border-white bg-white"
          >
            <Image 
              src="/images/clients3.png" 
              alt="Happy Client 3" 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-700" 
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
