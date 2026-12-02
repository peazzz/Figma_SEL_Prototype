import type { ComponentProps } from "react";
import "./DateField.css";

export default function DateField({ type = "date", ...props }: ComponentProps<"input">) {
  if (type !== "date" && type !== "month") return <input type={type} {...props} />;
  const value = String(props.value ?? "");
  const displayValue = type === "month"
    ? value.replace("-", "/") || "-/-"
    : value ? value.split("-").map(Number).join("/") : "-/-/-";
  return <span className="date-field-display">
    <span aria-hidden="true">{displayValue}</span>
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18" /></svg>
    <input {...props} type={type} onClick={event => {
      if (!event.currentTarget.readOnly) {
        try { event.currentTarget.showPicker?.(); } catch { /* The native control also supports keyboard entry. */ }
      }
    }} />
  </span>;
}
