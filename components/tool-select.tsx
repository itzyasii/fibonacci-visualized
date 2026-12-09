"use client";
type Option = { value: string; label: string };
export function ToolSelect({ label, placeholder, value = "", options, basePath = "" }: { label: string; placeholder?: string; value?: string; options: Option[]; basePath?: string }) {
  return <label className="tool-directory-select">{label}<select value={value} onChange={event => { if (event.target.value) window.location.assign(basePath + event.target.value); }}><option value="" disabled>{placeholder ?? "Choose a tool…"}</option>{options.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}