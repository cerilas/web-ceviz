import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PhotoBanner from "@/components/PhotoBanner";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <PhotoBanner
          src="/2.jpg"
          alt="Cerrahi operasyon"
          title="Profesyonel Sağlık Hizmetleri"
          subtitle="Bilimsel bilgi ve klinik deneyimi bir araya getirerek sağlık sektöründe fark yaratıyoruz."
        />
        <Services />
        <WhyUs />
        <PhotoBanner
          src="/5.jpg"
          alt="Sağlık ekibi"
          title="Ekip Çalışmasıyla Başarı"
          subtitle="Multidisipliner ekibimizle sağlık alanında yenilikçi projeler geliştiriyoruz."
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
