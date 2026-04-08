"use client";
import { useEffect, useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  // Simple check for open status based on Shkoder time (UTC+1/UTC+2)
  // Assuming hours are Mon-Sat: 09:00 - 19:30
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      // Adjusting to Albania time ideally, but using system time for demo
      const day = now.getDay();
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const time = hour + minutes / 60;
      
      // Mon-Sat (1-6), 09:00 to 19:30
      if (day >= 1 && day <= 6 && time >= 9 && time < 19.5) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-stone-900 text-stone-300 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand */}
        <div className="col-span-1 lg:col-span-1">
          <h2 className="font-serif text-3xl text-white mb-4">A.S.S</h2>
          <p className="text-sm uppercase tracking-widest text-stone-500 mb-6">Dental Clinic</p>
          <p className="text-stone-400 mb-6 leading-relaxed">
            {t.footer.desc}
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center hover:bg-stone-800 transition-colors font-medium text-xs">
              IG
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center hover:bg-stone-800 transition-colors font-medium text-xs">
              FB
            </a>
          </div>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">{t.footer.contact}</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span>0673141109</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span>Rruga Nuri Bushati, <br />Shkodër, Albania</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">{t.footer.hours}</h3>
          <ul className="space-y-4">
            <li className="flex items-center justify-between">
              <span>{t.footer.mon_fri}</span>
              <span className="text-white">09:00 - 19:30</span>
            </li>
            <li className="flex items-center justify-between">
              <span>{t.footer.sat}</span>
              <span className="text-white">09:00 - 15:00</span>
            </li>
            <li className="flex items-center justify-between text-stone-500">
              <span>{t.footer.sun}</span>
              <span>{t.footer.closed_text}</span>
            </li>
          </ul>
          
          <div className="mt-6 flex items-center gap-3 bg-stone-800/50 p-4 rounded-xl">
            <div className={`w-3 h-3 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="font-medium text-white text-sm">
              {isOpen ? t.footer.open_now : t.footer.closed_now}
            </span>
          </div>
        </div>

        {/* Integrated Map */}
        <div className="h-48 md:h-full min-h-[200px] w-full rounded-2xl overflow-hidden shadow-inner bg-stone-800">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2962.30252579133!2d19.5085816!3d42.0683057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134e0050854d9b01%3A0xeebb264ab3da2ad2!2sShkod%C3%ABr%2C%20Albania!5e0!3m2!1sen!2s!4v1!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: "grayscale(1) invert(0.9) hue-rotate(180deg)" }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto px-6 border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500">
        <p>&copy; {new Date().getFullYear()} A.S.S Dental Clinic. {t.footer.rights}</p>
        <p className="mt-2 md:mt-0">
          {t.footer.designed_by}{" "}
          <a
            href="https://ariawebdesigns.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-300 hover:text-gold transition-colors font-medium border-b border-transparent hover:border-gold pb-0.5"
          >
            Aria Web Designs
          </a>
        </p>
      </div>
    </footer>
  );
}
