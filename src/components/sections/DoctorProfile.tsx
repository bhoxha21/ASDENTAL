"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export function DoctorProfile() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col lg:flex-row items-center gap-16"
        >
          {/* Image */}
          <motion.div variants={itemVariants} className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-72 h-96 md:w-96 md:h-[500px] rounded-t-full bg-sage-light overflow-hidden shadow-2xl">
              <Image
                src="/images/dr-margaret.png"
                alt="Dr. Margaret"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <div className="w-full lg:w-1/2">
            <motion.span variants={itemVariants} className="text-sage-dark font-medium tracking-widest uppercase text-sm mb-4 block">
              {t.doctor.subtitle}
            </motion.span>
            <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl text-stone-900 mb-6">
              {t.doctor.title}
            </motion.h2>
            <motion.p variants={itemVariants} className="text-lg text-stone-600 mb-6 leading-relaxed">
              {t.doctor.desc}
            </motion.p>
            <motion.ul variants={itemVariants} className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                {t.doctor.b1}
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                {t.doctor.b2}
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <div className="w-2 h-2 rounded-full bg-gold"></div>
                {t.doctor.b3}
              </li>
            </motion.ul>
            <motion.div variants={itemVariants}>
              <button className="bg-stone-900 border border-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-transparent hover:text-stone-900 transition-colors">
                {t.doctor.cta}
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
