import { o as __toESM } from "../_runtime.mjs";
import { t as NumeroRola } from "./NumeroRola-DkCzt1PO.mjs";
import { f as todayISO, n as dataISOBrasilia } from "./format-iArLZJhg.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { B as fetchPerformances, Q as qk, f as useAuth, h as cn, p as Button } from "./router-DnI6Ua6-.mjs";
import { a as DialogFooter, l as EmptyState, n as Dialog, o as DialogHeader, r as DialogContent, s as DialogTitle, u as PageTitle } from "./AppShell-CkabgXvb.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { t as Textarea } from "./textarea-C1KlFMfs.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Trash2, h as Pencil, m as Plus, o as Trophy, s as TrendingUp } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/performance-DqsdPZ6b.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var periodos = [
	{
		id: "30d",
		label: "30 dias",
		dias: 30
	},
	{
		id: "3m",
		label: "3 meses",
		dias: 92
	},
	{
		id: "6m",
		label: "6 meses",
		dias: 183
	},
	{
		id: "1a",
		label: "1 ano",
		dias: 366
	},
	{
		id: "tudo",
		label: "Completo",
		dias: null
	}
];
var formVazio = () => ({
	exercicio: "",
	carga_kg: "",
	repeticoes: "",
	tempo: "",
	distancia: "",
	resultado: "",
	data: todayISO(),
	observacao: ""
});
function fmtData(iso) {
	const [y, m, d] = iso.slice(0, 10).split("-");
	return `${d}/${m}/${y}`;
}
function resumo(p) {
	const partes = [];
	if (p.carga_kg != null) partes.push(`${p.carga_kg} kg`);
	if (p.repeticoes != null) partes.push(`${p.repeticoes} reps`);
	if (p.tempo) partes.push(p.tempo);
	if (p.distancia) partes.push(p.distancia);
	if (p.resultado) partes.push(p.resultado);
	return partes.join(" · ") || "—";
}
/** Gráfico de linha simples (SVG) da evolução de carga. */
function Grafico({ pontos }) {
	if (pontos.length === 0) return null;
	const W = 600;
	const H = 180;
	const pad = 28;
	const valores = pontos.map((p) => p.valor);
	const min = Math.min(...valores);
	const max = Math.max(...valores);
	const span = max - min || 1;
	const x = (i) => pontos.length === 1 ? W / 2 : pad + i / (pontos.length - 1) * 544;
	const y = (v) => 152 - (v - min) / span * 124;
	const path = pontos.map((p, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(p.valor)}`).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: `0 0 ${W} ${H}`,
		className: "h-44 w-full",
		role: "img",
		"aria-label": "Gráfico de evolução",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: pad,
				y1: 152,
				x2: 572,
				y2: 152,
				className: "stroke-border",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
				x: pad,
				y: y(max) - 8,
				className: "fill-muted-foreground",
				fontSize: "11",
				children: [max, " kg"]
			}),
			min !== max && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
				x: pad,
				y: y(min) + 16,
				className: "fill-muted-foreground",
				fontSize: "11",
				children: [min, " kg"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: path,
				fill: "none",
				className: "stroke-primary",
				strokeWidth: "2.5",
				strokeLinejoin: "round"
			}),
			pontos.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: x(i),
				cy: y(p.valor),
				r: "4",
				className: "fill-primary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
				x: x(i),
				y: 172,
				textAnchor: "middle",
				className: "fill-muted-foreground",
				fontSize: "10",
				children: [
					p.data.slice(8, 10),
					"/",
					p.data.slice(5, 7)
				]
			})] }, i))
		]
	});
}
function PerformancePage() {
	const { aluno } = useAuth();
	const qc = useQueryClient();
	const [dialogAberto, setDialogAberto] = (0, import_react.useState)(false);
	const [editando, setEditando] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(formVazio());
	const [exercicioSel, setExercicioSel] = (0, import_react.useState)(null);
	const [periodo, setPeriodo] = (0, import_react.useState)("tudo");
	const [excluindo, setExcluindo] = (0, import_react.useState)(null);
	const { data: registros = [], isLoading } = useQuery({
		queryKey: [...qk.historicoPlanos(aluno?.id), "performances"],
		queryFn: () => fetchPerformances(aluno?.id),
		enabled: Boolean(aluno?.id)
	});
	const exercicios = (0, import_react.useMemo)(() => [...new Set(registros.map((r) => r.exercicio))].sort((a, b) => a.localeCompare(b)), [registros]);
	const selecionado = exercicioSel ?? exercicios[0] ?? null;
	const registrosExercicio = (0, import_react.useMemo)(() => {
		const cfg = periodos.find((p) => p.id === periodo);
		const corte = cfg.dias ? dataISOBrasilia(/* @__PURE__ */ new Date(Date.now() - cfg.dias * 864e5)) : null;
		return registros.filter((r) => r.exercicio === selecionado && (!corte || r.data >= corte)).sort((a, b) => a.data.localeCompare(b.data));
	}, [
		registros,
		selecionado,
		periodo
	]);
	const comCarga = registrosExercicio.filter((r) => r.carga_kg != null);
	const melhor = comCarga.length ? Math.max(...comCarga.map((r) => r.carga_kg)) : null;
	const ultima = comCarga.length ? comCarga[comCarga.length - 1].carga_kg : null;
	const salvar = useMutation({
		mutationFn: async () => {
			if (!aluno?.id) throw new Error("Sem aluno");
			const payload = {
				aluno_id: aluno.id,
				exercicio: form.exercicio.trim(),
				carga_kg: form.carga_kg ? Number(form.carga_kg.replace(",", ".")) : null,
				repeticoes: form.repeticoes ? Number(form.repeticoes) : null,
				tempo: form.tempo.trim() || null,
				distancia: form.distancia.trim() || null,
				resultado: form.resultado.trim() || null,
				data: form.data,
				observacao: form.observacao.trim() || null
			};
			if (!payload.exercicio) throw new Error("Informe o exercício");
			if (editando) {
				const { error } = await supabase.from("performances").update(payload).eq("id", editando.id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("performances").insert(payload);
				if (error) throw error;
			}
		},
		onSuccess: () => {
			toast.success(editando ? "Registro atualizado." : "Marca registrada.");
			setDialogAberto(false);
			setEditando(null);
			qc.invalidateQueries({ queryKey: [...qk.historicoPlanos(aluno?.id), "performances"] });
		},
		onError: (e) => toast.error(e?.message ?? "Erro ao salvar.")
	});
	const excluir = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("performances").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Registro excluído.");
			setExcluindo(null);
			qc.invalidateQueries({ queryKey: [...qk.historicoPlanos(aluno?.id), "performances"] });
		},
		onError: (e) => toast.error(e?.message ?? "Erro ao excluir.")
	});
	function abrirNovo() {
		setEditando(null);
		setForm(formVazio());
		setDialogAberto(true);
	}
	function abrirEdicao(p) {
		setEditando(p);
		setForm({
			exercicio: p.exercicio,
			carga_kg: p.carga_kg != null ? String(p.carga_kg) : "",
			repeticoes: p.repeticoes != null ? String(p.repeticoes) : "",
			tempo: p.tempo ?? "",
			distancia: p.distancia ?? "",
			resultado: p.resultado ?? "",
			data: p.data,
			observacao: p.observacao ?? ""
		});
		setDialogAberto(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Evolução",
			title: "Performance",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: abrirNovo,
				size: "sm",
				className: "gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Registrar marca"]
			})
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : registros.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(EmptyState, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "mx-auto mb-3 size-8 text-muted-foreground" }), "Nenhuma marca registrada ainda. Toque em \"Registrar marca\" para começar a acompanhar sua evolução."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: exercicios.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setExercicioSel(ex),
						className: cn("rounded-full border px-3 py-1.5 text-xs font-medium uppercase tracking-wide transition-colors", selecionado === ex ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
						children: ex
					}, ex))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: periodos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setPeriodo(p.id),
						className: cn("rounded-md px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide transition-colors", periodo === p.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"),
						children: p.label
					}, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "surface-panel p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "size-3.5" }), " Melhor marca"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-foreground",
							children: melhor != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumeroRola, { valor: `${melhor} kg` }) : "—"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "surface-panel p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Última marca"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl text-foreground",
							children: ultima != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumeroRola, { valor: `${ultima} kg` }) : "—"
						})]
					})]
				}),
				comCarga.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface-panel p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow mb-2",
						children: ["Evolução — ", selecionado]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grafico, { pontos: comCarga.map((r) => ({
						data: r.data,
						valor: r.carga_kg
					})) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: ["Histórico — ", selecionado]
					}), registrosExercicio.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhum registro neste período." }) : [...registrosExercicio].reverse().map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "surface-panel flex items-center gap-3 px-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-foreground",
									children: resumo(p)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [fmtData(p.data), p.observacao ? ` · ${p.observacao}` : ""]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => abrirEdicao(p),
								className: "flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-primary",
								"aria-label": "Editar registro",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setExcluindo(p),
								className: "flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive",
								"aria-label": "Excluir registro",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})
						]
					}, p.id))]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: dialogAberto,
			onOpenChange: setDialogAberto,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[90vh] overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editando ? "Editar marca" : "Registrar marca" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "exercicio",
									children: "Exercício / movimento *"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "exercicio",
									list: "exercicios-conhecidos",
									value: form.exercicio,
									onChange: (e) => setForm({
										...form,
										exercicio: e.target.value
									}),
									placeholder: "Ex.: Back Squat, Snatch, Clean & Jerk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
									id: "exercicios-conhecidos",
									children: exercicios.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: ex }, ex))
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "carga",
										children: "Carga (kg)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "carga",
										inputMode: "decimal",
										value: form.carga_kg,
										onChange: (e) => setForm({
											...form,
											carga_kg: e.target.value
										}),
										placeholder: "80"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "reps",
										children: "Repetições"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "reps",
										inputMode: "numeric",
										value: form.repeticoes,
										onChange: (e) => setForm({
											...form,
											repeticoes: e.target.value
										}),
										placeholder: "3"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "tempo",
										children: "Tempo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "tempo",
										value: form.tempo,
										onChange: (e) => setForm({
											...form,
											tempo: e.target.value
										}),
										placeholder: "12:30"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "distancia",
										children: "Distância"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "distancia",
										value: form.distancia,
										onChange: (e) => setForm({
											...form,
											distancia: e.target.value
										}),
										placeholder: "5 km"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "resultado",
								children: "Resultado"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "resultado",
								value: form.resultado,
								onChange: (e) => setForm({
									...form,
									resultado: e.target.value
								}),
								placeholder: "Ex.: 45 reps no AMRAP"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "data",
								children: "Data"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "data",
								type: "date",
								value: form.data,
								onChange: (e) => setForm({
									...form,
									data: e.target.value
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "obs",
								children: "Observação"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "obs",
								value: form.observacao,
								onChange: (e) => setForm({
									...form,
									observacao: e.target.value
								}),
								rows: 2
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => setDialogAberto(false),
						children: "Cancelar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => salvar.mutate(),
						disabled: salvar.isPending,
						children: salvar.isPending ? "Salvando…" : "Salvar"
					})] })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: Boolean(excluindo),
			onOpenChange: () => setExcluindo(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Excluir registro?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
				"A marca de ",
				excluindo?.exercicio,
				" de ",
				excluindo ? fmtData(excluindo.data) : "",
				" será removida permanentemente."
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Voltar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
				onClick: () => excluindo && excluir.mutate(excluindo.id),
				className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
				children: "Excluir"
			})] })] })
		})
	] });
}
export { PerformancePage as component };
