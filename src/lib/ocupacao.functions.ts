import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { dataISOBrasilia } from "@/lib/format";

/**
 * Vagas ocupadas por aula. O aluno só enxerga as próprias reservas (RLS), então a contagem
 * é feita no servidor e volta só o número de reservas confirmadas por aula, sem dados de ninguém.
 * Considera aulas dos últimos 60 dias em diante e lê em páginas (o banco devolve no máximo 1000 linhas).
 */
export const contarOcupacao = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async (): Promise<Record<string, number>> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const desde = dataISOBrasilia(new Date(Date.now() - 60 * 86_400_000));
    const contagem: Record<string, number> = {};
    const pagina = 1000;
    for (let de = 0; de < 50_000; de += pagina) {
      const { data, error } = await supabaseAdmin
        .from("reservas")
        .select("horario_id, horarios!inner(data)")
        .eq("status", "confirmada")
        .gte("horarios.data", desde)
        .order("id", { ascending: true })
        .range(de, de + pagina - 1);
      if (error) throw error;
      for (const row of data ?? []) {
        const id = (row as { horario_id: string }).horario_id;
        contagem[id] = (contagem[id] ?? 0) + 1;
      }
      if (!data || data.length < pagina) break;
    }
    return contagem;
  });
