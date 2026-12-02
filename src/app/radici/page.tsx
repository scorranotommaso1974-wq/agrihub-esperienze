import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { RadiciClient, type SapereLocale } from "@/components/radici/RadiciClient";
import { RicettarioSalentino } from "@/components/radici/RicettarioSalentino";

export const dynamic = "force-dynamic";

export default async function RadiciPage() {
  let saperi: SapereLocale[] = [];
  const sb = getSupabaseAdmin();

  if (sb) {
    try {
      const { data } = await sb
        .from("saperi_salentini")
        .select("id,titolo,coltura,stagione,testimone,localita,racconto_originale")
        .eq("pubblicato", true)
        .order("id", { ascending: false })
        .limit(6);

      if (data && data.length > 0) {
        saperi = data as SapereLocale[];
      }
    } catch {
      // Tabella saperi_salentini opzionale
    }
  }

  return (
    <>
      <RadiciClient saperi={saperi} />
      <RicettarioSalentino />
    </>
  );
}
