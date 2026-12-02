import "./WeeklySel.css";
import { useContext, useEffect, useRef, useState } from "react";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";
import { useFamilyProfile } from "../FamilyProfile";
import { SessionMemberContext } from "./HeaderAvatar";

const axes = ["自我覺察", "自我管理", "社會覺察", "人際關係", "負責任決策"];
const themeAxis: Record<string, string> = {
  "誠實與信任": "負責任決策", "自律與毅力": "自我管理", "關懷與同理": "社會覺察", "勇氣與正義": "負責任決策",
  "尊重與界線": "人際關係", "責任與貢獻": "負責任決策", "公平與合作": "人際關係", "感恩與公民責任": "社會覺察",
};
type Activity = { member: string; family: string; axis: string; title: string; clicks: number; seconds: number };
function weekKey() {
  const date = new Date(Date.now() + 8 * 3600000);
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  return "sel-practice:" + date.toISOString().slice(0, 10);
}
function read(key = weekKey()): Activity[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
function addDays(day: string, days: number) {
  return new Date(Date.parse(day) + days * 86400000).toISOString().slice(0, 10);
}
function period(day: string) {
  return [day, addDays(day, 6)].map(value => value.replace(/-/g, "/")).join(" ~ ");
}
function demoWeeks() {
  const current = weekKey().slice(-10);
  let anchor = current;
  try {
    anchor = localStorage.getItem("sel-demo-first-week") || current;
    localStorage.setItem("sel-demo-first-week", anchor);
  } catch { /* The demonstration also works without storage. */ }
  return Array.from({length: 5}, (_, i) => addDays(anchor, -7 * i));
}
function summarize(rows: Activity[], demoIndex: number, family: boolean) {
  const counts = axes.map((axis, i) => {
    const example = demoIndex < 0 ? 0 : 1 + (i * 3 + demoIndex * 2 + (family ? 4 : 1)) % 9;
    return rows.filter(row => row.axis === axis).reduce((sum, row) => sum + row.clicks, example);
  });
  const seconds = rows.reduce((sum,row) => sum + row.seconds, demoIndex < 0 ? 0 : (family ? 58 : 24) * 60 + demoIndex * 173);
  return { counts, seconds, total: counts.reduce((sum, n) => sum + n, 0) };
}
export function useSelActivity() {
  const member = useContext(SessionMemberContext).id;
  const { selectedFamily: family } = useFamilyProfile();
  return (theme: string, title: string, seconds = 0) => {
    const axis = themeAxis[theme] ?? theme;
    if (!axes.includes(axis)) return;
    const rows = read();
    let row = rows.find(r => r.member === member && r.family === family && r.title === title && r.axis === axis);
    if (!row) { row = { member, family, title, axis, clicks: 0, seconds: 0 }; rows.push(row); }
    if (seconds > 0) row.seconds += seconds;
    else row.clicks++;
    try { localStorage.setItem(weekKey(), JSON.stringify(rows)); } catch { return; }
    window.dispatchEvent(new Event("sel-activity"));
  };
}

export default function WeeklySel({ family = false }: { family?: boolean }) {
  const { selectedFamily } = useFamilyProfile();
  const member = useContext(SessionMemberContext).id;
  const [rows, setRows] = useState(read);
  const [samples] = useState(demoWeeks);
  const currentWeek = weekKey().slice(-10);
  const [history, setHistory] = useState<string[]>([]);
  const [selectedWeek, setSelectedWeek] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const refresh = () => setRows(read());
    const timer = window.setInterval(refresh, 30000);
    window.addEventListener("sel-activity", refresh);
    window.addEventListener("storage", refresh);
    return () => { clearInterval(timer); window.removeEventListener("sel-activity", refresh); window.removeEventListener("storage", refresh); };
  }, []);
  const inScope = (r: Activity) => family ? Boolean(selectedFamily && r.family === selectedFamily) : r.member === member;
  const sampleIndex = (day: string) => family && !selectedFamily ? -1 : samples.indexOf(day);
  const { counts, total, seconds } = summarize(rows.filter(inScope), sampleIndex(currentWeek), family);
  const peak = Math.max(...counts);
  const favorites = axes.filter((_, i) => counts[i] === peak);
  const invitations = [
    "回想一次情緒有變化的時刻。下週試著用一個詞說出當下的感受。",
    "這週哪個時刻最需要耐心？下次遇到時，可以先停一下，慢慢吸一口氣。",
    "這週留意到誰的心情？下週可以找個機會問問對方：「你那時候感覺怎麼樣？」",
    "想想這週哪次對話讓人覺得被理解。下週聊天時，試著先聽完，再說說自己聽到了什麼。",
    "回想這週做過的一個選擇。下次決定前，可以先想想這個選擇會怎麼影響身邊的人。",
  ];
  function openHistory() {
    const weeks = new Set(samples.filter(day => day < currentWeek && sampleIndex(day) >= 0));
    try {
      for (const key of Object.keys(localStorage)) {
        if (/^sel-practice:\d{4}-\d{2}-\d{2}$/.test(key) && key.slice(-10) < currentWeek && read(key).some(inScope)) weeks.add(key.slice(-10));
      }
    } catch { /* Sample weeks remain available. */ }
    const sorted = [...weeks].sort().reverse();
    setHistory(sorted); setSelectedWeek(sorted[0] ?? ""); dialog.current?.showModal();
  }
  const past = selectedWeek && summarize(read("sel-practice:" + selectedWeek).filter(inScope), sampleIndex(selectedWeek), family);
  function point(i: number, radius: number) {
    const angle = [0, 4, 1, 2, 3][i] * Math.PI * 2 / 5 - Math.PI / 2;
    return [150 + Math.cos(angle) * radius, 124 + Math.sin(angle) * radius];
  }
  const clockwise = [0, 2, 3, 4, 1];
  return <section className="weekly-sel">
    <div className="weekly-sel-panel">
      <svg viewBox="0 0 300 240" role="img" aria-label="本週五項 SEL 素材探索分數">
        {[2,4,6,8,10].map(n => <polygon key={n} points={clockwise.map(i=>point(i,n*8).join(",")).join(" ")} fill="none" stroke="#c8d6ce" />)}
        <polygon points={clockwise.map(i=>point(i,Math.min(10,counts[i])*8).join(",")).join(" ")} fill="#548b6e55" stroke="#315e4c" strokeWidth="2" />
        {axes.map((axis,i)=>{const [x,y]=point(i,109);const [cx,cy]=point(i,Math.min(10,counts[i])*8);return <g key={axis}><circle cx={cx} cy={cy} r="3" fill="#315e4c"/><text x={x} y={y} textAnchor="middle" fontSize="13">{axis}</text></g>;})}
      </svg>
      <div className="weekly-sel-scores">{axes.map((axis,i)=><p key={axis}>{axis}　{Math.min(10,counts[i])} / 10 分</p>)}
      </div>
      <div className="weekly-sel-recap">
        <h3>本週探索回顧 <small>{period(currentWeek)}</small></h3>
        <ul className="weekly-sel-highlights">
          <li>本週共點閱素材 {total} 次，探索了 {counts.filter(Boolean).length} 個主題，累計閱讀 {Math.floor(seconds / 60)} 分 {Math.floor(seconds % 60)} 秒。</li>
          {total > 0 ? <>
            <li>{family ? "你們家" : "你"}這週最常探索「{favorites.join("」、「")}」{favorites.length > 1 ? "，各" : "，共"}點閱 {peak} 次。</li>
            <li className="weekly-sel-invitation"><strong>{family ? "全家一起聊聊" : "給自己的小練習"}</strong>{invitations[axes.indexOf(favorites[0])]}</li>
          </> : <li>{family ? "這週可以一起挑一則喜歡的故事，聊聊哪個情節最有共鳴。" : "這週可以從一個好奇的主題開始，看看哪個故事讓你想起自己的經驗。"}</li>}
        </ul>
        <button className="weekly-history-trigger" type="button" aria-haspopup="dialog" onClick={openHistory}>過往探索回顧</button>
      </div>
    </div>
    <dialog className="weekly-history-dialog" ref={dialog} aria-label="過往探索回顧" onClick={event => closeDialogOnBackdrop(event, () => dialog.current?.close())}>
      <header><h3>{family ? "家庭" : "個人"}過往探索回顧</h3><button type="button" aria-label="關閉" onClick={() => dialog.current?.close()}>×</button></header>
      {past ? <>
        <label>回顧週次 <select value={selectedWeek} onChange={event => setSelectedWeek(event.target.value)}>{history.map(day => <option key={day} value={day}>{period(day)}</option>)}</select></label>
        <p>點閱素材 {past.total} 次，探索 {past.counts.filter(Boolean).length} 個主題，閱讀 {Math.floor(past.seconds / 60)} 分 {Math.floor(past.seconds % 60)} 秒。</p>
        <ul>{axes.map((axis,i) => <li key={axis}>{axis}：點閱 {past.counts[i]} 次（{Math.min(10,past.counts[i])} / 10 分）。</li>)}</ul>
      </> : <p>目前沒有過往週次的紀錄。</p>}
    </dialog>
  </section>;
}
