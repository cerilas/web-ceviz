import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Logo className="h-8 w-8 text-blue-300" />
              <span className="text-lg font-bold tracking-tight">
                ceviz<span className="text-blue-300">sağlık</span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Ceviz Arge Eğitim Danışmanlık Sanayi ve Ticaret Anonim Şirketi
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">
              Hızlı Bağlantılar
            </h4>
            <div className="space-y-2">
              {[
                { href: "#hakkimizda", label: "Hakkımızda" },
                { href: "#hizmetler", label: "Hizmetler" },
                { href: "#neden-biz", label: "Neden Biz" },
                { href: "#iletisim", label: "İletişim" },
                { href: "/kayit", label: "Etkinlik Kaydı" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/60 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">
              Adres
            </h4>
            <p className="text-sm text-white/60 leading-relaxed">
              Erzene Mah. Ankara Cad.
              <br />
              Ege Tekno Park No:172/67
              <br />
              Bornova / İzmir / Türkiye
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Ceviz Sağlık. Tüm hakları
            saklıdır.
          </p>
          <p className="text-xs text-white/40">
            www.cevizsaglik.com
          </p>
        </div>
      </div>
    </footer>
  );
}
