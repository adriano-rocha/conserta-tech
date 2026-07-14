import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import Diferenciais from "@/components/Diferenciais";
import Depoimentos from "@/components/Depoimentos";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import WhatsAppButtonFloat from "@/components/WhatsAppButtonFloat";
import SobreLoja from "@/components/SobreLoja";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Diferenciais />
        <SobreLoja />
        <Servicos />
        <Depoimentos />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppButtonFloat />
    </>
  );
}