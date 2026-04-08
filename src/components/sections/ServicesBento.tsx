"use client";
import { motion } from "framer-motion";
import { Sparkles, Baby, ShieldCheck, HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/LanguageContext";

export function ServicesBento() {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.s1_title,
      description: t.services.s1_desc,
      icon: Sparkles,
      className: "bg-sage hover:bg-sage-dark text-stone-900",
      iconClassName: "text-stone-700",
    },
    {
      title: t.services.s2_title,
      description: t.services.s2_desc,
      icon: Baby,
      className: "bg-white border border-stone-100 hover:shadow-xl text-stone-900",
      iconClassName: "text-sage-dark",
    },
    {
      title: t.services.s3_title,
      description: t.services.s3_desc,
      icon: ShieldCheck,
      className: "bg-white border border-stone-100 hover:shadow-xl text-stone-900",
      iconClassName: "text-sage-dark",
    },
    {
      title: t.services.s4_title,
      description: t.services.s4_desc,
      icon: HeartPulse,
      className: "bg-stone-900 text-white hover:bg-stone-800",
      iconClassName: "text-gold",
    },
  ];

  // Duplicate 4 times to guarantee it covers ultra-wide monitors without gaps
  // 4 copies means -50% translateX will shift exactly 2 copies, creating a seamless flawless loop
  const duplicatedServices = [...services, ...services, ...services, ...services];

  return (
    <section id="services" className="py-24 bg-pearl overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-stone-900 mb-6"
          >
            {t.services.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-stone-600 text-lg"
          >
            {t.services.subtitle}
          </motion.p>
        </div>

        <div className="relative w-[100vw] ml-[calc(-50vw+50%)]">
          {/* Fading Edges */}
          <div className="absolute inset-y-0 left-0 w-[10vw] md:w-[15vw] z-10 bg-gradient-to-r from-pearl to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-[10vw] md:w-[15vw] z-10 bg-gradient-to-l from-pearl to-transparent pointer-events-none"></div>

          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            className="flex w-max hover:[animation-play-state:paused] py-4"
          >
            {duplicatedServices.map((service, index) => (
              <div
                key={index}
                className={cn(
                  "flex-shrink-0 w-80 md:w-96 rounded-3xl p-6 mx-4 transition-all duration-300 flex flex-col justify-between group",
                  service.className
                )}
              >
                <div className="mb-6">
                  <div className={cn("p-3 rounded-2xl inline-block bg-white/50 backdrop-blur-sm mb-4", service.iconClassName)}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl mb-2">{service.title}</h3>
                  <p className="opacity-80 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-black/10 p-2 rounded-full backdrop-blur-sm">
                    <Sparkles className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
