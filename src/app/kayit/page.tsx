import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationForm from "@/components/RegistrationForm";
import { ClipboardList } from "lucide-react";

export const metadata: Metadata = {
  title: "Etkinlik Kaydı | Ceviz Sağlık",
  description:
    "Ceviz Sağlık workshop ve etkinlik kayıt formu. Eğitim ve workshoplara hemen kayıt olun.",
};

export default async function KayitPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const urun =
    typeof params.urun === "string" ? decodeURIComponent(params.urun) : null;
  const miktar =
    typeof params.miktar === "string" ? params.miktar : null;

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-2xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-14 h-14 bg-primary-light rounded-2xl flex items-center justify-center mx-auto mb-5">
              <ClipboardList className="text-primary" size={28} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Etkinlik Kaydı
            </h1>
            <p className="mt-3 text-muted-foreground">
              Aşağıdaki formu doldurarak etkinliğe kayıt olabilirsiniz.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-border p-6 md:p-8 shadow-sm">
            <RegistrationForm urun={urun} miktar={miktar} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
