import { o as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-Dp2CVmuw.mjs";
import { $ as qk, L as fetchModalidades, M as fetchHorarios, h as cn, m as buttonVariants, p as Button, z as fetchOcupacao } from "./router-BFC8nUvG.mjs";
import { f as todayISO, o as formatDateLong, s as formatHora } from "./format-iArLZJhg.mjs";
import { t as AdminGuard } from "./AdminGuard-ClFUhYaM.mjs";
import { a as DialogFooter, c as DialogTrigger, l as EmptyState, n as Dialog, o as DialogHeader, r as DialogContent, s as DialogTitle, u as PageTitle } from "./AppShell-CoCgTR3P.mjs";
import { n as somenteCampos, t as RecordDialog } from "./RecordDialog-DAmHS4oE.mjs";
import { t as useServerFn } from "./useServerFn-C4MBUhiH.mjs";
import { i as listarUsuarios } from "./admin-users.functions-epYi5i0w.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { t as Textarea } from "./textarea-C1KlFMfs.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-qbUOcRKt.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { L as ChevronRight, R as ChevronLeft, c as Trash2, f as Repeat, h as Pencil, m as Plus, t as X, z as ChevronDown } from "../_libs/lucide-react.mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
// node_modules/.nitro/vite/services/ssr/assets/horarios-CRZAYg5k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Calendar({ className, classNames, showOutsideDays = true, captionLayout = "label", buttonVariant = "ghost", formatters, components, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn("bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, className),
		captionLayout,
		formatters: {
			formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
			...formatters
		},
		classNames: {
			root: cn("w-fit", defaultClassNames.root),
			months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
			month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
			nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
			button_previous: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_previous),
			button_next: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_next),
			month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
			dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", defaultClassNames.dropdowns),
			dropdown_root: cn("has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border", defaultClassNames.dropdown_root),
			dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
			caption_label: cn("select-none font-medium", captionLayout === "label" ? "text-sm" : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5", defaultClassNames.caption_label),
			table: "w-full border-collapse",
			weekdays: cn("flex", defaultClassNames.weekdays),
			weekday: cn("text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal", defaultClassNames.weekday),
			week: cn("mt-2 flex w-full", defaultClassNames.week),
			week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
			week_number: cn("text-muted-foreground select-none text-[0.8rem]", defaultClassNames.week_number),
			day: cn("group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md", defaultClassNames.day),
			range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
			range_middle: cn("rounded-none", defaultClassNames.range_middle),
			range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
			today: cn("bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none", defaultClassNames.today),
			outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
			disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
			hidden: cn("invisible", defaultClassNames.hidden),
			...classNames
		},
		components: {
			Root: ({ className, rootRef, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-slot": "calendar",
					ref: rootRef,
					className: cn(className),
					...props
				});
			},
			Chevron: ({ className, orientation, ...props }) => {
				if (orientation === "left") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					className: cn("size-4", className),
					...props
				});
				if (orientation === "right") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
					className: cn("size-4", className),
					...props
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("size-4", className),
					...props
				});
			},
			DayButton: CalendarDayButton,
			WeekNumber: ({ children, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					...props,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-(--cell-size) items-center justify-center text-center",
						children
					})
				});
			},
			...components
		},
		...props
	});
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (modifiers.focused) ref.current?.focus();
	}, [modifiers.focused]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		ref,
		variant: "ghost",
		size: "icon",
		"data-day": day.date.toLocaleDateString(),
		"data-selected-single": modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle,
		"data-range-start": modifiers.range_start,
		"data-range-end": modifiers.range_end,
		"data-range-middle": modifiers.range_middle,
		className: cn("data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70", defaultClassNames.day, className),
		...props
	});
}
function AdminHorarios() {
	const qc = useQueryClient();
	const { data: modalidades = [] } = useQuery({
		queryKey: qk.modalidades,
		queryFn: fetchModalidades
	});
	const { data: horarios = [], isLoading } = useQuery({
		queryKey: [...qk.horarios, "admin"],
		queryFn: () => fetchHorarios(true)
	});
	const { data: ocupacao } = useQuery({
		queryKey: ["ocupacao"],
		queryFn: fetchOcupacao
	});
	const listar = useServerFn(listarUsuarios);
	const { data: usuarios = [] } = useQuery({
		queryKey: ["admin-usuarios"],
		queryFn: () => listar()
	});
	const professores = usuarios.filter((u) => u.perfil === "professor" || u.perfil === "admin").map((u) => ({
		value: u.id,
		label: `${u.nome}${u.perfil === "admin" ? " (administrador)" : ""}`
	}));
	const campos = [
		{
			name: "modalidade_id",
			label: "Modalidade",
			type: "select",
			required: true,
			options: modalidades.map((m) => ({
				value: m.id,
				label: m.nome
			}))
		},
		{
			name: "instrutor",
			label: "Professor (texto livre)",
			required: true,
			maxLength: 80
		},
		{
			name: "professor_user_id",
			label: "Conta do professor",
			type: "select",
			options: professores,
			hint: "A aula aparece em Minhas aulas dessa conta, que pode marcar presença. O admin também marca na Agenda."
		},
		{
			name: "data",
			label: "Data",
			type: "date",
			required: true
		},
		{
			name: "horario",
			label: "Horário",
			type: "time",
			required: true
		},
		{
			name: "limite_vagas",
			label: "Limite de vagas",
			type: "number",
			required: true
		},
		{
			name: "observacoes",
			label: "Observações",
			type: "textarea"
		}
	];
	const salvar = useMutation({
		mutationFn: async ({ id, values }) => {
			const payload = somenteCampos(values, campos);
			payload.limite_vagas = Number(values.limite_vagas) || 1;
			payload.professor_user_id = values.professor_user_id || null;
			const { error } = id ? await supabase.from("horarios").update(payload).eq("id", id) : await supabase.from("horarios").insert(payload);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Horário salvo.");
			qc.invalidateQueries({ queryKey: qk.horarios });
		},
		onError: (e) => toast.error(e.message)
	});
	const excluir = useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("horarios").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success("Horário removido.");
			qc.invalidateQueries({ queryKey: qk.horarios });
		},
		onError: (e) => toast.error(e.message)
	});
	const alternarCancelamento = useMutation({
		mutationFn: async ({ id, cancelada }) => {
			const { error } = await supabase.from("horarios").update({ cancelada }).eq("id", id);
			if (error) throw error;
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: qk.horarios })
	});
	const criarVarias = useMutation({
		mutationFn: async (payload) => {
			const { error } = await supabase.from("horarios").insert(payload);
			if (error) throw error;
		},
		onSuccess: (_d, vars) => {
			toast.success(vars.length === 1 ? "Aula criada." : `${vars.length} aulas criadas.`);
			qc.invalidateQueries({ queryKey: qk.horarios });
		},
		onError: (e) => toast.error(e.message)
	});
	const conflitosDe = (data, horario, ignorarId) => horarios.filter((h) => h.id !== ignorarId && !h.cancelada && h.data === data && formatHora(h.horario) === formatHora(horario));
	const [conflitos, setConflitos] = (0, import_react.useState)([]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTitle, {
			eyebrow: "Administração",
			title: "Horários",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecorrenciaDialog, {
					modalidades: modalidades.map((m) => ({
						value: m.id,
						label: m.nome
					})),
					professores,
					onSubmit: (payload) => criarVarias.mutateAsync(payload)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NovaAulaDialog, {
					modalidades: modalidades.map((m) => ({
						value: m.id,
						label: m.nome
					})),
					professores,
					checarConflitos: (data, horario) => conflitosDe(data, horario),
					onConflito: setConflitos,
					onSubmit: (payload) => criarVarias.mutateAsync(payload)
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: conflitos.length > 0,
			onOpenChange: (o) => !o && setConflitos([]),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-2xl",
					children: "Choque de horário"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Já existe aula cadastrada neste dia e horário:" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1",
							children: conflitos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-md border border-border px-3 py-2 text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: c.modalidades?.nome ?? "Aula" }),
									" · ",
									formatDateLong(c.data),
									" às",
									" ",
									formatHora(c.horario),
									" · ",
									c.instrutor
								]
							}, c.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Escolha outro horário ou outra data." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "w-full",
					onClick: () => setConflitos([]),
					children: "Entendi"
				}) })
			] })
		}),
		isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Carregando…" }) : horarios.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "Nenhuma aula cadastrada." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: horarios.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "surface-panel flex items-center gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-display text-lg text-foreground",
						children: h.modalidades?.nome
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							formatDateLong(h.data),
							" · ",
							formatHora(h.horario),
							" · ",
							h.instrutor,
							" ·",
							" ",
							ocupacao?.get(h.id) ?? 0,
							"/",
							h.limite_vagas,
							" vagas"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: h.cancelada ? "outline" : "ghost",
							onClick: () => alternarCancelamento.mutate({
								id: h.id,
								cancelada: !h.cancelada
							}),
							children: h.cancelada ? "Reativar" : "Cancelar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordDialog, {
							title: "Editar aula",
							fields: campos,
							initial: h,
							trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Editar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
							}),
							onSubmit: async (values) => {
								const c = conflitosDe(values.data, values.horario, h.id);
								if (c.length > 0) {
									setConflitos(c);
									throw new Error("Já existe uma aula neste dia e horário.");
								}
								await salvar.mutateAsync({
									id: h.id,
									values
								});
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Excluir",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Excluir esta aula?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "As reservas dos alunos para este horário serão removidas." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancelar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: () => excluir.mutate(h.id),
							children: "Excluir"
						})] })] })] })
					]
				})]
			}, h.id))
		})
	] });
}
function toISO(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function NovaAulaDialog({ modalidades, professores, checarConflitos, onConflito, onSubmit }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [datas, setDatas] = (0, import_react.useState)([]);
	const [form, setForm] = (0, import_react.useState)({
		modalidade_id: "",
		instrutor: "",
		professor_user_id: "",
		horario: "",
		limite_vagas: 10,
		observacoes: ""
	});
	function set(campo, valor) {
		setForm((f) => ({
			...f,
			[campo]: valor
		}));
	}
	async function handleSubmit(e) {
		e.preventDefault();
		if (datas.length === 0) {
			toast.error("Selecione ao menos uma data no calendário.");
			return;
		}
		const ordenadas = [...datas].sort((a, b) => a.getTime() - b.getTime());
		const conflitos = ordenadas.flatMap((d) => checarConflitos(toISO(d), form.horario));
		if (conflitos.length > 0) {
			onConflito(conflitos);
			return;
		}
		setBusy(true);
		try {
			await onSubmit(ordenadas.map((d) => ({
				modalidade_id: form.modalidade_id,
				instrutor: form.instrutor,
				professor_user_id: form.professor_user_id || null,
				horario: form.horario,
				limite_vagas: Number(form.limite_vagas) || 1,
				observacoes: form.observacoes || null,
				data: toISO(d)
			})));
			setOpen(false);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (o) => {
			setOpen(o);
			if (o) {
				setDatas([]);
				setForm({
					modalidade_id: "",
					instrutor: "",
					professor_user_id: "",
					horario: "",
					limite_vagas: 10,
					observacoes: ""
				});
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Nova"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-display text-2xl",
				children: "Nova aula"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "na-mod",
							children: "Modalidade"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "na-mod",
							required: true,
							value: form.modalidade_id,
							onChange: (e) => set("modalidade_id", e.target.value),
							className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Selecione…"
							}), modalidades.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: m.value,
								children: m.label
							}, m.value))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "na-inst",
							children: "Professor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "na-inst",
							required: true,
							maxLength: 80,
							value: form.instrutor,
							onChange: (e) => set("instrutor", e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContaProfessor, {
						id: "na-conta",
						professores,
						value: form.professor_user_id,
						onChange: (v) => set("professor_user_id", v)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Datas das aulas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: "Toque em vários dias para repetir a mesma aula na semana ou no mês."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
								mode: "multiple",
								selected: datas,
								onSelect: (d) => setDatas(d ?? []),
								className: "pointer-events-auto rounded-md border border-border p-3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-primary",
								children: datas.length === 0 ? "Nenhuma data selecionada" : `${datas.length} data${datas.length === 1 ? "" : "s"} selecionada${datas.length === 1 ? "" : "s"}`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "na-hora",
							children: "Horário"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "na-hora",
							type: "time",
							required: true,
							value: form.horario,
							onChange: (e) => set("horario", e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "na-vagas",
							children: "Limite de vagas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "na-vagas",
							type: "number",
							min: 1,
							required: true,
							value: form.limite_vagas,
							onChange: (e) => set("limite_vagas", Number(e.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "na-obs",
							children: "Observações"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "na-obs",
							rows: 3,
							value: form.observacoes,
							onChange: (e) => set("observacoes", e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy,
						className: "w-full",
						children: busy ? "Salvando…" : "Criar aulas"
					}) })
				]
			})]
		})]
	});
}
var REPETICOES = [
	{
		dias: 1,
		label: "Todo dia"
	},
	{
		dias: 2,
		label: "A cada 2 dias"
	},
	{
		dias: 3,
		label: "A cada 3 dias"
	}
];
/** Limite de segurança para não gerar centenas de aulas por engano. */
var MAX_DIAS_PERIODO = 92;
function somarDias(iso, dias) {
	const [a, m, d] = iso.split("-").map(Number);
	return new Date(Date.UTC(a, m - 1, d + dias)).toISOString().slice(0, 10);
}
function diasEntre(inicio, fim) {
	return Math.round((Date.parse(`${fim}T00:00:00Z`) - Date.parse(`${inicio}T00:00:00Z`)) / 864e5);
}
/** Datas da série: começa no início e pula de N em N dias até o fim (inclusive). */
function datasDaSerie(inicio, fim, intervalo) {
	const datas = [];
	if (!inicio || !fim || fim < inicio) return datas;
	for (let d = inicio; d <= fim; d = somarDias(d, intervalo)) datas.push(d);
	return datas;
}
function RecorrenciaDialog({ modalidades, professores, onSubmit }) {
	const hoje = todayISO();
	const inicial = () => ({
		modalidade_id: "",
		intervalo: 1,
		inicio: hoje,
		fim: somarDias(hoje, 29),
		horarios: [""],
		instrutor: "Equipe WBC",
		professor_user_id: "",
		limite_vagas: 10,
		observacoes: ""
	});
	const [open, setOpen] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [maisOpcoes, setMaisOpcoes] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)(inicial);
	const ordem = (nome) => {
		const n = nome.toLowerCase();
		return n === "lpo" ? 0 : n.startsWith("h") && n.includes("brido") ? 1 : 2;
	};
	const tipos = [...modalidades].sort((a, b) => ordem(a.label) - ordem(b.label));
	const horariosValidos = [...new Set(form.horarios.filter(Boolean))].sort();
	const datas = datasDaSerie(form.inicio, form.fim, form.intervalo);
	const total = datas.length * horariosValidos.length;
	const periodoLongo = form.inicio && form.fim && diasEntre(form.inicio, form.fim) > MAX_DIAS_PERIODO;
	function set(k, v) {
		setForm((f) => ({
			...f,
			[k]: v
		}));
	}
	async function handleSubmit(e) {
		e.preventDefault();
		if (!form.modalidade_id) return toast.error("Escolha o tipo da aula.");
		if (horariosValidos.length === 0) return toast.error("Informe ao menos um horário.");
		if (form.fim < form.inicio) return toast.error("A data final é antes da data de início.");
		if (form.inicio < hoje) return toast.error("A série não pode começar no passado.");
		if (periodoLongo) return toast.error(`O período máximo é de ${MAX_DIAS_PERIODO} dias.`);
		setBusy(true);
		try {
			const { data: existentes, error } = await supabase.from("horarios").select("data, horario").gte("data", form.inicio).lte("data", form.fim).eq("cancelada", false);
			if (error) {
				toast.error("Não foi possível conferir as aulas já cadastradas.");
				return;
			}
			const ocupados = new Set((existentes ?? []).map((h) => `${h.data} ${formatHora(h.horario)}`));
			const payload = [];
			let pulados = 0;
			for (const data of datas) for (const horario of horariosValidos) {
				if (ocupados.has(`${data} ${formatHora(horario)}`)) {
					pulados++;
					continue;
				}
				payload.push({
					modalidade_id: form.modalidade_id,
					instrutor: form.instrutor.trim() || "Equipe WBC",
					professor_user_id: form.professor_user_id || null,
					horario,
					limite_vagas: Number(form.limite_vagas) || 1,
					observacoes: form.observacoes.trim() || null,
					data
				});
			}
			if (payload.length === 0) {
				toast.error("Todos esses dias e horários já têm aula cadastrada.");
				return;
			}
			for (let i = 0; i < payload.length; i += 300) await onSubmit(payload.slice(i, i + 300));
			if (pulados > 0) toast.info(`${pulados} ${pulados === 1 ? "horário já tinha" : "horários já tinham"} aula e ${pulados === 1 ? "foi pulado" : "foram pulados"}.`);
			setOpen(false);
		} catch {} finally {
			setBusy(false);
		}
	}
	const chip = (ativo) => `h-10 rounded-md border px-3 text-sm transition-colors ${ativo ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/60"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (o) => {
			setOpen(o);
			if (o) {
				setForm(inicial());
				setMaisOpcoes(false);
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "size-4" }), " Recorrente"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-display text-2xl",
				children: "Aulas recorrentes"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-1.5 text-sm font-medium",
							children: "Tipo da aula"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: tipos.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": form.modalidade_id === m.value,
								className: chip(form.modalidade_id === m.value),
								onClick: () => set("modalidade_id", m.value),
								children: m.label
							}, m.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-1.5 text-sm font-medium",
							children: "Repetição"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2",
							children: REPETICOES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": form.intervalo === r.dias,
								className: chip(form.intervalo === r.dias),
								onClick: () => set("intervalo", r.dias),
								children: r.label
							}, r.dias))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "rc-ini",
								children: "Começa em"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "rc-ini",
								type: "date",
								required: true,
								min: hoje,
								value: form.inicio,
								onChange: (e) => set("inicio", e.target.value)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "rc-fim",
								children: "Até"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "rc-fim",
								type: "date",
								required: true,
								min: form.inicio || hoje,
								value: form.fim,
								onChange: (e) => set("fim", e.target.value)
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Horários das aulas" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: form.horarios.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "time",
										"aria-label": `Horário ${i + 1}`,
										value: h,
										onChange: (e) => set("horarios", form.horarios.map((x, j) => j === i ? e.target.value : x))
									}), form.horarios.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "icon",
										variant: "ghost",
										"aria-label": `Remover horário ${i + 1}`,
										onClick: () => set("horarios", form.horarios.filter((_, j) => j !== i)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
									})]
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								size: "sm",
								variant: "ghost",
								onClick: () => set("horarios", [...form.horarios, ""]),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Adicionar horário"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-xs text-primary underline-offset-2 hover:underline",
						onClick: () => setMaisOpcoes((v) => !v),
						children: maisOpcoes ? "Ocultar opções" : "Professor, vagas e observações"
					}),
					maisOpcoes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "rc-inst",
									children: "Professor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "rc-inst",
									maxLength: 80,
									value: form.instrutor,
									onChange: (e) => set("instrutor", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContaProfessor, {
								id: "rc-conta",
								professores,
								value: form.professor_user_id,
								onChange: (v) => set("professor_user_id", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "rc-vagas",
									children: "Limite de vagas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "rc-vagas",
									type: "number",
									min: 1,
									value: form.limite_vagas,
									onChange: (e) => set("limite_vagas", Number(e.target.value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "rc-obs",
									children: "Observações"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "rc-obs",
									rows: 2,
									value: form.observacoes,
									onChange: (e) => set("observacoes", e.target.value)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-md border border-border px-3 py-2 text-xs text-muted-foreground",
						children: periodoLongo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-destructive",
							children: [
								"Período maior que ",
								MAX_DIAS_PERIODO,
								" dias. Diminua a data final."
							]
						}) : total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-foreground",
								children: [total, " aulas"]
							}),
							" · ",
							datas.length,
							" ",
							datas.length === 1 ? "dia" : "dias",
							" × ",
							horariosValidos.length,
							" ",
							horariosValidos.length === 1 ? "horário" : "horários",
							datas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								" · de ",
								formatDateLong(datas[0]),
								" a ",
								formatDateLong(datas[datas.length - 1])
							] })
						] }) : "Informe o período e ao menos um horário para ver quantas aulas serão criadas."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy || total === 0 || !!periodoLongo,
						className: "w-full",
						children: busy ? "Criando…" : total > 0 ? `Criar ${total} aulas` : "Criar aulas"
					}) })
				]
			})]
		})]
	});
}
/** Liga a aula a uma conta de professor, para ela marcar presença em "Minhas aulas". */
function ContaProfessor({ id, professores, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: "Conta do professor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				id,
				value,
				onChange: (e) => onChange(e.target.value),
				className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "Nenhuma (presença só pela Agenda do admin)"
				}), professores.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: p.value,
					children: p.label
				}, p.value))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-muted-foreground",
				children: "A aula aparece em Minhas aulas dessa conta, que pode marcar presença."
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminHorarios, {}) });
export { SplitComponent as component };
