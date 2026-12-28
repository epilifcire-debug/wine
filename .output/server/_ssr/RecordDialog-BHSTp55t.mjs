import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-CO4HDJL2.mjs";
import { et as signedAvatar, p as Button } from "./router-BU5Luo4p.mjs";
import { l as maskTelefone, r as erroTelefone } from "./format-iArLZJhg.mjs";
import { n as Label, t as Input } from "./label-CBrCXHTP.mjs";
import { t as Textarea } from "./textarea-C1KlFMfs.mjs";
import { a as DialogFooter, c as DialogTrigger, n as Dialog, o as DialogHeader, r as DialogContent, s as DialogTitle } from "./AppShell-BQAUnoSa.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { V as Camera } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/RecordDialog-BHSTp55t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Mantém só os campos do formulário. A linha usada como `initial` pode trazer
* colunas de join (ex.: "modalidades") ou campos calculados que não existem na
* tabela, e o Supabase recusa o update inteiro quando recebe um deles.
*/
function somenteCampos(values, fields) {
	const out = {};
	for (const f of fields) if (f.name in values) out[f.name] = values[f.name];
	return out;
}
function RecordDialog({ title, fields, initial, trigger, submitLabel = "Salvar", onSubmit }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [values, setValues] = (0, import_react.useState)(initial ?? {});
	const [busy, setBusy] = (0, import_react.useState)(false);
	function set(name, value) {
		setValues((v) => ({
			...v,
			[name]: value
		}));
	}
	async function handleSubmit(e) {
		e.preventDefault();
		const telField = fields.find((f) => f.mask === "telefone");
		if (telField) {
			const erro = erroTelefone(values[telField.name]);
			if (erro) {
				toast.error(erro);
				return;
			}
		}
		setBusy(true);
		try {
			await onSubmit(values);
			setOpen(false);
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (o) => {
			setOpen(o);
			if (o) setValues(initial ?? {});
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: trigger
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-display text-2xl",
				children: title
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-3",
				children: [fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: f.name,
							children: f.label
						}),
						f.type === "textarea" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: f.name,
							value: values[f.name] ?? "",
							onChange: (e) => set(f.name, e.target.value),
							required: f.required,
							maxLength: f.maxLength ?? 4e3,
							placeholder: f.placeholder,
							rows: 3
						}) : f.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: f.name,
							value: values[f.name] ?? "",
							onChange: (e) => set(f.name, e.target.value),
							required: f.required,
							className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Selecione…"
							}), f.options?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: o.value,
								children: o.label
							}, o.value))]
						}) : f.type === "checkboxes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							role: "group",
							"aria-label": f.label,
							children: (f.options ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Nenhuma opção cadastrada."
							}) : f.options?.map((o) => {
								const atual = Array.isArray(values[f.name]) ? values[f.name] : [];
								const marcado = atual.includes(o.value);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: `flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${marcado ? "border-primary text-foreground" : "border-input text-muted-foreground"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "accent-[var(--primary)]",
										checked: marcado,
										onChange: (e) => set(f.name, e.target.checked ? [...atual, o.value] : atual.filter((v) => v !== o.value))
									}), o.label]
								}, o.value);
							})
						}) : f.type === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageField, {
							value: values[f.name],
							onChange: (v) => set(f.name, v)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: f.name,
							type: f.type ?? "text",
							value: values[f.name] ?? "",
							onChange: (e) => set(f.name, f.type === "number" ? Number(e.target.value) : f.mask === "telefone" ? maskTelefone(e.target.value) : e.target.value),
							required: f.required,
							maxLength: f.mask === "telefone" ? 14 : f.maxLength ?? 255,
							inputMode: f.mask === "telefone" ? "numeric" : void 0,
							placeholder: f.mask === "telefone" ? "(99)99999-9999" : f.placeholder,
							"aria-invalid": f.mask === "telefone" && Boolean(erroTelefone(values[f.name]))
						}),
						f.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-snug text-muted-foreground",
							children: f.hint
						}) : null,
						f.mask === "telefone" && erroTelefone(values[f.name]) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-snug text-destructive",
							children: erroTelefone(values[f.name])
						}) : null
					]
				}, f.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy,
					className: "w-full",
					children: submitLabel
				}) })]
			})]
		})]
	});
}
function ImageField({ value, onChange }) {
	const fileRef = (0, import_react.useRef)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let ativo = true;
		signedAvatar(value).then((url) => {
			if (ativo) setPreview(url);
		});
		return () => {
			ativo = false;
		};
	}, [value]);
	async function enviar(file) {
		if (file.size > 5242880) {
			toast.error("A imagem deve ter no máximo 5 MB.");
			return;
		}
		setBusy(true);
		const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
		const path = `alunos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
		const { error } = await supabase.storage.from("avatars").upload(path, file, {
			upsert: true,
			contentType: file.type
		});
		setBusy(false);
		if (error) {
			toast.error("Não foi possível enviar a foto.");
			return;
		}
		onChange(path);
		toast.success("Foto enviada.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary/40 bg-surface-2",
				children: preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: preview,
					alt: "Foto do aluno",
					className: "size-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-5 text-muted-foreground" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: "outline",
					disabled: busy,
					onClick: () => fileRef.current?.click(),
					children: busy ? "Enviando…" : preview ? "Trocar foto" : "Enviar foto"
				}), preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-[11px] text-muted-foreground underline",
					onClick: () => onChange(""),
					children: "Remover"
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: (e) => {
					const f = e.target.files?.[0];
					if (f) enviar(f);
					e.target.value = "";
				}
			})
		]
	});
}
export { somenteCampos as n, RecordDialog as t };
