"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const reviews = [
  {
    name: "Xhesika Kaçi",
    content_sq: "Dr. Margaret është e mrekullueshme! Klinika është jashtëzakonisht e pastër dhe ka aromë shumë të mirë. Jam shumë e kënaqur me fasetat estetike. Vërtet një kryevepër.",
    content_en: "Dr. Margaret is amazing! Her clinic is flawlessly clean and smells beautiful. I am extremely satisfied with my aesthetic veneers. Truly a masterpiece.",
  },
  {
    name: "Rozela Komi",
    content_sq: "Kisha vite që e shmangia dentistin për shkak të frikës nga dhimbja. Duart e lehta të Dr. Margaret më ndryshuan jetën. As që e ndjeva gjilpërën!",
    content_en: "For years I avoided the dentist because of severe pain anxiety. Dr. Margaret's light hands changed my life. I barely felt the needle!",
  },
  {
    name: "A. Bushati",
    content_sq: "Sola fëmijën tim 5 vjeç për vizitën e tij të parë. Nuk qau asnjëherë. Ekipi krijon një atmosferë shumë qetësuese. Kujdesi më i mirë pediatrik në Shkodër.",
    content_en: "Took my 5-year-old here for his first visit. He didn't cry once. The team creates such a calming atmosphere. Best pediatric care in Shkodër.",
  }
];

export function Testimonials() {
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="py-24 bg-sage-light">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-8">
          <Star className="text-gold w-4 h-4 fill-current" />
          <span className="text-sm font-medium text-stone-900">{t.reviews.badge}</span>
        </div>
        
        <div className="relative h-64 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="absolute w-full px-8 md:px-16"
            >
              <p className="font-serif text-2xl md:text-3xl text-stone-900 leading-relaxed mb-8">
                "{lang === 'sq' ? reviews[index].content_sq : reviews[index].content_en}"
              </p>
              <span className="font-medium text-stone-800 uppercase tracking-widest text-sm">
                — {reviews[index].name}
              </span>
            </motion.div>
          </AnimatePresence>

          <button 
            onClick={prev}
            className="absolute left-0 p-3 bg-white/50 hover:bg-white rounded-full transition-colors text-stone-600 hover:text-stone-900"
          >
            <ChevronLeft />
          </button>
          <button 
            onClick={next}
            className="absolute right-0 p-3 bg-white/50 hover:bg-white rounded-full transition-colors text-stone-600 hover:text-stone-900"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-sage-dark" : "bg-stone-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
