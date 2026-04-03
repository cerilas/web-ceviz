import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { isim_soyisim, telefon, unvan, kurum, adres, urun, miktar, odeme_yontemi } = body;

    if (!isim_soyisim || !telefon || !unvan || !kurum || !adres || !urun) {
      return NextResponse.json(
        { error: "Tüm zorunlu alanları doldurunuz." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO ceviz_etkinlik_kayitlari 
        (isim_soyisim, telefon, unvan, kurum, adres, urun, miktar, odeme_yontemi)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, created_at`,
      [
        isim_soyisim,
        telefon,
        unvan,
        kurum,
        adres,
        urun || null,
        miktar ? Number(miktar) : null,
        odeme_yontemi || "havale",
      ]
    );

    return NextResponse.json(
      { success: true, id: result.rows[0].id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Kayıt hatası:", error);
    return NextResponse.json(
      { error: "Kayıt sırasında bir hata oluştu." },
      { status: 500 }
    );
  }
}
