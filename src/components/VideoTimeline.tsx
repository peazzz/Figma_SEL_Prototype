import { useEffect, useRef, useState, type ReactNode } from "react";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";
import { loadYouTube, youtubeId, type YouTubePlayer } from "./youtubePlayer";

type Stop = { at: number; questions: string[] };
export type Track = { duration: number; stops: Stop[]; src?: string; youtube?: string };
export type Tracks = Record<string, Track>;
const blank = (): Track => ({ duration: 180, stops: [] });
export const timeLabel = (s: number) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

export function VideoTimeline({ track, update, children }: { track: Track; update?: (track: Track) => void; children?: ReactNode }) {
  const media = useRef<HTMLVideoElement>(null);
  const embed = useRef<HTMLDivElement>(null);
  const youtube = useRef<YouTubePlayer | null>(null);
  const [embedError, setEmbedError] = useState(false);
  const [invalidLink, setInvalidLink] = useState(false);
  const [ready, setReady] = useState(false);
  const [embedDuration, setEmbedDuration] = useState(0);
  const duration = embedDuration || track.duration;
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const position = useRef(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stop = track.stops.find(item => item.at === (track.youtube ? selectedTime : time));
  useEffect(() => {
    const container = embed.current;
    const id = track.youtube;
    if (!container || !id) return;
    let disposed = false;
    let player: YouTubePlayer | undefined;
    loadYouTube().then(api => {
      if (disposed) return;
      const node = document.createElement("div");
      container.append(node);
      player = new api.Player(node, { videoId: id, width: "100%", height: "100%",
        playerVars: { origin: location.origin, playsinline: 1 },
        events: {
          onReady() { if (!disposed && player) { youtube.current = player; setReady(true); } },
          onError() { if (!disposed) { setEmbedError(true); setReady(false); } },
        },
      });
    }).catch(() => { if (!disposed) setEmbedError(true); });
    return () => { disposed = true; youtube.current = null; player?.destroy(); container.replaceChildren(); };
  }, [track.youtube]);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => {
      const player = youtube.current;
      if (!player) return;
      const now = player.getCurrentTime();
      const duration = player.getDuration();
      if (duration > 0) setEmbedDuration(duration);
      if (duration > 0 && duration !== track.duration) update?.({ ...track, duration });
      const previous = position.current;
      position.current = now;
      setTime(now);
      if (player.getPlayerState() === 1 && now > previous) {
        const hit = now - previous < 1 && track.stops.find(item => item.at > previous && item.at <= now && item.at !== selectedTime);
        if (hit) {
          player.pauseVideo();
          setSelectedTime(hit.at);
        } else if (selectedTime !== null && Math.abs(now - selectedTime) > 0.5) setSelectedTime(null);
      } else if (Math.abs(now - previous) > 1) {
        setSelectedTime(track.stops.find(item => Math.floor(now) === Math.floor(item.at))?.at ?? null);
      }
    }, 150);
    return () => clearInterval(timer);
  }, [ready, track, update, selectedTime]);
  function seek(at: number) {
    if (youtube.current) {
      youtube.current.seekTo(at, true);
      youtube.current.pauseVideo();
      setSelectedTime(at);
    }
    media.current?.pause();
    setPlaying(false);
    position.current = at;
    setTime(at);
    if (media.current) media.current.currentTime = at;
  }
  function advance(next: number) {
    const hit = track.stops.find(item => item.at > position.current && item.at <= next);
    if (hit || next >= track.duration) seek(hit?.at ?? track.duration);
    else { position.current = next; setTime(next); }
  }
  useEffect(() => {
    if (!playing || track.src || track.youtube) return;
    const timer = window.setInterval(() => advance(position.current + 1), 1000);
    return () => clearInterval(timer);
  }, [playing, track]);
  function questions(values: string[]) {
    update?.({ ...track, stops: track.stops.map(item => item === stop ? { ...item, questions: values } : item) });
  }
  return <>
    {track.youtube ? <div ref={embed} className="aspect-video min-h-[200px] w-full bg-black" /> : track.src ? <video ref={media} src={track.src} className="aspect-video w-full bg-black object-contain" playsInline
      onLoadedMetadata={e => { const duration = Math.floor(e.currentTarget.duration); if (Number.isFinite(duration) && duration > 0 && duration !== track.duration) update?.({ ...track, duration }); }}
      onTimeUpdate={e => { if (!e.currentTarget.paused) advance(e.currentTarget.currentTime); }}
      onEnded={() => seek(track.duration)} /> :
      <div className="grid aspect-video place-items-center bg-[#ffe6e6] px-4 text-[#315e4c]">
        {update ? <div className="w-full max-w-md text-center">
          <input type="url" aria-label="YouTube 影片連結" aria-invalid={invalidLink} placeholder="貼上 YouTube 影片連結"
            className="w-full rounded-lg border border-[#c3cec7] bg-white px-3 py-2" onChange={event => {
              const id = youtubeId(event.currentTarget.value);
              setInvalidLink(false);
              if (id) update({ duration: 0, stops: [], youtube: id });
            }} onBlur={event => setInvalidLink(!!event.currentTarget.value.trim() && !youtubeId(event.currentTarget.value))} />
          {invalidLink && <p role="alert" className="mt-1 text-sm text-red-700">請貼上有效的 YouTube 影片連結。</p>}
        </div> : "影片展示預覽"}
      </div>}
    {embedError && <p role="alert">無法載入 YouTube 播放器，請確認網路連線及影片是否允許嵌入。</p>}
    {update && (track.youtube || track.src) && <div className="mt-2 flex justify-end">
      <button type="button" className="rounded-lg border border-[#f1c5c2] bg-[#fbeeed] px-2.5 py-1 text-xs font-medium text-[#bf4037]" onClick={() => update(blank())}>移除影片</button>
    </div>}
    {(update || track.youtube || track.src) && <div className="my-2 rounded-lg bg-[#efefef] px-[3.5%] py-2.5">
      <div className="relative mb-2 flex h-4 items-center border-x border-[#595959]">
        {track.src ? <input className="block w-full accent-[#315e4c]" type="range" aria-label="影片進度" min={0} max={track.duration} value={time} onChange={e => seek(Number(e.target.value))} /> : <div aria-hidden="true" className="h-px w-full bg-[#595959]" />}
        {(track.src || track.youtube) && duration > 0 && <span aria-hidden="true" className="pointer-events-none absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-[#315e4c]" style={{ left: Math.min(100, Math.max(0, time / duration * 100)) + "%" }} />}
        {track.stops.map(item => <button type="button" key={item.at} title={timeLabel(item.at)} aria-label={`停格點 ${timeLabel(item.at)}`} aria-pressed={item === stop}
          className="absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: (item.at / (duration || 1) * 100) + "%" }} onClick={() => seek(item.at)}>
          <svg aria-hidden="true" width="8" height="12" viewBox="0 0 8 12"><path d="M4 1 7 6 4 11 1 6Z" stroke="#414141" fill={item === stop ? "#315e4c" : "white"} /></svg>
        </button>)}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
        {track.src && <button type="button" onClick={async () => {
          if (playing) { media.current?.pause(); setPlaying(false); return; }
          if (time >= track.duration) seek(0);
          if (media.current) { try { await media.current.play(); } catch { return; } }
          setPlaying(true);
        }}>{playing ? "暫停" : "播放"}</button>}
        {update && <><button type="button" disabled={track.youtube ? !ready : !track.src || !!stop} className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6ded3] bg-white px-2.5 py-2 text-xs font-medium text-[#315e4c] disabled:cursor-default" onClick={() => {
          const player = youtube.current;
          const at = player ? Math.round(player.getCurrentTime() * 1000) / 1000 : Math.floor(time);
          if (player) { player.pauseVideo(); setSelectedTime(at); }
          else seek(at);
          if (!track.stops.some(item => item.at === at)) update({ ...track, stops: [...track.stops, { at, questions: [""] }].sort((a,b) => a.at-b.at) });
        }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinejoin="round" d="M9 4 16 13 9 22 2 13Z M15 4h8m-4-4v8"/></svg>新增停格點</button>
        <button type="button" disabled={!stop} className="inline-flex items-center gap-1.5 rounded-lg border border-[#f1c5c2] bg-[#fbeeed] px-2.5 py-2 text-xs font-medium text-[#bf4037] disabled:cursor-default" onClick={() => update({ ...track, stops: track.stops.filter(item => item !== stop) })}>
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path strokeLinejoin="round" d="M9 4 16 13 9 22 2 13Z M15 4h8"/></svg>刪除</button></>}
      </div>
    </div>}
    {children}
    {stop && <div className="space-y-2 border-t border-[#d6ded3] py-2">{stop.questions.map((q,i) => update ? <div key={i} className="flex gap-2">
      <input className="min-w-0 flex-1 rounded border px-2" aria-label={`停格討論問題 ${i+1}`} placeholder="停格討論問題" value={q} onChange={e => questions(stop.questions.map((v,j) => i === j ? e.target.value : v))} />
      <button type="button" onClick={() => questions(stop.questions.filter((_,j) => i !== j))}>移除</button>
    </div> : q.trim() && <p key={i}>{q}</p>)}
    {update && <button type="button" onClick={() => questions([...stop.questions,""])}>＋ 新增問題</button>}</div>}
  </>;
}

