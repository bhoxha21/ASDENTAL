"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export function BoutiqueDifference() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y4 = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-32 bg-white overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Side - 3 Workplace Photos */}
          <div className="relative h-[600px] lg:h-[700px] flex justify-center items-center w-full">
            <motion.div
              style={{ y: y1 }}
              className="absolute left-0 top-10 w-48 md:w-64 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white"
            >
              <Image src="/images/workplace-1.png" alt="Clinic Interior 1" fill className="object-cover" />
            </motion.div>
            
            <motion.div
              style={{ y: y2 }}
              className="absolute right-0 md:right-10 top-0 w-44 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-xl z-10 border-4 border-white"
            >
              <Image src="/images/workplace-0.png" alt="Clinic Interior 2" fill className="object-cover" />
            </motion.div>

            <motion.div
              style={{ y: y3 }}
              className="absolute left-16 md:left-32 bottom-10 w-56 md:w-80 aspect-video rounded-2xl overflow-hidden shadow-2xl z-30 border-4 border-white"
            >
              <Image src="/images/workplace-2.png" alt="Clinic Interior 3" fill className="object-cover" />
            </motion.div>
            
            {/* Soft background blob */}
            <div className="absolute bg-sage-light w-[100%] h-[100%] rounded-full opacity-50 blur-3xl -z-10 translate-x-12 translate-y-12"></div>
          </div>

          {/* Content Side */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-stone-900 mb-6">
                {t.boutique.title}
              </h2>
              <p className="text-stone-600 text-lg mb-6 leading-relaxed">
                {t.boutique.p1}
              </p>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                {t.boutique.p2}
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-stone-100">
                <div>
                  <h3 className="font-bold text-stone-900 mb-1">{t.boutique.f1_title}</h3>
                  <p className="text-sm text-stone-500">{t.boutique.f1_desc}</p>
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-1">{t.boutique.f2_title}</h3>
                  <p className="text-sm text-stone-500">{t.boutique.f2_desc}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
