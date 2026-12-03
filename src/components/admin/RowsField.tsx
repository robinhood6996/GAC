"use client";

import { useState } from "react";
import { ICON_CHOICES } from "@/lib/types";
import { Icon } from "../Icon";

export type Column = { key: string; label: string; type?: "text" | "textarea" | "icon"; rows?: number };
type Row = Record<string, string>;

/*
 * A repeatable group of fields (FAQs, facts, steps). Rows are kept in state and posted
 * as one JSON value under `name`, so the server reads a single field.
 */
export function RowsField({
  name,
  label,
  columns,
  initial,
  addLabel = "Add row",
  min = 0,
  max = 30,
}: {
  name: string;
  label: string;
  columns: Column[];
  initial: Row[];
  addLabel?: string;
  min?: number;
  max?: number;
}) {
  const [rows, setRows] = useState<Row[]>(initial.length ? initial : []);
  const set = (i: number, k: string, v: string) => setRows((r) => r.map((row, j) => (j === i ? { ...row, [k]: v } : row)));
  const move = (i: number, d: -1 | 1) => setRows((r) => { const n = [...r]; const t = n[i + d]; n[i + d] = n[i]; n[i] = t; return n; });
  const empty = () => Object.fromEntries(columns.map((c) => [c.key, c.type === "icon" ? "check" : ""]));
  const cols = columns.length > 3 ? "2" : columns.length === 3 ? "3" : columns.length === 2 ? "2" : "1";

  return (
    <fieldset className="adm-field adm-span-all" style={{ border: 0, padding: 0, margin: 0 }}>
      <legend style={{ padding: 0, marginBottom: "var(--space-2xs)" }}><span className="adm-field__legend">{label}</span></legend>
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      <div className="adm-rows">
        {rows.map((row, i) => (
          <div className="adm-row" key={i}>
            <div className="adm-row__fields" data-cols={cols}>
              {columns.map((c) => {
                const id = `${name}-${i}-${c.key}`;
                if (c.type === "icon") {
                  return (
                    <label key={c.key} className="adm-field" htmlFor={id}>
                      <small>{c.label}</small>
                      <select id={id} className="adm-select" value={row[c.key] ?? ""} onChange={(e) => set(i, c.key, e.target.value)}>
                        {ICON_CHOICES.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                      </select>
                    </label>
                  );
                }
                return (
                  <label key={c.key} className="adm-field" htmlFor={id}>
                    <small>{c.label}</small>
                    {c.type === "textarea" ? (
                      <textarea id={id} className="adm-textarea" rows={c.rows ?? 3} value={row[c.key] ?? ""} onChange={(e) => set(i, c.key, e.target.value)} />
                    ) : (
                      <input id={id} className="adm-input" value={row[c.key] ?? ""} onChange={(e) => set(i, c.key, e.target.value)} />
                    )}
                  </label>
                );
              })}
            </div>
            <div className="adm-row__tools">
              <button type="button" className="adm-iconbtn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move row ${i + 1} up`}><Icon name="up" size={16} /></button>
              <button type="button" className="adm-iconbtn" onClick={() => move(i, 1)} disabled={i === rows.length - 1} aria-label={`Move row ${i + 1} down`}><Icon name="down" size={16} /></button>
              <button type="button" className="adm-iconbtn adm-iconbtn--danger" onClick={() => setRows((r) => r.filter((_, j) => j !== i))} disabled={rows.length <= min} aria-label={`Remove row ${i + 1}`}><Icon name="trash" size={16} /></button>
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="adm-alert">Nothing here yet.</p>}
      </div>
      <div>
        <button type="button" className="adm-btn adm-btn--sm" onClick={() => setRows((r) => [...r, empty()])} disabled={rows.length >= max}>
          <Icon name="plus" size={14} />{addLabel}
        </button>
      </div>
    </fieldset>
  );
}
