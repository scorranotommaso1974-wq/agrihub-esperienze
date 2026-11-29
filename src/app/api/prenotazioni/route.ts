import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      tipo_esperienza?: string;
      esperienza_id?: string;
      esperienza_titolo?: string;
      produttore?: string;
      data_preferita?: string;
      partecipanti?: number;
      nome?: string;
      email?: string;
      telefono?: string;
      lingua?: string;
      note?: string;
    };

    const nome = String(body.nome || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const dataPreferita = String(body.data_preferita || "").trim();
    const titolo = String(body.esperienza_titolo || "").trim();
    const esperienzaId = String(body.esperienza_id || "generica").trim();
    const partecipanti = Math.min(50, Math.max(1, Number(body.partecipanti ?? 2)));
    const tipo =
      body.tipo_esperienza === "via_del_gusto" ? "via_del_gusto" : "raccolto";
    const lingua = body.lingua === "en" ? "en" : "it";

    if (nome.length < 2 || !email.includes("@") || !dataPreferita || !titolo) {
      return NextResponse.json(
        {
          ok: false,
          error:
            lingua === "en"
              ? "Please enter your name, a valid email, and preferred date."
              : "Compila nome, email valida e data preferita.",
        },
        { status: 400 }
      );
    }

    const sb = getSupabaseAdmin();
    if (!sb) {
      return NextResponse.json(
        {
          ok: false,
          error:
            lingua === "en"
              ? "Supabase database is not configured in this local preview."
              : "Database Supabase non configurato in questo ambiente locale.",
        },
        { status: 503 }
      );
    }

    const { error } = await sb.from("prenotazioni_esperienze").insert({
      tipo_esperienza: tipo,
      esperienza_id: esperienzaId.slice(0, 80),
      esperienza_titolo: titolo.slice(0, 160),
      produttore: String(body.produttore || "").trim().slice(0, 140),
      data_preferita: dataPreferita,
      partecipanti,
      nome: nome.slice(0, 120),
      email: email.slice(0, 160),
      telefono: String(body.telefono || "").trim().slice(0, 40),
      lingua,
      note: String(body.note || "").trim().slice(0, 800),
      stato: "in_attesa",
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            lingua === "en"
              ? "Table prenotazioni_esperienze is not active yet: run supabase/001_esperienze_radici.sql."
              : "Tabella prenotazioni_esperienze non ancora attiva: esegui supabase/001_esperienze_radici.sql su Supabase.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          lingua === "en"
            ? `Booking request received for "${titolo}" (${partecipanti} guests on ${dataPreferita}). The host farm will email you the exact meeting point.`
            : `Prenotazione ricevuta per "${titolo}" (${partecipanti} partecipanti il ${dataPreferita}). Il produttore ti invierà il punto di ritrovo via email.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Errore tecnico nella prenotazione." },
      { status: 500 }
    );
  }
}
