import { t as WhatsAppButton } from "./WhatsAppButton-DUSMtNnQ.mjs";
import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { f as useAuth } from "./router-BH0sOT7Z.mjs";
import { c as zerarDuasEtapas, i as listarUsuarios, t as definirPerfil } from "./admin-users.functions-DY-XuyOV.mjs";
import { a as SelectTrigger, i as SelectItem, n as Select, o as SelectValue, r as SelectContent, t as RedefinirSenhaButton } from "./select-I0EBNLef.mjs";
import { l as maskTelefone } from "./format-iArLZJhg.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-CmlPYB90.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/usuarios-UazLFBbu.js
var import_jsx_runtime = require_jsx_runtime();
var PERFIS = [
	"aluno",
	"professor",
	"admin"
];
var GRUPOS = [
	{
		titulo: "Administradores",
		vazio: "Nenhum administrador.",
		perfis: ["admin_master", "admin"]
	},
	{
		titulo: "Professores",
		vazio: "Nenhum professor.",
		perfis: ["professor"]
	},
	{
		titulo: "Alunos",
		vazio: "Nenhum aluno.",
		perfis: ["aluno"]
	}
];
function UsuariosAdmin() {
	const { isAdmin, isAdminMaster, user, loading } = useAuth();
	const qc = useQueryClient();
	const listar = useServerFn(listarUsuarios);
	const definir = useServerFn(definirPerfil);
	const { data: usuarios = [], isLoading } = useQuery({
		queryKey: ["admin-usuarios"],
		queryFn: () => listar(),
		enabled: isAdmin
	});
	const alterar = useMutation({
		mutationFn: (v) => definir({ data: v }),
		onSuccess: () => {
			toast.success("Perfil atualizado.");
			qc.invalidateQueries({ queryKey: ["admin-usuarios"] });
			qc.invalidateQueries({ queryKey: ["admin-alunos"] });
			qc.invalidateQueries({ queryKey: ["admin-contas-sem-ficha"] });
			qc.invalidateQueries({ queryKey: ["admin-relatorio-alunos"] });
		},
		onError: (e) => toast.error(e?.message ?? "Não foi possível alterar o perfil.")
	});
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Verificando permissões…" });
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Esta área é exclusiva da administração." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
		eyebrow: "Administração",
		title: "Usuários"
	}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando usuários…" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-6",
		children: GRUPOS.map((g) => {
			const lista = usuarios.filter((u) => g.perfis.includes(u.perfil));
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mb-2 font-display text-xl text-foreground",
				children: [
					g.titulo,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted-foreground",
						children: [
							"(",
							lista.length,
							")"
						]
					})
				]
			}), lista.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: g.vazio }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: lista.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface-panel px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg text-foreground",
							children: u.nome
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] tracking-wide text-primary",
							children: u.codigo_wbc ?? "sem ID"
						}),
						u.username && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-foreground",
							children: ["@", u.username]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: u.email
						}),
						u.telefone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-xs text-muted-foreground",
							children: [maskTelefone(u.telefone), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppButton, {
								telefone: u.telefone,
								nome: u.nome
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [
								u.perfil === "admin_master" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-primary",
									children: "Administrador Master"
								}) : u.id === user?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-primary",
									children: "Você · Administrador"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: u.perfil,
									onValueChange: (v) => alterar.mutate({
										userId: u.id,
										perfil: v
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PERFIS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: p,
										children: p === "aluno" ? "Aluno" : p === "professor" ? "Professor" : "Administrador"
									}, p)) })]
								}),
								u.perfil !== "admin_master" && u.id !== user?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedefinirSenhaButton, {
										userId: u.id,
										nome: u.nome,
										variante: "texto"
									})
								}),
								isAdminMaster && u.perfil === "admin" && u.id !== user?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZerarDuasEtapasButton, {
									userId: u.id,
									nome: u.nome
								})
							]
						})
					]
				}, u.id))
			})] }, g.titulo);
		})
	})] });
}
/** Celular perdido ou trocado: apaga o Google Authenticator do admin; ele cadastra de novo na próxima entrada. */
function ZerarDuasEtapasButton({ userId, nome }) {
	const zerar = useServerFn(zerarDuasEtapas);
	const m = useMutation({
		mutationFn: () => zerar({ data: { userId } }),
		onSuccess: () => toast.success(`Duas etapas de ${nome} zeradas. Na próxima entrada, cadastra o celular de novo.`),
		onError: (e) => toast.error(e instanceof Error ? e.message : "Não foi possível zerar.")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "mt-2 text-sm text-muted-foreground underline-offset-4 hover:underline disabled:opacity-50",
		disabled: m.isPending,
		onClick: () => {
			if (window.confirm(`Zerar o Google Authenticator de ${nome}? Use quando a pessoa perdeu ou trocou de celular.`)) m.mutate();
		},
		children: m.isPending ? "Zerando…" : "Zerar duas etapas"
	});
}
export { UsuariosAdmin as component };