export function VideoEditor({ versions, close, save }: { versions: readonly string[]; close: () => void; save: (title: string, tracks: Tracks) => boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const urls = useRef(new Set<string>());
  const [title,setTitle] = useState("");
  const [tracks,setTracks] = useState<Tracks>(() => ({ [versions[0]]: blank(), [versions[1]]: blank() }));
  const [active,setActive] = useState(versions[0]);
  const [error,setError] = useState("");
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => { dialog.close(); urls.current.forEach(url => URL.revokeObjectURL(url)); };
  }, []);
  function update(track: Track) { setTracks(current => ({ ...current, [active]: track })); }
  return <dialog ref={ref} className="toolkit-dialog" aria-label="新增影片" onCancel={e => { e.stopPropagation(); if (e.target === e.currentTarget) close(); }} onClick={e => closeDialogOnBackdrop(e, close)}>
    <header className="toolkit-dialog-header story-library-header"><input aria-label="影片標題" placeholder="影片標題" className="min-w-0 flex-1 rounded border px-2 text-xl font-bold text-[#315e4c]" value={title} onChange={e => setTitle(e.target.value)} /><button type="button" onClick={close} aria-label="關閉新增影片">✕</button></header>
    <VideoTimeline key={active + (tracks[active].youtube ?? tracks[active].src ?? "")} track={tracks[active]} update={update}>
    <div className="toolkit-filters mt-3"><div role="group" aria-label="影片版本">{versions.map(v => <button type="button" key={v} aria-pressed={active === v} onClick={() => {
      if (!tracks[v]) setTracks(current => ({ ...current, [v]: blank() }));
      setActive(v);
    }}>{v}{tracks[v] ? "" : " ＋"}</button>)}</div></div>
    </VideoTimeline>
    {error && <p role="alert">{error}</p>}
    <div className="flex items-center justify-between"><label className="cursor-pointer rounded border px-3 py-2">匯入影片<input className="sr-only" type="file" accept="video/*" onChange={e => {
      const file = e.target.files?.[0]; if (!file) return;
      const url = URL.createObjectURL(file); urls.current.add(url);
      update({ ...blank(), src: url }); e.target.value = "";
    }} /></label><button type="button" className="rounded bg-[#315e4c] px-4 py-2 text-white" onClick={() => {
      if (!title.trim()) { setError("請輸入影片標題。"); return; }
      if (!save(title.trim(), tracks)) { setError("已有相同片名，請更換標題。"); return; }
      Object.values(tracks).forEach(track => { if (track.src) urls.current.delete(track.src); });
    }}>儲存</button></div>
  </dialog>;
}
