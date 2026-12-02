import DateField from "./DateField";
import { useRef, useState } from "react";
import { characterTasks } from "../data/characterTasks";
import { useCategoryFilter } from "../useCategoryFilter";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";
import "./CharacterActionTasks.css";
import "./EmotionToolkits.css";

const completedDates: Record<string, string> = {
  honesty: "2026-04-01", "honesty-promise": "2026-04-03", "honesty-facts": "2026-04-04",
  perseverance: "2026-04-07", "perseverance-plan": "2026-04-09", "perseverance-retry": "2026-04-09",
};
const records = characterTasks.filter(task => completedDates[task.id])
  .map(task => ({ ...task, date: completedDates[task.id] })).sort((a, b) => b.date.localeCompare(a.date));
const themes = [...new Set(characterTasks.map(task => task.theme))];

function formatCompletionDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${year}年${month}月${day}日`;
}

export default function TaskHistory() {
  const filter = useCategoryFilter(themes);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selected, select] = useState<(typeof records)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const invalid = Boolean(start && end && start > end);
  const matches = records.filter(task => filter.matches(task.theme) && (!start || task.date >= start) && (!end || task.date <= end));
  return <div className="character-action-tasks" onClick={event => event.stopPropagation()}>
    <div className="toolkit-filters action-task-filters">
      <div role="group" aria-label="品格主題"><span>品格主題：</span>{["全部", ...themes].map(theme =>
        <button type="button" key={theme} aria-pressed={filter.isSelected(theme)} onClick={() => filter.toggle(theme)}>{theme}</button>)}</div>
      <div role="group" aria-label="完成日期區間"><span>完成日期：</span>
        <HistoryDate label="開始日期" max={end || undefined} value={start} onChange={setStart} />
        <span>~</span><HistoryDate label="結束日期" min={start || undefined} value={end} onChange={setEnd} />
        {(start || end) && <button type="button" onClick={() => { setStart(""); setEnd(""); }}>清除日期</button>}
      </div>
    </div>
    {matches.length ? <div className="action-task-grid" id="task-history-list">{(expanded ? matches : matches.slice(0, 4)).map(task =>
      <button type="button" className="action-task-card" key={task.id} aria-haspopup="dialog" onClick={() => { select(task); dialog.current?.showModal(); }}>
        <span><span className="action-task-card-title">{task.title}</span><small className="block text-[#64766f]">完成日期：<time dateTime={task.date}>{formatCompletionDate(task.date)}</time></small></span>
        <span className="action-task-tag">{task.theme}</span>
      </button>)}</div> : <p role="status">{invalid ? "結束日期須等於或晚於開始日期。" : "此範圍沒有符合的任務紀錄。"}</p>}
    {matches.length > 4 && <div className="action-task-footer"><button type="button" style={{gridColumn: 3}} aria-expanded={expanded} aria-controls="task-history-list" onClick={() => setExpanded(!expanded)}>{expanded ? "− 收合" : "＋ 展開"}</button></div>}
    <dialog ref={dialog} className="toolkit-dialog" aria-labelledby="task-history-title" onClick={event => closeDialogOnBackdrop(event, () => dialog.current?.close())}>
      {selected && <><header className="toolkit-dialog-header"><h2 id="task-history-title">{selected.title}</h2><button type="button" aria-label="關閉" onClick={() => dialog.current?.close()}>×</button></header>
        <p className="contract-note">{selected.theme} · 完成日期：<time dateTime={selected.date}>{formatCompletionDate(selected.date)}</time></p><p>{selected.description}</p>
        <ol className="list-decimal pl-5">{selected.steps.map(step => <li key={step}>{step}</li>)}</ol></>}
    </dialog>
  </div>;
}

function HistoryDate({ label, value, min, max, onChange }: {
  label: string; value: string; min?: string; max?: string; onChange: (value: string) => void;
}) {
  return <DateField aria-label={label} value={value} min={min} max={max} onChange={event => onChange(event.target.value)} />;
}
