import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { botAuthorized, botJson, botPreflight, botUnauthorized } from '@/lib/whatsapp-bot'

/** Avisos com mais de 3 dias sem envio são descartados (não faz sentido avisar tão tarde). */
const JANELA_HORAS = 72

const marcarSchema = z.object({ id: z.string().uuid() })

/**
 * Avisos do bot: novo cadastro e plano escolhido (administração + aluno)
 * e plano confirmado (só o aluno).
 * GET: pendentes + números de destino. POST {id}: marca como enviado (409 se já estava).
 */
export const Route = createFileRoute('/api/public/whatsapp/avisos')({
  server: {
    handlers: {
      OPTIONS: async () => botPreflight(),
      GET: async ({ request }) => {
        if (!botAuthorized(request)) return botUnauthorized()
        const { supabaseAdmin } = await import('@/integrations/supabase/client.server')

        const { data: config } = await supabaseAdmin
          .from('whatsapp_config' as never)
          .select('avisos_ativos, numeros_avisos')
          .eq('id', 1)
          .maybeSingle()
        const cfg = (config ?? { avisos_ativos: true, numeros_avisos: [] }) as {
          avisos_ativos: boolean
          numeros_avisos: string[] | null
        }
        if (!cfg.avisos_ativos) return botJson({ ativos: false, destinos: [], avisos: [] })

        const desde = new Date(Date.now() - JANELA_HORAS * 3600_000).toISOString()
        const { data, error } = await supabaseAdmin
          .from('whatsapp_avisos_admin' as never)
          .select('id, tipo, aluno_id, nome, telefone, plano, valor_centavos, data_inicio, data_fim, criado_em')
          .is('enviado_em', null)
          .gte('criado_em', desde)
          .order('criado_em', { ascending: true })
          .limit(30)
        if (error) return botJson({ error: (error as { message: string }).message }, 500)

        const avisos = (data ?? []) as Array<{
          id: string
          tipo: 'novo_cadastro' | 'plano_escolhido' | 'plano_confirmado'
          aluno_id: string | null
          nome: string | null
          telefone: string | null
          plano: string | null
          valor_centavos: number | null
          data_inicio: string | null
          data_fim: string | null
          criado_em: string
        }>

        // Dados atuais do aluno (o telefone pode ter sido corrigido depois do aviso).
        const ids = [...new Set(avisos.map((a) => a.aluno_id).filter(Boolean))] as string[]
        const { data: alunos } = ids.length
          ? await supabaseAdmin.from('alunos').select('id, user_id, nome, telefone, codigo_wbc, whatsapp_optin').in('id', ids)
          : { data: [] as never[] }
        const userIds = (alunos ?? []).map((a) => a.user_id).filter(Boolean) as string[]
        const { data: perfis } = userIds.length
          ? await supabaseAdmin.from('profiles').select('id, username').in('id', userIds)
          : { data: [] as never[] }
        const alunoMap = new Map((alunos ?? []).map((a) => [a.id, a]))
        const userMap = new Map((perfis ?? []).map((p) => [p.id, p.username]))

        return botJson({
          ativos: true,
          destinos: (cfg.numeros_avisos ?? []).filter(Boolean),
          avisos: avisos.map((a) => {
            const al = a.aluno_id ? alunoMap.get(a.aluno_id) : undefined
            return {
              id: a.id,
              tipo: a.tipo,
              nome: al?.nome || a.nome || 'Aluno',
              telefone: al?.telefone || a.telefone || null,
              usuario: al?.user_id ? (userMap.get(al.user_id) ?? null) : null,
              codigo_wbc: al?.codigo_wbc ?? null,
              // Aluno desligou as mensagens no Perfil: o bot só avisa a administração.
              whatsapp_optin: al?.whatsapp_optin !== false,
              plano: a.plano,
              valor_centavos: a.valor_centavos,
              data_inicio: a.data_inicio,
              data_fim: a.data_fim,
              criado_em: a.criado_em,
            }
          }),
        })
      },
      POST: async ({ request }) => {
        if (!botAuthorized(request)) return botUnauthorized()
        let raw: unknown
        try {
          raw = await request.json()
        } catch {
          return botJson({ error: 'invalid json' }, 400)
        }
        const parsed = marcarSchema.safeParse(raw)
        if (!parsed.success) return botJson({ error: 'invalid body' }, 400)

        const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
        const { data, error } = await supabaseAdmin
          .from('whatsapp_avisos_admin' as never)
          .update({ enviado_em: new Date().toISOString() } as never)
          .eq('id', parsed.data.id)
          .is('enviado_em', null)
          .select('id')
        if (error) return botJson({ error: (error as { message: string }).message }, 500)
        if (!data || (data as unknown[]).length === 0) return botJson({ duplicate: true }, 409)
        return botJson({ ok: true }, 201)
      },
    },
  },
})
