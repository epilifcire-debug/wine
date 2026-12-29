import { o as __toESM } from "../_runtime.mjs";
import { n as emailVisivel } from "./auth-usuario.functions-DNw_0tLM.mjs";
import { $ as qk, I as fetchMinhasReservas, N as fetchMeuPlano, Q as precoBRL, Z as planoSemLimite, d as useInstalarApp, et as signedAvatar, f as useAuth, g as aulasNaSemana, p as Button, v as aulasRestantes } from "./router-BH0sOT7Z.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { l as maskTelefone, o as formatDateLong, p as tratamentoAluno, r as erroTelefone, s as formatHora, t as GENEROS } from "./format-iArLZJhg.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { t as Textarea } from "./textarea-C1KlFMfs.mjs";
import { t as Switch } from "./switch-Dd_vT8Ly.mjs";
import { l as EmptyState, u as PageTitle } from "./AppShell-CmlPYB90.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { D as KeyRound, S as LogOut, V as Camera } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/perfil-oDFobVBL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Perfil() {
	const { perfil, aluno, user, refresh } = useAuth();
	const navigate = useNavigate();
	const qc = useQueryClient();
	const fileRef = (0, import_react.useRef)(null);
	const [form, setForm] = (0, import_react.useState)({
		nome: perfil?.nome ?? aluno?.nome ?? "",
		telefone: maskTelefone(perfil?.telefone ?? aluno?.telefone ?? ""),
		genero: aluno?.genero ?? "",
		email: aluno?.email ?? emailVisivel(user?.email) ?? "",
		username: perfil?.username ?? "",
		endereco: aluno?.endereco ?? "",
		contato_emergencia: aluno?.contato_emergencia ?? "",
		observacoes: aluno?.observacoes ?? ""
	});
	const app = useInstalarApp();
	const [novaSenha, setNovaSenha] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const carregadoDe = (0, import_react.useRef)(null);
	const chaveDados = `${perfil?.id ?? ""}:${aluno?.id ?? ""}`;
	(0, import_react.useEffect)(() => {
		if (!perfil && !aluno) return;
		if (carregadoDe.current === chaveDados) return;
		carregadoDe.current = chaveDados;
		setForm({
			nome: perfil?.nome ?? aluno?.nome ?? "",
			telefone: maskTelefone(perfil?.telefone ?? aluno?.telefone ?? ""),
			genero: aluno?.genero ?? "",
			email: aluno?.email ?? emailVisivel(user?.email) ?? "",
			username: perfil?.username ?? "",
			endereco: aluno?.endereco ?? "",
			contato_emergencia: aluno?.contato_emergencia ?? "",
			observacoes: aluno?.observacoes ?? ""
		});
	}, [
		chaveDados,
		perfil,
		aluno,
		user?.email
	]);
	const { data: sensiveis } = useQuery({
		queryKey: ["meus-sensiveis", aluno?.id],
		enabled: Boolean(aluno?.id),
		queryFn: async () => {
			const { data } = await supabase.from("alunos_sensiveis").select("data_nascimento").eq("aluno_id", aluno.id).maybeSingle();
			return data ?? { data_nascimento: "" };
		}
	});
	const [nascimento, setNascimento] = (0, import_react.useState)(null);
	const nascValue = nascimento ?? sensiveis?.data_nascimento ?? "";
	const { data: optinRow } = useQuery({
		queryKey: ["meu-optin", aluno?.id],
		enabled: Boolean(aluno?.id),
		queryFn: async () => {
			const { data } = await supabase.from("alunos").select("whatsapp_optin").eq("id", aluno.id).maybeSingle();
			return data ?? { whatsapp_optin: true };
		}
	});
	const [optin, setOptin] = (0, import_react.useState)(null);
	const optinValue = optin ?? optinRow?.whatsapp_optin ?? true;
	async function alterarOptin(valor) {
		if (!aluno?.id) return;
		setOptin(valor);
		const { error } = await supabase.from("alunos").update({ whatsapp_optin: valor }).eq("id", aluno.id);
		if (error) {
			setOptin(!valor);
			toast.error("Não foi possível atualizar a preferência de WhatsApp.");
			return;
		}
		qc.invalidateQueries({ queryKey: ["meu-optin"] });
		toast.success(valor ? "WhatsApp ativado." : "WhatsApp desativado.");
	}
	const { data: fotoUrl } = useQuery({
		queryKey: ["avatar", perfil?.foto_url],
		queryFn: () => signedAvatar(perfil?.foto_url)
	});
	const { data: plano } = useQuery({
		queryKey: [...qk.planos, aluno?.plano_id],
		queryFn: () => fetchMeuPlano(aluno?.plano_id),
		enabled: Boolean(aluno?.plano_id)
	});
	const { data: reservas = [] } = useQuery({
		queryKey: [...qk.reservas, aluno?.id],
		queryFn: () => fetchMinhasReservas(aluno?.id),
		enabled: Boolean(aluno?.id)
	});
	function set(campo, valor) {
		setForm((f) => ({
			...f,
			[campo]: valor
		}));
	}
	async function enviarFoto(file) {
		if (!user) return;
		if (file.size > 5242880) {
			toast.error("A imagem deve ter no máximo 5 MB.");
			return;
		}
		setBusy(true);
		const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
		const path = `${user.id}/avatar-${Date.now()}.${ext}`;
		const { error: upErr } = await supabase.storage.from("avatars").upload(path, file, {
			upsert: true,
			contentType: file.type
		});
		if (upErr) {
			setBusy(false);
			toast.error("Não foi possível enviar a foto.");
			return;
		}
		await supabase.from("profiles").update({ foto_url: path }).eq("id", user.id);
		if (aluno?.id) await supabase.from("alunos").update({ foto_url: path }).eq("id", aluno.id);
		setBusy(false);
		toast.success("Foto atualizada.");
		await refresh();
		qc.invalidateQueries({ queryKey: ["avatar"] });
	}
	async function salvar(e) {
		e.preventDefault();
		if (!user) return;
		const erroTel = erroTelefone(form.telefone);
		if (erroTel) {
			toast.error(erroTel);
			return;
		}
		const username = form.username.trim().toLowerCase();
		if (username && !/^[a-z0-9._]{3,20}$/.test(username)) {
			toast.error("O usuário deve ter de 3 a 20 caracteres: letras, números, ponto ou _.");
			return;
		}
		setBusy(true);
		const { error: e1raw } = await supabase.from("profiles").update({
			nome: form.nome,
			telefone: form.telefone,
			username: username || null
		}).eq("id", user.id);
		const e1 = e1raw && e1raw.code === "23505" ? { message: "Este nome de usuário já está em uso." } : e1raw;
		let e2 = null;
		if (aluno?.id) {
			const { error } = await supabase.from("alunos").update({
				nome: form.nome,
				telefone: form.telefone,
				genero: form.genero || null,
				email: form.email,
				endereco: form.endereco,
				contato_emergencia: form.contato_emergencia,
				observacoes: form.observacoes
			}).eq("id", aluno.id);
			e2 = error;
		}
		let e3 = null;
		if (aluno?.id && nascValue) {
			const { error } = await supabase.from("alunos_sensiveis").upsert({
				aluno_id: aluno.id,
				data_nascimento: nascValue || null
			}, { onConflict: "aluno_id" });
			e3 = error;
		}
		setBusy(false);
		const falha = e1 || e2 || e3;
		if (falha) {
			console.error("Erro ao salvar perfil", {
				e1,
				e2,
				e3
			});
			toast.error(falha?.message ?? "Não foi possível salvar todos os dados.");
			return;
		}
		toast.success("Perfil atualizado.");
		await refresh();
		qc.invalidateQueries({ queryKey: ["meus-sensiveis"] });
		qc.invalidateQueries({ queryKey: ["admin-alunos"] });
	}
	async function trocarSenha() {
		if (novaSenha.length < 6) {
			toast.error("A senha precisa ter ao menos 6 caracteres.");
			return;
		}
		const { error } = await supabase.auth.updateUser({ password: novaSenha });
		if (error) {
			toast.error(error.message);
			return;
		}
		setNovaSenha("");
		toast.success("Senha alterada.");
	}
	async function sair() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/auth",
			replace: true
		});
	}
	const historico = reservas.filter((r) => r.horarios);
	const usadasSemana = aulasNaSemana(reservas);
	const semLimite = planoSemLimite(plano);
	const restantes = aulasRestantes(plano, reservas);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
				eyebrow: tratamentoAluno(form.genero),
				title: "Perfil"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel flex items-center gap-4 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => fileRef.current?.click(),
						className: "group relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/40 bg-surface-2",
						"aria-label": "Trocar foto de perfil",
						children: [fotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: fotoUrl,
							alt: "Foto de perfil",
							className: "size-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl text-primary",
							children: (perfil?.nome ?? "A").charAt(0).toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity group-hover:opacity-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-5 text-primary" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileRef,
						type: "file",
						accept: "image/*",
						className: "hidden",
						onChange: (e) => {
							const f = e.target.files?.[0];
							if (f) enviarFoto(f);
							e.target.value = "";
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-display text-2xl text-foreground",
								children: perfil?.nome
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: user?.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => fileRef.current?.click(),
								className: "mt-1 text-[11px] font-semibold text-primary",
								children: "Trocar foto"
							})
						]
					})
				]
			}),
			(app.podeInstalar || app.mostrarDicaIOS) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel flex flex-wrap items-center justify-between gap-3 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium text-foreground",
						children: "Instalar o app no celular"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: app.podeInstalar ? "Abra o Wine Barbell Club direto da tela inicial, como um aplicativo." : "No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”."
					})]
				}), app.podeInstalar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					onClick: () => app.instalar(),
					children: "Instalar"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: salvar,
				className: "surface-panel space-y-4 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Meus dados"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-nome",
						label: "Nome completo",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-nome",
							value: form.nome,
							onChange: (e) => set("nome", e.target.value),
							maxLength: 120
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-usuario",
						label: "Nome de usuário (para entrar)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-usuario",
							autoCapitalize: "none",
							autoComplete: "username",
							value: form.username,
							onChange: (e) => set("username", e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, "")),
							maxLength: 20,
							placeholder: "ex.: joao.silva"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Campo, {
						id: "p-genero",
						label: "Gênero",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: GENEROS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => set("genero", form.genero === g.value ? "" : g.value),
								"aria-pressed": form.genero === g.value,
								className: form.genero === g.value ? "rounded-md border border-primary bg-primary/15 px-3 py-2 text-sm font-semibold text-primary" : "rounded-md border border-border px-3 py-2 text-sm text-muted-foreground",
								children: g.label
							}, g.value))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: "Usado apenas para a forma de tratamento dentro do app."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-nasc",
						label: "Data de nascimento",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-nasc",
							type: "date",
							value: nascValue ?? "",
							onChange: (e) => setNascimento(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Campo, {
						id: "p-tel",
						label: "Telefone",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-tel",
							value: form.telefone ?? "",
							onChange: (e) => set("telefone", maskTelefone(e.target.value)),
							placeholder: "(99)99999-9999",
							inputMode: "numeric",
							maxLength: 14,
							"aria-invalid": Boolean(erroTelefone(form.telefone))
						}), erroTelefone(form.telefone) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-snug text-destructive",
							children: erroTelefone(form.telefone)
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-email",
						label: "E-mail de contato",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-email",
							type: "email",
							value: form.email ?? "",
							onChange: (e) => set("email", e.target.value),
							maxLength: 255
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-end",
						label: "Endereço",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-end",
							value: form.endereco ?? "",
							onChange: (e) => set("endereco", e.target.value),
							maxLength: 255
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-emerg",
						label: "Contato de emergência",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-emerg",
							value: form.contato_emergencia ?? "",
							onChange: (e) => set("contato_emergencia", e.target.value),
							maxLength: 255
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-obs",
						label: "Observações",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "p-obs",
							value: form.observacoes ?? "",
							onChange: (e) => set("observacoes", e.target.value),
							rows: 3,
							maxLength: 2e3
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: "Sua data de nascimento fica protegida: só você e a administração do estúdio podem vê-la."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy,
						className: "w-full",
						children: "Salvar alterações"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel space-y-2 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Meu plano"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl text-gold-gradient",
						children: plano && plano.ativo ? plano.nome : "Sem plano definido"
					}),
					plano && plano.ativo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [plano.limite_semanal ? `${plano.limite_semanal} aula(s) por semana` : plano.ilimitado === true ? "Aulas ilimitadas" : "Sem limite semanal definido", plano.preco_centavos ? ` · ${precoBRL(plano.preco_centavos)}/mês` : ""]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Fale com o estúdio para escolher seu plano."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-foreground",
						children: !plano || !plano.ativo ? "0 aula(s) disponível(is) nesta semana" : semLimite ? `∞ aulas · ${usadasSemana} reservada(s) nesta semana` : restantes ? `${restantes.valor} aula(s) restante(s) ${restantes.periodo === "mês" ? "neste mês" : "nesta semana"}` : `${usadasSemana} aula(s) reservada(s) nesta semana`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel space-y-3 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Comunicação"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "p-whatsapp",
							children: "Receber confirmações e lembretes pelo WhatsApp"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: "O envio continua sendo feito pelo bot apenas quando houver reservas."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "p-whatsapp",
						checked: optinValue,
						onCheckedChange: alterarOptin,
						disabled: !aluno?.id
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel space-y-3 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Segurança"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Campo, {
						id: "p-senha",
						label: "Nova senha",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-senha",
							type: "password",
							value: novaSenha,
							onChange: (e) => setNovaSenha(e.target.value),
							placeholder: "••••••••"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "w-full",
						onClick: trocarSenha,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4" }), " Alterar senha"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2",
				children: "Histórico de aulas"
			}), historico.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Você ainda não reservou aulas." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: historico.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface-panel flex items-center justify-between px-4 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium text-foreground",
						children: r.horarios.modalidades?.nome ?? "Aula"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							formatDateLong(r.horarios.data),
							" · ",
							formatHora(r.horarios.horario)
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: r.status === "confirmada" ? "text-xs font-semibold text-primary" : "text-xs text-muted-foreground",
						children: r.status === "confirmada" ? "Confirmada" : "Cancelada"
					})]
				}, r.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				className: "w-full text-destructive",
				onClick: sair,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Sair da conta"]
			})
		]
	});
}
function Campo({ id, label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), children]
	});
}
export { Perfil as component };
