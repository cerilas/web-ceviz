import Image from "next/image";
import { Stethoscope, GraduationCap, FlaskConical } from "lucide-react";

const highlights = [
  {
    icon: Stethoscope,
    title: "Doktor Tarafından Kuruldu",
    description: "Sağlık alanında uzman bir hekim tarafından kurulan firmamız, klinik deneyimi iş dünyasıyla buluşturuyor.",
  },
  {
    icon: GraduationCap,
    title: "Akademik Altyapı",
    description: "Ege Teknopark bünyesinde faaliyet göstererek akademik bilgi birikimini sektöre aktarıyoruz.",
  },
  {
    icon: FlaskConical,
    title: "Ar-Ge Odaklı",
    description: "Sağlık teknolojileri alanında araştırma ve geliştirme faaliyetlerini dolaylı olarak yürütüyoruz.",
  },
];

export default function About() {
  return (
    <section id="hakkimizda" className="py-20 md:py-28 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top: Image + Text side by side */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
            <Image
              src="/4.jpg"
              alt="Ameliyat ekibi"
              fill
              className="object-cover"
              quality={85}
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Hakkımızda
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Sağlığa Bilimsel Yaklaşım
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Ceviz Arge Eğitim Danışmanlık olarak, sağlık sektöründe fark yaratan
              eğitim, danışmanlık ve proje geliştirme hizmetleri sunuyoruz. İzmir
              Ege Teknopark&apos;ta yer alan ofisimizde, yenilikçi çözümler
              üretiyoruz.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center mb-5">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
