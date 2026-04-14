"use client";

import { useState } from "react";
import {
  User,
  Phone,
  MapPin,
  Briefcase,
  Building2,
  CreditCard,
  Landmark,
  Send,
  ClipboardList,
} from "lucide-react";

interface RegistrationFormProps {
  urun: string | null;
  miktar: string | null;
}

export default function RegistrationForm({
  urun,
  miktar,
}: RegistrationFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<"kredi" | "havale">(
    "havale"
  );
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
          <Send className="text-primary" size={28} />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-3">
          Kaydınız Alındı!
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Etkinlik kaydınız başarıyla oluşturuldu. En kısa sürede sizinle
          iletişime geçeceğiz.
        </p>
        <a
          href="/"
          className="inline-block mt-8 text-sm font-semibold bg-primary text-white px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
        >
          Ana Sayfaya Dön
        </a>
      </div>
    );
  }

  return (
    <div>
      {/* Event & Price info - shown when provided via URL */}
      {urun && (
        <div className="mb-8 p-6 bg-primary-light/50 rounded-2xl border border-primary/10">
          <p className="text-sm text-muted-foreground mb-1">Etkinlik</p>
          <h2 className="text-xl font-bold text-foreground">{urun}</h2>
          {miktar && (
            <p className="mt-2 text-2xl font-bold text-primary">
              {Number(miktar).toLocaleString("tr-TR")} ₺
            </p>
          )}
        </div>
      )}

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          setError(null);

          const formData = new FormData(e.currentTarget);
          const body = {
            isim_soyisim: formData.get("isim"),
            telefon: formData.get("telefon"),
            unvan: formData.get("unvan"),
            kurum: formData.get("kurum"),
            adres: formData.get("adres"),
            urun: urun || formData.get("urun"),
            miktar: miktar || formData.get("miktar") || null,
            odeme_yontemi: paymentMethod,
          };

          try {
            const res = await fetch("/api/kayit", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            });

            if (!res.ok) {
              const data = await res.json();
              throw new Error(data.error || "Bir hata oluştu.");
            }

            setSubmitted(true);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Bir hata oluştu.");
          } finally {
            setLoading(false);
          }
        }}
        className="space-y-8"
      >
        {/* Event info - only shown when not provided via URL */}
        {!urun && (
          <fieldset>
            <legend className="text-lg font-semibold text-foreground mb-4">
              Etkinlik Bilgileri
            </legend>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <ClipboardList size={14} className="text-muted-foreground" />
                  Etkinlik Adı
                </label>
                <input
                  type="text"
                  name="urun"
                  required
                  placeholder="Örn: Laparoskopi Workshop"
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                  <CreditCard size={14} className="text-muted-foreground" />
                  Ödeme Tutarı (₺)
                </label>
                <input
                  type="number"
                  name="miktar"
                  placeholder="Örn: 15000"
                  min="0"
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
                <p className="text-xs text-muted-foreground mt-1.5">
                  Ücretsiz etkinlikler için 0 TL girebilirsiniz.
                </p>
              </div>
            </div>
          </fieldset>
        )}

        {/* Personal info */}
        <fieldset>
          <legend className="text-lg font-semibold text-foreground mb-4">
            Kişisel Bilgiler
          </legend>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                <User size={14} className="text-muted-foreground" />
                İsim Soyisim
              </label>
              <input
                type="text"
                name="isim"
                required
                placeholder="Dr. Ahmet Yılmaz"
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                <Phone size={14} className="text-muted-foreground" />
                Telefon
              </label>
              <input
                type="tel"
                name="telefon"
                required
                placeholder="0532 000 00 00"
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                <Briefcase size={14} className="text-muted-foreground" />
                Ünvan
              </label>
              <input
                type="text"
                name="unvan"
                required
                placeholder="Uzm. Dr. / Prof. Dr. / Doç. Dr."
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                <Building2 size={14} className="text-muted-foreground" />
                Kurum
              </label>
              <input
                type="text"
                name="kurum"
                required
                placeholder="Hastane / Üniversite adı"
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-1.5">
                <MapPin size={14} className="text-muted-foreground" />
                Adres
              </label>
              <textarea
                name="adres"
                required
                rows={2}
                placeholder="İl / İlçe ve açık adres"
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
              />
            </div>
          </div>
        </fieldset>

        {/* Payment */}
        <fieldset>
          <legend className="text-lg font-semibold text-foreground mb-4">
            Ödeme Yöntemi
          </legend>
          {miktar && (
            <div className="mb-5 p-4 bg-muted rounded-xl border border-border text-center">
              <p className="text-sm text-muted-foreground">Ödenecek Tutar</p>
              <p className="text-2xl font-bold text-primary">
                {Number(miktar).toLocaleString("tr-TR")} ₺
              </p>
            </div>
          )}
            <div className="flex gap-3 mb-5">
              <button
                type="button"
                onClick={() => setPaymentMethod("havale")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                  paymentMethod === "havale"
                    ? "border-primary bg-primary-light text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                <Landmark size={18} />
                Havale / EFT
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("kredi")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                  paymentMethod === "kredi"
                    ? "border-primary bg-primary-light text-primary"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                <CreditCard size={18} />
                Kredi Kartı
              </button>
            </div>

            {paymentMethod === "kredi" && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
                <CreditCard size={28} className="text-amber-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-amber-700">
                  Kredi kartı ile ödeme henüz aktif değildir.
                </p>
                <p className="text-xs text-amber-600 mt-1">
                  Lütfen havale / EFT yöntemini kullanınız.
                </p>
              </div>
            )}

            {paymentMethod === "havale" && (
              <div className="bg-muted rounded-xl p-5 border border-border space-y-3">
                <p className="text-sm font-semibold text-foreground">
                  Havale / EFT Bilgileri
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Banka</span>
                    <span className="font-medium text-foreground">
                      TL Hesabı
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hesap Sahibi</span>
                    <span className="font-medium text-foreground">
                      Ceviz Arge Eğitim Dan. San. Tic. A.Ş.
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <span className="text-muted-foreground">IBAN</span>
                    <span className="font-mono font-medium text-foreground text-xs sm:text-sm">
                      TR69 0003 2000 0000 0148 0675 30
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                  Açıklama kısmına isim soyisim ve etkinlik adını yazmayı
                  unutmayınız.
                </p>
              </div>
            )}
          </fieldset>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3.5 rounded-full hover:bg-primary-dark transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Kaydediliyor...
            </>
          ) : (
            <>
              <Send size={16} />
              Kaydı Tamamla
            </>
          )}
        </button>
      </form>
    </div>
  );
}
