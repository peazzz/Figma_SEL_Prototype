import { useContext } from "react";
import { demoAdmin, SessionMemberContext } from "./HeaderAvatar";

export function AdminDeleteButton({ onClick, pressed }: { onClick?: () => void; pressed?: boolean }) {
  if (useContext(SessionMemberContext).id !== demoAdmin.id) return null;
  return <button type="button" className="story-delete-toggle" aria-pressed={pressed} onClick={onClick}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" /></svg>刪除
  </button>;
}

export default function AdminEditButton({ onClick, add = false }: { onClick?: () => void; add?: boolean }) {
  if (useContext(SessionMemberContext).id !== demoAdmin.id) return null;
  if (add) return <button type="button" className="shrink-0 rounded-lg border px-3 py-2 text-[#315e4c]" onClick={onClick}><span aria-hidden="true">＋ </span>新增</button>;
  return <button type="button" className="story-filter-toggle text-[23px]" aria-label="編輯內容" title="編輯內容" onClick={onClick}>⚙</button>;
}
