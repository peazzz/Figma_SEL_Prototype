import { useContext } from "react";
import { demoAdmin, SessionMemberContext } from "./HeaderAvatar";

export default function AdminEditButton({ onClick, add = false }: { onClick?: () => void; add?: boolean }) {
  if (useContext(SessionMemberContext).id !== demoAdmin.id) return null;
  if (add) return <button type="button" className="shrink-0 rounded-lg border px-3 py-2 text-[#315e4c]" onClick={onClick}><span aria-hidden="true">＋ </span>新增</button>;
  return <button type="button" className="story-filter-toggle text-[23px]" aria-label="編輯內容" title="編輯內容" onClick={onClick}>⚙</button>;
}
