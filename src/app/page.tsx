import { Navbar } from "@/components/layout/Navbar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { BoutiqueDifference } from "@/components/sections/BoutiqueDifference";
import { ClientGallery } from "@/components/sections/ClientGallery";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { EquipmentBrands } from "@/components/sections/EquipmentBrands";
import { DoctorProfile } from "@/components/sections/DoctorProfile";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <BoutiqueDifference />
        <ClientGallery />
        <ServicesBento />
        <EquipmentBrands />
        <DoctorProfile />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
