import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      cultivar?: string;
      nome_custode?: string;
      email?: string;
      comune?: string;
      impegno_restituzione_10?: boolean;
      note?: string;
      lingua?: string;
    };

    const cultivar = String(body.cultivar || "").trim();
    const nome = String(body.nome_custode || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const comune = String(body.comune || "Taviano (LE)").trim();
    const lingua = body.lingua === "en" ? "en" : "it";

    if (!cultivar || nome.length < 2 || !email.includes("@")) {
      return NextResponse.json(
        {
          ok: false,
          error:
            lingua === "en"
              ? "Please select a cultivar and provide your name and email."
              : "Seleziona una cultivar e inserisci nome ed email valida.",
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
              ? "Database not configured in local preview."
              : "Database Supabase non configurato in locale.",
        },
        { status: 503 }
      );
    }

    const { error } = await sb.from("richieste_banca_semi").insert({
      cultivar: cultivar.slice(0, 120),
      nome_custode: nome.slice(0, 120),
      email: email.slice(0, 160),
      comune: comune.slice(0, 80),
      impegno_restituzione_10: Boolean(body.impegno_restituzione_10),
      note: String(body.note || "").trim().slice(0, 800),
      stato: "nuova",
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            lingua === "en"
              ? "Table richieste_banca_semi not created yet: run supabase/001_esperienze_radici.sql."
              : "Tabella richieste_banca_semi non ancora attiva: esegui supabase/001_esperienze_radici.sql su Supabase.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          lingua === "en"
            ? `Seed custodian request registered for ${cultivar}! Thank you for helping protect Salento's roots.`
            : `Richiesta registrata per i semi di ${cultivar}! Grazie per custodire le radici del Salento.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Errore tecnico nella richiesta semi." },
      { status: 500 }
    );
  }
}
