import { useEffect, useRef, useState } from "react";
import { modes, useFamilyProfile } from "../FamilyProfile";
import "./FamilyReflection.css";

type Mode = typeof modes[number];
type Answers = { activities: string[]; progress: string; feelings: string[]; obstacles: string[]; next: string[]; memory: string };
type RecordItem = { day: string; mode: Mode; answers?: Answers };
const empty: Answers = { activities: [], progress: "", feelings: [], obstacles: [], next: [], memory: "" };
const missed = "這次沒有進行";
const recordKey = (item: RecordItem) => item.day + item.mode;
function todayKey() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}

function eligible(first: string, frequency: string, mode: Mode, today: string) {
  const items: RecordItem[] = [];
  const cursor = new Date(first + "T00:00:00Z");
  const anchor = cursor.getUTCDate();
  while (Number.isFinite(cursor.getTime()) && cursor < new Date(today + "T00:00:00Z")) {
    if (cursor.getUTCDate() === anchor || frequency === "每週一次") items.push({ day: cursor.toISOString().slice(0, 10), mode });
    if (frequency === "每週一次") cursor.setUTCDate(cursor.getUTCDate() + 7);
    else {
      cursor.setUTCDate(1);
      cursor.setUTCMonth(cursor.getUTCMonth() + 1);
      const last = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 0)).getUTCDate();
      cursor.setUTCDate(Math.min(anchor, last));
    }
  }
  return items;
}

function ReflectionForm({ item, onSave }: { item: RecordItem; onSave: (answers: Answers) => void }) {
  const [answers, setAnswers] = useState(item.answers ?? empty);
  const [message, setMessage] = useState("");
  const activityMode = item.mode === "活動版";
  const skipped = answers.progress === missed;
  function update<K extends keyof Answers>(key: K, value: Answers[K]) {
    setAnswers(current => ({ ...current, [key]: value }));
    setMessage("");
  }
  function choices(title: string, key: "activities" | "feelings" | "obstacles" | "next", options: string[]) {
    return <fieldset><legend>{title}</legend><div className="reflection-options">{options.map(option =>
      <label key={option}><input type="checkbox" checked={answers[key].includes(option)} onChange={event =>
        update(key, event.target.checked ? [...answers[key], option] : answers[key].filter(value => value !== option))} />{option}</label>
    )}</div></fieldset>;
  }
  return <form onSubmit={event => {
    event.preventDefault();
    if ((activityMode && !skipped && !answers.activities.length) || !(skipped ? answers.obstacles : answers.feelings).length || !answers.next.length) {
      setMessage("請在每個選擇題至少選一項。"); return;
    }
    onSave({ ...answers, activities: skipped ? [] : answers.activities, feelings: skipped ? [] : answers.feelings, obstacles: skipped ? answers.obstacles : [] });
    setMessage("已儲存這次家庭日的反思。");
  }}>
    {activityMode && !skipped && choices("當天的無3C家庭日，我們做了什麼？", "activities", ["親子共讀", "桌遊", "烹飪", "散步", "家事合作", "社區服務", "戶外活動", "其他活動"])}
    <fieldset><legend>當天的無3C家庭日，我們做到了多少？</legend><div className="reflection-options">{["照約定完成了", "完成了一部分", missed].map(option =>
      <label key={option}><input type="radio" name="reflection-progress" required checked={answers.progress === option} onChange={() => update("progress", option)} />{option}</label>
    )}</div></fieldset>
    {skipped ? choices("這次遇到了什麼狀況？", "obstacles", ["時間沒湊上", "忘記了", "臨時有事", "當天想休息", "其他"])
      : choices("過程中，家人有哪些感受？", "feelings", ["放鬆", "開心", "更親近", "無聊", "有點煩躁", "想拿起手機", "不知道怎麼形容"])}
    {choices("下次再試一次，我們想怎麼安排？", "next", activityMode ? ["再玩一次", "換個活動", "下次讓孩子選", "調整活動時間"] : ["維持這次的約定", "先試短一點", "換個時段", "一起決定手機放哪裡"])}
    <label>有沒有一個想記住的片刻？（選填）<textarea rows={2} value={answers.memory} placeholder="當天放下手機後，我們……" onChange={event => update("memory", event.target.value)} /></label>
    <div><button type="submit">儲存反思</button> <span role="status">{message}</span></div>
  </form>;
}

