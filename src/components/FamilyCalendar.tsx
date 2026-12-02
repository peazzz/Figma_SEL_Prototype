import "./FamilyCalendar.css";
import { useState } from "react";
import { useFamilyProfile } from "../FamilyProfile";
import { useMeetingSchedule } from "./FamilyMeeting";

type Entry = { name: string; start: string; end: string };

function displayTime({ start, end }: Entry) {
  if (start && end) return `${start}–${end}`;
  if (start) return `${start} 開始`;
  if (end) return `${end} 結束`;
  return "";
}
// Demo entries last for this page load, including navigation between sections.
const entriesByFamily = new Map<string, Record<string, Entry[]>>();

function dateKey(date: Date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function occurs(day: string, first: string, frequency: string) {
  if (!first || day < first) return false;
  if (frequency === "每週一次") return (Date.parse(day) - Date.parse(first)) % (7 * 86400000) === 0;
  return day.slice(-2) === first.slice(-2);
}

export default function FamilyCalendar() {
  const { plan, selectedFamily } = useFamilyProfile();
  const schedule = plan.schedules[plan.mode];
  const meeting = useMeetingSchedule();
  const [day, select] = useState(() => dateKey(new Date()));
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");
  const entries = entriesByFamily.get(selectedFamily) ?? {};
  const date = new Date(day + "T12:00:00");
  const year = date.getFullYear(), month = date.getMonth();
  const offset = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  function pick(value: string) { select(value); setAdding(false); setError(""); }
  function agenda(value: string) {
    const items = [...(entries[value] ?? [])];
    if (occurs(value, schedule.day, schedule.frequency)) items.push({ name: "無3C家庭日（" + plan.mode + "）", start: schedule.start, end: schedule.end });
    if (occurs(value, meeting.date, meeting.frequency)) items.push({ name: "家庭會議", start: "", end: "" });
    return items.sort((a, b) => a.start.localeCompare(b.start));
  }
  const items = agenda(day);
  return <div className="family-calendar">
    <div>
      <div className="family-calendar-month">
        <button type="button" aria-label="上個月" className="size-8 rounded-lg hover:bg-[#edf3ee]" onClick={() => pick(dateKey(new Date(year, month - 1, 1)))}>‹</button>
        <strong aria-live="polite">{year} 年 {month + 1} 月</strong>
        <button type="button" aria-label="下個月" className="size-8 rounded-lg hover:bg-[#edf3ee]" onClick={() => pick(dateKey(new Date(year, month + 1, 1)))}>›</button>
      </div>
      <div className="family-calendar-days">
        {Array.from("日一二三四五六", w => <span key={w} className="text-[#64766f]">{w}</span>)}
        {Array.from({length: count}, (_, i) => {
          const key = dateKey(new Date(year, month, i + 1));
          const hasItems = agenda(key).length > 0;
          return <button type="button" key={key} aria-label={key + (hasItems ? " 有行程" : "")} aria-pressed={key === day}
            style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
            className="relative h-8 rounded-md hover:bg-[#edf3ee] aria-pressed:bg-[#315e4c] aria-pressed:text-white" onClick={() => pick(key)}>
            {i + 1}{hasItems && <span aria-hidden="true" className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current" />}
          </button>;
        })}
      </div>
      <p className="family-calendar-key">● 有行程</p>
    </div>
    <div className="family-calendar-agenda">
      <h3>{month + 1} 月 {date.getDate()} 日（{"日一二三四五六"[date.getDay()]}）當日行程</h3>
      {items.length ? <ul className="space-y-2 text-sm">{items.map((item, i) => <li key={i} className="flex flex-wrap justify-between gap-x-2 border-b border-[#e3e9e4] pb-1"><span>{item.name}</span><span>{displayTime(item)}</span></li>)}</ul> : <p className="text-sm text-[#64766f]">當日尚無行程</p>}
      {adding ? <form className="grid gap-2 text-sm" onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name")).trim(), start = String(data.get("start")), end = String(data.get("end"));
        if (!name) { setError("請填寫行程名稱。"); return; }
        if (start && end && end <= start) { setError("結束時間須晚於開始時間。"); return; }
        entriesByFamily.set(selectedFamily, { ...entries, [day]: [...(entries[day] ?? []), { name, start, end }] });
        setAdding(false); setError("");
      }}>
        <label>名稱 <input autoFocus name="name" required maxLength={80} className="rounded border px-2 py-1" /></label>
        <div className="flex flex-wrap gap-2"><label>開始（選填） <input type="time" name="start" /></label><label>結束（選填） <input type="time" name="end" /></label></div>
        {error && <p role="alert">{error}</p>}
        <div className="flex gap-3"><button className="rounded-lg bg-[#315e4c] px-3 py-1 text-white">新增</button><button type="button" onClick={() => { setAdding(false); setError(""); }}>取消</button></div>
      </form> : <button type="button" className="rounded-lg border border-[#d6ded3] px-3 py-1 text-sm" onClick={() => setAdding(true)}>＋自訂行程</button>}
    </div>
  </div>;
}
