import { MapPin, Mail, Phone, Globe } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Adres",
    value:
      "Erzene Mah. Ankara Cad. Ege Tekno Park No:172/67 Bornova / İzmir / Türkiye",
    href: "https://maps.google.com/?q=Ege+Teknopark+Bornova+Izmir",
  },
  {
    icon: Globe,
    label: "Web",
    value: "www.cevizsaglik.com",
    href: "https://www.cevizsaglik.com",
  },
  {
    icon: Mail,
    label: "E-posta",
    value: "info@cevizsaglik.com",
    href: "mailto:info@cevizsaglik.com",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+90 (232) 000 00 00",
    href: "tel:+902320000000",
  },
];

export default function Contact() {
  return (
    <section id="iletisim" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            İletişim
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Bizimle İletişime Geçin
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Sorularınız ve iş birliği talepleriniz için bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-start gap-4 p-5 rounded-xl border border-border hover:border-primary/30 hover:bg-accent transition-all group"
              >
                <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <item.icon
                    size={20}
                    className="text-primary group-hover:text-white transition-colors"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-foreground">{item.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden border border-border h-full min-h-[320px]">
            <iframe
              title="Ceviz Sağlık Konum"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3125.5!2d27.2!3d38.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bbd8e57a4f5555%3A0x0!2sEge+Teknopark!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