function FamilyRecords({ family }: { family: string }) {
  const { plan } = useFamilyProfile();
  const storageKey = "sel-family-reflections-v1:" + family;
  const [records, setRecords] = useState<Record<string, RecordItem>>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || "{}") ?? {}; } catch { return {}; }
  });
  const [today, setToday] = useState(todayKey);
  useEffect(() => {
    const id = window.setInterval(() => setToday(todayKey()), 30000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    setRecords(current => {
      const next = { ...current };
      let changed = false;
      for (const mode of modes) {
        const schedule = plan.schedules[mode];
        for (const item of eligible(schedule.day, schedule.frequency, mode, today)) {
          const key = recordKey(item);
          if (!next[key]) { next[key] = item; changed = true; }
        }
      }
      return changed ? next : current;
    });
  }, [plan.schedules, today]);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(records)); } catch { /* Keep this session usable when storage is unavailable. */ } }, [records, storageKey]);
  const entries = Object.values(records).filter(item => item.day < today).sort((a, b) => b.day.localeCompare(a.day));
  const [selection, select] = useState("");
  const [view, setView] = useState<"write" | "history">("write");
  const [editing, setEditing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = entries.filter(entry => !entry.answers);
  const saved = entries.filter(entry => entry.answers);
  const list = view === "write" ? pending : saved;
  const item = list.find(entry => recordKey(entry) === selection) ?? list.find(entry => entry.mode === plan.mode) ?? list[0];
  const answers = item?.answers;
  function open(target: typeof view) {
    setView(target); select(""); setEditing(false);
    dialog.current?.showModal();
  }
  return <div className="reflection-entries">
    <button type="button" disabled={!pending.length} aria-haspopup="dialog" onClick={() => open("write")}>
      <strong>填寫反思</strong><span>{pending.length ? `有 ${pending.length} 次家庭日待填寫 →` : "目前沒有待填反思，家庭日隔天開放"}</span>
    </button>
    <button type="button" aria-haspopup="dialog" onClick={() => open("history")}>
      <strong>回顧紀錄</strong><span>{saved.length ? `查看 ${saved.length} 筆已填紀錄 →` : "尚無已填紀錄"}</span>
    </button>
    <dialog className="family-reflection reflection-dialog" ref={dialog} aria-label={view === "write" ? "填寫反思" : "回顧紀錄"} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const r = event.currentTarget.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.current?.close();
    }}>
    <header><h3>{view === "write" ? "填寫反思" : "回顧紀錄"}</h3><button type="button" aria-label="關閉" onClick={() => dialog.current?.close()}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
    </button></header>
    {item ? <>
      <label>{view === "write" || editing ? "無3C家庭日" : "家庭日"} <select value={recordKey(item)} onChange={event => { select(event.target.value); setEditing(false); }}>
        {list.map(entry => <option key={recordKey(entry)} value={recordKey(entry)}>{entry.day} · {entry.mode}</option>)}
      </select></label>
      {answers && !editing ? <div className="reflection-summary">
        <dl>{[
          ["這次的活動", answers.activities.join("、")], ["約定完成情況", answers.progress],
          ["家人的感受", answers.feelings.join("、")], ["遇到的狀況", answers.obstacles.join("、")],
          ["下次的安排", answers.next.join("、")], ["想記住的片刻", answers.memory],
        ].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <button type="button" onClick={() => setEditing(true)}>編輯反思</button>
      </div> : <ReflectionForm key={recordKey(item)} item={item} onSave={result => {
        setRecords(previous => ({ ...previous, [recordKey(item)]: { ...item, answers: result } }));
        select(recordKey(item)); setEditing(false); setView("history");
      }} />}
    </> : <p>完成並儲存家庭日反思後，就能在這裡回顧。</p>}
    </dialog>
  </div>;
}

export default function FamilyReflection() {
  const { selectedFamily } = useFamilyProfile();
  return selectedFamily ? <FamilyRecords key={selectedFamily} family={selectedFamily} /> : <p>請先選擇家庭。</p>;
}
