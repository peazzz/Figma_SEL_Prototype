import { useContext, useEffect, useId, useRef, useState } from "react";
import { demoAdmin, SessionMemberContext } from "./HeaderAvatar";
import { useCategoryFilter } from "../useCategoryFilter";
import { VideoEditor, VideoTimeline, timeLabel, type Tracks } from "./VideoTimeline";
import AdminEditButton, { AdminDeleteButton } from "./AdminEditButton";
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

const versions = ["導讀版", "共看版", "無聲文字版", "繪圖版"] as const;
const editorVersions = [...versions, "列印版"];
type Video = readonly [string, string, string, (readonly string[])?];
const additions: { category: keyof typeof videos; video: Video; tracks: Tracks }[] = [];
// Demo entries include a full four-version example in each library.
const versionTags = new Map<string, readonly string[]>(Object.values(videos).flatMap(group =>
  group.map(([title], i) => [title, i % 3 === 0 ? versions : versions.slice(i % 3 - 1, i % 3 + 1)] as const)));

function VideoDetail({ video, close }: { video: Video; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const tags = versionTags.get(video[0])!;
  const [version, setVersion] = useState(tags[0]);
  const track = additions.find(item => item.video === video)?.tracks[version];
  useEffect(() => { const dialog = ref.current!; dialog.showModal(); return () => dialog.close(); }, []);
  return createPortal(<dialog ref={ref} className="toolkit-dialog story-library-dialog" aria-label={video[0]} onCancel={close} onClick={e => closeDialogOnBackdrop(e, close)}>
    <header className="toolkit-dialog-header story-library-header"><h2>{video[0]}</h2><button type="button" aria-label="關閉影片" onClick={close}>✕</button></header>
    <div className="video-detail-viewport">
    <div className="story-library-body video-detail-scroll overscroll-contain">
      {track ? <VideoTimeline key={version} track={track} /> : <div className="grid aspect-video place-items-center bg-[#ffe6e6] text-[#315e4c]">{version} · YouTube 影片預覽</div>}
      <div className="toolkit-filters mt-3"><div role="group" aria-label="播放版本">{tags.map(tag => <button type="button" key={tag} aria-pressed={tag === version} onClick={() => setVersion(tag)}>{tag}</button>)}</div></div>
      {!track && <p className="border-t border-[#d6ded3] pt-2">遇到「{video[0]}」這個情境，你會怎麼回應？</p>}
    </div>
    </div>
  </dialog>, document.body);
}

const removedVideos = new Set<Video>();

function VideoGrid({ items, onSelect, selection }: { items: readonly Video[]; onSelect: (video: Video) => void; selection?: Video[] }) {
  return <div className="grid w-full grid-cols-2 gap-3 sm:gap-4">
    {items.map(video => {
      const [title, caption, duration] = video;
      return <button type="button" key={title} aria-pressed={selection?.includes(video)} onClick={() => onSelect(video)} className="video-card relative min-w-0 rounded-xl border border-[#d6ded3] bg-white p-3 text-left sm:p-4">
        <div className="relative aspect-video rounded-lg bg-[#e6eff3]">
          <span className="absolute right-2 bottom-2 rounded bg-[#526b60] px-2 text-xs leading-5 text-white">{duration}</span>
        </div>
        <h3 className="mt-2 font-medium text-[#253e38]">{title}</h3>
        <p className="mt-1 text-sm text-[#526b60]">{caption}</p>
        <span className="story-book-tags">{versionTags.get(title)?.map(tag => <span key={tag}>{tag}</span>)}</span>
      </button>;
    })}
  </div>;
}

export default function VideoCategory({ category }: { category: keyof typeof videos }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const items = [...additions.filter(item => item.category === category).map(item => item.video), ...videos[category]].filter(video => !removedVideos.has(video));
  const [editing, setEditing] = useState(false);
  const isAdmin = useContext(SessionMemberContext).id === demoAdmin.id;
  const [pending, setPending] = useState<Video[] | null>(null);
  const selection = isAdmin ? pending : null;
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
  const versionFilter = useCategoryFilter(editorVersions);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const keyword = query.trim();
  const results = items.filter(([title, caption, duration, tags = [caption]]) => {
    const length = Number(duration.split(":")[0]) < 4 ? "未滿 4 分鐘" : "4 分鐘以上";
    return (byAbility ? filter.isSelected("全部") || tags.some(filter.matches) : filter.matches(length)) && versionTags.get(title)!.some(versionFilter.matches) && (title.includes(keyword) || caption.includes(keyword));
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
    setPending(null);
    setFiltersOpen(false);
    ref.current?.showModal();
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  return <div className="flex w-full flex-col items-end gap-3">
    {byAbility && <p className="self-start text-[#315e4c]">本週主題：{todayTheme}</p>}
    <VideoGrid onSelect={setSelectedVideo} items={(byAbility ? items.filter(video => (video[3] ?? [video[1]]).includes(todayTheme)) : items).slice(0, 2)} />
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
          <AdminEditButton add onClick={() => { setPending(null); setEditing(true); }} />
          <AdminDeleteButton pressed={selection !== null} onClick={() => setPending(selection ? null : [])} />
        </div>
        <div className="story-results-area">
          <div id={filtersId} className="toolkit-filters story-filters" hidden={!filtersOpen}>
            {byAbility && <p className="text-[#315e4c]">本週主題：{todayTheme}</p>}
            <div role="group" aria-label={filterLabel}>
              <span>{filterLabel}：</span>
              {["全部", ...options].map(option => <button type="button" key={option} aria-pressed={filter.isSelected(option)} onClick={() => filter.toggle(option)}>{option}</button>)}
            </div>
            <div role="group" aria-label="影片版本"><span>影片版本：</span>{["全部", ...editorVersions].map(tag => <button type="button" key={tag} aria-pressed={versionFilter.isSelected(tag)} onClick={() => versionFilter.toggle(tag)}>{tag}</button>)}</div>
          </div>
          <div className="story-library-body" style={selection?.length ? { paddingBottom: 80 } : undefined}>
            {results.length ? <VideoGrid selection={selection ?? undefined} onSelect={video => {
              if (selection === null) setSelectedVideo(video);
              else setPending(selection.includes(video) ? selection.filter(item => item !== video) : [...selection, video]);
            }} items={results} /> : <p role="status" className="toolkit-empty">沒有符合條件的影片，請更換關鍵字或調整篩選。</p>}
          </div>
          {!!selection?.length && <div className="story-delete-actions" role="group" aria-label="批次刪除影片">
            <button type="button" onClick={() => { selection.forEach(video => removedVideos.add(video)); setPending(null); }}>刪除（{selection.length}）</button>
            <button type="button" onClick={() => setPending(null)}>取消</button>
          </div>}
        </div>
      {isAdmin && editing && <VideoEditor versions={editorVersions} abilities={byAbility ? abilities : []} close={() => setEditing(false)} save={(title, tracks, tags) => {
        if (versionTags.has(title)) return false;
        const video: Video = [title, tags.join("、") || category, timeLabel(Object.values(tracks)[0].duration), tags];
        additions.unshift({ category, video, tracks });
        versionTags.set(title, Object.keys(tracks));
        setQuery(""); filter.toggle("全部"); versionFilter.toggle("全部"); setFiltersOpen(false); setEditing(false);
        return true;
      }} />}
    </dialog>, document.body)}
    {selectedVideo && <VideoDetail video={selectedVideo} close={() => setSelectedVideo(null)} />}
  </div>;
}
