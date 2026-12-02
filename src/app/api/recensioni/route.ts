import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export interface RecensioneEsperienza {
  id: number;
  created_at: string;
  esperienza: string;
  autore: string;
  citta: string;
  voto: number;
  commento: string;
}

const FALLBACK_RECENSIONI: RecensioneEsperienza[] = [
  {
    id: 1,
    created_at: "2026-11-20T09:00:00Z",
    esperienza: "Dal Campo alla Frisella · Grano & Olio EVO",
    autore: "Marco & Giulia",
    citta: "Bologna",
    voto: 5,
    commento:
      "Mattinata indimenticabile tra il forno e il campo di grano! Consigliatissimo portare scarpe comode e una borsa in tela per riportare a casa friselle e olio nuovo.",
  },
  {
    id: 2,
    created_at: "2026-11-22T10:30:00Z",
    esperienza: "Raccolta Albicocche Salentine",
    autore: "Famiglia De Luca",
    citta: "Lecce",
    voto: 5,
    commento:
      "I nostri bambini si sono divertiti tantissimo a raccogliere direttamente dagli alberi alle 7 del mattino. Profumo e dolcezza impossibili da trovare al supermercato.",
  },
  {
    id: 3,
    created_at: "2026-11-25T16:15:00Z",
    esperienza: "Mattina all'Alba tra i Garofani",
    autore: "Claire D.",
    citta: "Lyon (FR)",
    voto: 5,
    commento:
      "Authentic Taviano! Walking through the carnation greenhouses at sunrise and learning the history of the City of Flowers was the highlight of our Salento trip.",
  },
];

export async function GET() {
  const sb = getSupabaseAdmin();
  if (!sb) {
    return NextResponse.json({
      ok: true,
      fonte: "fallback",
      recensioni: FALLBACK_RECENSIONI,
    });
  }

  try {
    const { data, error } = await sb
      .from("recensioni_esperienze")
      .select("id,created_at,esperienza,autore,citta,voto,commento")
      .eq("pubblicata", true)
      .order("id", { ascending: false })
      .limit(30);

    if (error || !data || data.length === 0) {
      return NextResponse.json({
        ok: true,
        fonte: "fallback",
        recensioni: FALLBACK_RECENSIONI,
      });
    }

    return NextResponse.json({
      ok: true,
      fonte: "supabase",
      recensioni: data,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      fonte: "fallback",
      recensioni: FALLBACK_RECENSIONI,
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const esperienza = String(body.esperienza || "").trim().slice(0, 140);
    const autore = String(body.autore || "").trim().slice(0, 60);
    const citta = String(body.citta || "Salento").trim().slice(0, 60);
    const voto = Number(body.voto);
    const commento = String(body.commento || "").trim().slice(0, 600);

    if (esperienza.length < 3) {
      return NextResponse.json(
        { error: "Seleziona l'esperienza o la giornata del raccolto." },
        { status: 400 }
      );
    }
    if (autore.length < 2) {
      return NextResponse.json(
        { error: "Inserisci un nome di battesimo o soprannome (es. Marco)." },
        { status: 400 }
      );
    }
    if (!Number.isInteger(voto) || voto < 1 || voto > 5) {
      return NextResponse.json(
        { error: "Seleziona un voto da 1 a 5 stelle." },
        { status: 400 }
      );
    }
    if (commento.length < 8) {
      return NextResponse.json(
        { error: "Scrivi almeno una breve frase (minimo 8 caratteri) sulla tua esperienza." },
        { status: 400 }
      );
    }

    const sb = getSupabaseAdmin();
    if (!sb) {
      return NextResponse.json(
        {
          ok: true,
          recensione: {
            id: Date.now(),
            created_at: new Date().toISOString(),
            esperienza,
            autore,
            citta,
            voto,
            commento,
          },
          message:
            "Grazie per la tua opinione! (Modalità anteprima locale — su Supabase viene salvata in modo permanente.)",
        },
        { status: 201 }
      );
    }

    const { data, error } = await sb
      .from("recensioni_esperienze")
      .insert({
        esperienza,
        autore,
        citta,
        voto,
        commento,
        pubblicata: true,
      })
      .select("id,created_at,esperienza,autore,citta,voto,commento")
      .single();

    if (error) {
      return NextResponse.json(
        {
          error:
            "Tabella recensioni_esperienze non ancora creata: esegui supabase/002_recensioni_esperienze.sql in Supabase.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        recensione: data,
        message: "Grazie! La tua esperienza è stata pubblicata nel Diario dei Visitatori.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Errore tecnico durante l'invio dell'opinione." },
      { status: 500 }
    );
  }
}
