import {
  BookOpen,
  MessageSquareHeart,
  Microscope,
  ClipboardCheck,
  Users,
  Lightbulb,
} from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "Sağlık Eğitimleri",
    description:
      "Sağlık profesyonelleri ve kurumlar için güncel, bilimsel temelli eğitim programları düzenliyoruz.",
  },
  {
    icon: MessageSquareHeart,
    title: "Danışmanlık Hizmetleri",
    description:
      "Sağlık kuruluşlarına stratejik danışmanlık ve süreç iyileştirme desteği sağlıyoruz.",
  },
  {
    icon: Microscope,
    title: "Ar-Ge Projeleri",
    description:
      "Sağlık teknolojileri alanında araştırma ve geliştirme projeleri yürütüyoruz.",
  },
  {
    icon: ClipboardCheck,
    title: "Proje Yönetimi",
    description:
      "Sağlık projelerinin planlanması, yürütülmesi ve değerlendirilmesi süreçlerini yönetiyoruz.",
  },
  {
    icon: Users,
    title: "Kurum İçi Eğitim",
    description:
      "Sağlık ekiplerinin yetkinliklerini artırmak için özelleştirilmiş kurum içi eğitimler veriyoruz.",
  },
  {
    icon: Lightbulb,
    title: "İnovasyon Danışmanlığı",
    description:
      "Sağlık sektöründe yenilikçi çözümler geliştirmek için stratejik inovasyon desteği sunuyoruz.",
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Hizmetlerimiz
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Kapsamlı Sağlık Çözümleri
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Sağlık sektörünün ihtiyaçlarına yönelik geniş bir yelpazede
            profesyonel hizmetler sunuyoruz.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-7 rounded-2xl border border-border hover:border-primary/30 hover:bg-accent transition-all duration-300"
            >
              <div className="w-11 h-11 bg-primary-light rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon
                  size={22}
                  className="text-primary group-hover:text-white transition-colors"
                />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
