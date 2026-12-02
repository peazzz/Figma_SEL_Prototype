import { useState, type ReactNode } from "react";

type Schedule = { day: string; start?: string; end?: string; frequency: string };

export default function ScheduleFields({ schedule, save, children }: { schedule: Schedule; save: (change: Partial<Schedule>) => void; children?: ReactNode }) {
  const [draft, setDraft] = useState<Pick<typeof schedule, "start" | "end"> | null>(null);
  const times = draft ?? schedule;
  function changeTime(key: "start" | "end", value: string) {
    const next = { start: times.start, end: times.end, [key]: value };
    if (!next.start || !next.end || next.end <= next.start) { setDraft(next); return; }
    save(next);
    setDraft(null);
  }
  return <>
      <div className="relative flex flex-wrap items-center gap-3">
        <label>日期：<DateField type="date" value={schedule.day} onChange={event => { if (event.target.value) save({ day: event.target.value }); }} /></label>
        {schedule.start !== undefined && schedule.end !== undefined && <>
        <label>開始時間：<input type="time" step={60} value={times.start} onChange={event => changeTime("start", event.target.value)} /></label>
        <label>結束時間：<input type="time" step={60} value={times.end} onChange={event => changeTime("end", event.target.value)} /></label>
        {draft && <p role="status">請填寫完整時段，結束時間須晚於開始時間。</p>}
        </>}
      </div>
      <div className="relative flex w-full items-center justify-between gap-2">
      <div role="group" aria-label="頻率" className="flex flex-wrap items-center gap-2">
        <span>頻率：</span>
        {["每月一次", "每週一次"].map(frequency => <button type="button" key={frequency} aria-pressed={schedule.frequency === frequency}
          className="rounded-lg border border-[#d6ded3] bg-white px-3 py-1 text-sm font-medium aria-pressed:bg-[#315e4c] aria-pressed:text-white"
          onClick={() => save({ frequency })}>{frequency}</button>)}
      </div>
      {children}
      </div>
  </>;
}
import DateField from ".//DateField";
