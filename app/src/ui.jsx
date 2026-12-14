import { useEffect, useState } from "react";

const PATHS = {
  x: "M18 6L6 18 M6 6l12 12",
  search: "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  plus: "M12 5v14 M5 12h14",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
  arrowRight: "M5 12h14 M12 5l7 7-7 7",
  chevronUp: "M18 15l-6-6-6 6",
  chevronDown: "M6 9l6 6 6-6",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
};

export const Icon = ({ n, s = 15, c = "currentColor" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {PATHS[n].split(" M").map((d, i) => <path key={i} d={i === 0 ? d : "M" + d} />)}
  </svg>
);

const TONES = {
  Active: "brown", Complete: "brown", Collected: "brown", Confirmed: "brown",
  Onboarding: "orange", Negotiating: "orange", "In Progress": "orange",
  Monitoring: "gold", Claimed: "gold", "Rider pending": "gold",
};
export const toneFor = (s) => TONES[s] ?? "default";

export const Tag = ({ children, variant = "default" }) => <span className={`tag ${variant}`}>{children}</span>;

export const Btn = ({ children, onClick, variant = "default", small = false, type = "button", form, disabled }) => (
  <button type={type} form={form} disabled={disabled} onClick={onClick} className={`btn ${variant}${small ? " sm" : ""}`}>
    {children}
  </button>
);

export const Head = ({ eyebrow, title, sub, children }) => (
  <header className="pagehead">
    <div>
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="h1">{title}</h1>
      {sub && <p className="sub">{sub}</p>}
    </div>
    {children && <div className="actions">{children}</div>}
  </header>
);

export const Stat = ({ label, value, sub }) => (
  <div className="stat">
    <div className="eyebrow">{label}</div>
    <div className="statv">{value}</div>
    {sub && <div className="muted small">{sub}</div>}
  </div>
);

export function Modal({ title, onClose, children, footer }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="modal-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-h">
          <span className="modal-t">{title}</span>
          <button className="iconbtn" onClick={onClose} aria-label="Close"><Icon n="x" s={16} /></button>
        </div>
        <div className="modal-b">{children}</div>
        {footer && <div className="modal-f">{footer}</div>}
      </div>
    </div>
  );
}

// Formulier in een modal. Wordt alleen gemount als de modal open is, dus de waarden starten leeg.
// onSubmit geeft een foutmelding terug (tekst) of niets bij succes.
export function FormModal({ title, fields, initial = {}, submitLabel = "Save", onSubmit, onClose }) {
  const [v, setV] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.key, initial[f.key] ?? (f.type === "select" ? f.options[0]?.value ?? "" : "")]))
  );
  const [err, setErr] = useState("");
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const r = onSubmit(v);
    if (r) setErr(r);
    else onClose();
  };
  return (
    <Modal
      title={title}
      onClose={onClose}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" type="submit" form="modal-form">{submitLabel}</Btn></>}
    >
      <form id="modal-form" className="form" onSubmit={submit}>
        {fields.map((f) => (
          <label key={f.key} className="field">
            <span className="eyebrow">{f.label}</span>
            {f.type === "select" ? (
              <select value={v[f.key]} onChange={set(f.key)}>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea rows={3} value={v[f.key]} onChange={set(f.key)} placeholder={f.placeholder} />
            ) : f.type === "check" ? (
              <input type="checkbox" checked={!!v[f.key]} onChange={(e) => setV((p) => ({ ...p, [f.key]: e.target.checked }))} />
            ) : (
              <input value={v[f.key]} onChange={set(f.key)} placeholder={f.placeholder} inputMode={f.inputMode} />
            )}
          </label>
        ))}
        {err && <p className="err" role="alert">{err}</p>}
      </form>
    </Modal>
  );
}

export const Toast = ({ msg }) => <div className="toast" role="status">✓ {msg}</div>;

export const opts = (list) => list.map((x) => ({ value: x, label: x }));

export const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export function downloadCSV(filename, rows) {
  const esc = (x) => `"${String(x).replace(/"/g, '""')}"`;
  const blob = new Blob([rows.map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
