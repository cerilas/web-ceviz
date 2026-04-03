import Image from "next/image";
import { ArrowRight, HeartPulse } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/1.jpg"
          alt="Sağlık profesyoneli"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary-light text-primary-dark text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <HeartPulse size={16} />
            <span>Sağlıkta Yenilikçi Çözümler</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-foreground">
            Sağlık Alanında{" "}
            <span className="text-primary">Eğitim, Danışmanlık</span>{" "}
            ve Ar-Ge
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Ceviz Sağlık olarak, bilimsel temelli eğitimler, profesyonel
            danışmanlık hizmetleri ve yenilikçi Ar-Ge projeleri ile sağlık
            sektörüne değer katıyoruz.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#hizmetler"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full hover:bg-primary-dark transition-colors text-sm"
            >
              Hizmetlerimiz
              <ArrowRight size={16} />
            </a>
            <a
              href="#hakkimizda"
              className="inline-flex items-center gap-2 border border-border text-foreground font-semibold px-7 py-3.5 rounded-full hover:bg-muted transition-colors text-sm"
            >
              Bizi Tanıyın
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
