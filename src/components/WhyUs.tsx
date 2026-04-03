import Image from "next/image";
import { Check } from "lucide-react";

const reasons = [
  "Tıp doktoru tarafından kurulan güvenilir firma",
  "Ege Teknopark bünyesinde yer alan altyapı",
  "Bilimsel ve kanıta dayalı yaklaşım",
  "Multidisipliner uzman kadro",
  "Sağlık sektörüne özel çözümler",
  "Yenilikçi Ar-Ge vizyonu",
];

export default function WhyUs() {
  return (
    <section id="neden-biz" className="py-20 md:py-28 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: photo */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
            <Image
              src="/3.jpg"
              alt="Cerrahi müdahale"
              fill
              className="object-cover"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Right: content */}
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Neden Biz
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Güvenilir ve Yenilikçi
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Sağlık alanında kaliteli hizmet, bilimsel altyapı ve yenilikçi
              bakış açısını bir arada sunarak sektöre değer katıyoruz.
            </p>

            <ul className="space-y-4">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-white" />
                  </span>
                  <span className="text-sm text-foreground">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
