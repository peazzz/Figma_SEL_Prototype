import { useEffect, useId, useRef, useState } from "react";
import { useCategoryFilter } from "../useCategoryFilter";
import AdminEditButton from "./AdminEditButton";
import { createPortal } from "react-dom";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";
import "./EmotionToolkits.css";
import "./AgeStoryLibrary.css";

const videos = {
  SEL情境短片: [
    ["輸了遊戲，好生氣怎麼辦？", "自我管理", "3:45"],
    ["今天的心情是什麼顏色？", "自我覺察", "2:50"],
    ["他為什麼一個人坐著？", "社會覺察", "3:20"],
    ["我們都想先玩", "人際關係", "4:10"],
    ["轉傳訊息前，停一下", "負責任決策", "3:05"],
    ["快要發脾氣時，先深呼吸", "自我管理", "2:40"],
    ["上臺前，我的身體想告訴我什麼？", "自我覺察", "3:10"],
    ["新同學還沒找到座位", "社會覺察", "3:15"],
    ["意見不同，也能一起完成", "人際關係", "3:50"],
    ["撿到零錢，我有哪些選擇？", "負責任決策", "2:55"],
  ],
  親子討論影片: [
    ["如果朋友總是插隊", "你會怎麼提醒他？", "3:45"],
    ["只有一盒彩色筆", "怎麼分配才公平？", "4:00"],
    ["玩笑還是傷人的話？", "怎麼知道對方的感受？", "3:30"],
    ["如果約定需要改變", "你會怎麼跟家人說？", "3:15"],
  ],
  家長示範影片: [
    ["孩子不想收玩具時", "用兩個選擇開啟合作", "3:45"],
    ["陪孩子說出失望", "先聽感受，再討論方法", "4:15"],
    ["手足爭執怎麼聽", "邀請兩人輪流表達", "3:40"],
    ["大人也能練習道歉", "示範說明與補救", "3:10"],
  ],
} as const;

const abilities = [...new Set(videos.SEL情境短片.map(video => video[1]))];
const rotationStart = Date.parse("2026-11-23T00:00:00+08:00");
const weekMs = 7 * 24 * 60 * 60 * 1000;
function rotationWeek() {
  return Math.floor((Date.now() - rotationStart) / weekMs);
}

function VideoGrid({ items }: { items: readonly (readonly [string, string, string])[] }) {
  return <div className="grid w-full grid-cols-2 gap-3 sm:gap-4">
    {items.map(([title, caption, duration]) => (
      <article key={title} className="min-w-0 rounded-xl border border-[#d6ded3] bg-white p-3 sm:p-4">
        <div className="relative aspect-video rounded-lg bg-[#e6eff3]">
          <span className="absolute right-2 bottom-2 rounded bg-[#526b60] px-2 text-xs leading-5 text-white">{duration}</span>
        </div>
        <h3 className="mt-2 font-medium text-[#253e38]">{title}</h3>
        <p className="mt-1 text-sm text-[#526b60]">{caption}</p>
      </article>
    ))}
  </div>;
}

export default function VideoCategory({ category }: { category: keyof typeof videos }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const items = videos[category];
  const [week, setWeek] = useState(rotationWeek);
  const todayTheme = abilities[((week % abilities.length) + abilities.length) % abilities.length];
  const byAbility = category === "SEL情境短片";
  useEffect(() => {
    if (!byAbility) return;
    const refresh = () => setWeek(rotationWeek());
    const timer = window.setTimeout(refresh, Math.max(0, rotationStart + (week + 1) * weekMs - Date.now()));
    document.addEventListener("visibilitychange", refresh);
    return () => { window.clearTimeout(timer); document.removeEventListener("visibilitychange", refresh); };
  }, [byAbility, week]);
  const filterLabel = byAbility ? "SEL 能力" : "影片長度";
  const options = byAbility ? abilities : ["未滿 4 分鐘", "4 分鐘以上"];
  const filter = useCategoryFilter(options);
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtersId = useId();
  const keyword = query.trim();
  const results = items.filter(([title, caption, duration]) => {
    const length = Number(duration.split(":")[0]) < 4 ? "未滿 4 分鐘" : "4 分鐘以上";
    return filter.matches(byAbility ? caption : length) && (title.includes(keyword) || caption.includes(keyword));
  });
  const previousOverflow = useRef<string | null>(null);
  function unlockScroll() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
  }
  useEffect(() => unlockScroll, []);
  function open() {
    setFiltersOpen(false);
    ref.current?.showModal();
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  return <div className="flex w-full flex-col items-end gap-3">
    {byAbility && <p className="self-start text-[#315e4c]">本週主題：{todayTheme}</p>}
    <VideoGrid items={(byAbility ? items.filter(video => video[1] === todayTheme) : items).slice(0, 2)} />
    <button type="button" className="cursor-pointer rounded-lg border border-[#315e4c] px-4 py-2 text-sm text-[#315e4c]" aria-haspopup="dialog" aria-label={`查看全部${category}`} onClick={open}>查看全部</button>
    {createPortal(<dialog ref={ref} className="toolkit-dialog story-library-dialog" aria-labelledby={titleId} onClose={unlockScroll}
      onClick={event => closeDialogOnBackdrop(event, () => ref.current?.close())}>
      <header className="toolkit-dialog-header story-library-header">
        <h2 id={titleId}>{category}</h2>
        <button type="button" aria-label="關閉影片清單" onClick={() => ref.current?.close()}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </header>
        <div className="story-search-row">
          <input type="search" aria-label={`搜尋${category}`} placeholder={byAbility ? "搜尋片名或 SEL 能力" : "搜尋片名或關鍵字"} className="toolkit-search" value={query} onChange={event => setQuery(event.target.value)} />
          <button type="button" className="story-filter-toggle" aria-label={(filtersOpen ? "收合" : "展開") + filterLabel + "篩選"} aria-expanded={filtersOpen} aria-controls={filtersId} onClick={() => setFiltersOpen(value => !value)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h2m4 0h12M8 3v6m6 0v6M5 15v6" /></svg>
          </button>
          <AdminEditButton />
        </div>
        <div className="story-results-area">
          <div id={filtersId} className="toolkit-filters story-filters" hidden={!filtersOpen}>
            {byAbility && <p className="text-[#315e4c]">本週主題：{todayTheme}</p>}
            <div role="group" aria-label={filterLabel}>
              <span>{filterLabel}：</span>
              {["全部", ...options].map(option => <button type="button" key={option} aria-pressed={filter.isSelected(option)} onClick={() => filter.toggle(option)}>{option}</button>)}
            </div>
          </div>
          <div className="story-library-body">
            {results.length ? <VideoGrid items={results} /> : <p role="status" className="toolkit-empty">沒有符合條件的影片，請更換關鍵字或調整篩選。</p>}
          </div>
        </div>
    </dialog>, document.body)}
  </div>;
}
