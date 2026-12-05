import { createServerFn } from "@tanstack/react-start";

// Dados públicos da página inicial (sem login): planos e modalidades ativos.
// Só devolve campos de divulgação — nada de alunos, valores internos ou contatos.

export type PlanoVitrine = {
  id: string;
  nome: string;
  descricao: string | null;
  beneficios: string | null;
  tipo: string;
  duracao_meses: number;
  preco_centavos: number;
  ilimitado: boolean;
};

export type ModalidadeVitrine = {
  id: string;
  nome: string;
  descricao: string | null;
  o_que_e: string | null;
};

export type Vitrine = { planos: PlanoVitrine[]; modalidades: ModalidadeVitrine[] };

export const carregarVitrine = createServerFn({ method: "GET" }).handler(
  async (): Promise<Vitrine> => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const [planos, modalidades] = await Promise.all([
        supabaseAdmin
          .from("planos")
          .select("id, nome, descricao, beneficios, tipo, duracao_meses, preco_centavos, ilimitado")
          .eq("ativo", true)
          .order("ordem", { ascending: true }),
        supabaseAdmin
          .from("modalidades")
          .select("id, nome, descricao, o_que_e")
          .eq("ativo", true)
          .order("nome", { ascending: true }),
      ]);
      return {
        planos: (planos.data ?? []) as PlanoVitrine[],
        modalidades: (modalidades.data ?? []) as ModalidadeVitrine[],
      };
    } catch (e) {
      // Sem banco disponível a página continua com o texto fixo.
      console.error("[vitrine]", e);
      return { planos: [], modalidades: [] };
    }
  },
);
