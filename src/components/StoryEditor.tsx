import { useEffect, useId, useRef, useState } from "react";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";
import type { StoryQuestion } from "./StoryQuestionList";
import PortraitDialog, { type Portrait } from "./PortraitDialog";

type Source = { id: string; title: string; paragraphs: readonly string[]; prompts: readonly string[] };
type Page = { text: string } | { image: string; name: string; aspectRatio: number };
type Edition = { title: string; pages: Page[]; spreadPrompts: StoryQuestion[][] };
const editions = new Map<string, Edition>();
const titleFieldClass = "h-10 min-w-0 flex-1 rounded border px-2 text-xl font-bold text-[#315e4c]";

export function storyEdition(story: Source): Edition {
  return editions.get(story.id) ?? { title: story.title, pages: story.paragraphs.map(text => ({ text })), spreadPrompts: [story.prompts.map(text => ({ text, format: "bullets" }))] };
}

async function readImage(file: File) {
  if (!["image/jpeg", "image/png"].includes(file.type)) throw new Error("format");
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const preview = new Image();
  preview.src = url;
  await preview.decode();
  const aspectRatio = Math.max(4 / 5, Math.min(5 / 4, preview.naturalWidth / preview.naturalHeight));
  return { image: url, name: file.name, aspectRatio };
}

type CreateProps = { fields: Record<string, readonly string[]>; person?: boolean; onCreate: (story: { id: string; title: string; paragraphs: string[]; prompts: string[] }, data: FormData) => void };
function EditorForm({ fields, person, onCreate }: CreateProps) {
  const [draft, setDraft] = useState<Edition>({ title: "", pages: [], spreadPrompts: [] });
  const [spread, setSpread] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const [portrait, setPortrait] = useState<Portrait | null>(null);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const [tagsOpen, setTagsOpen] = useState(false);
  const tagsId = useId();
  const [tags, setTags] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(Object.keys(fields).map(label => [label, []]))
  );
  const count = Math.max(Math.ceil((draft.pages.length + 1) / 2), draft.spreadPrompts.length);
  const questions = draft.spreadPrompts[spread] ?? [];
  function updateQuestions(values: StoryQuestion[]) {
    const spreadPrompts = Array.from({ length: Math.max(spread + 1, draft.spreadPrompts.length) },
      (_, index) => index === spread ? values : draft.spreadPrompts[index] ?? []);
    setDraft({ ...draft, spreadPrompts });
  }
  function editQuestion(index: number, changes: Partial<StoryQuestion>) {
    updateQuestions(questions.map((q, i) => i === index ? { ...q, ...changes } : q));
  }
  async function append(files: File[]) {
    if (!files.length || busy) return;
    setBusy(true);
    setError("");
    try {
      const pages = await Promise.all(files.map(readImage));
      setSpread(Math.floor(draft.pages.length / 2));
      setDraft(value => ({ ...value, pages: [...value.pages, ...pages] }));
    } catch { setError("無法讀取圖片，請選擇有效的 JPG、JPEG 或 PNG 檔案。"); }
    finally { setBusy(false); }
  }
  function changePage(index: number, offset: -1 | 0 | 1) {
    const pages = [...draft.pages];
    if (offset) [pages[index], pages[index + offset]] = [pages[index + offset], pages[index]];
    else pages.splice(index, 1);
    setDraft({ ...draft, pages });
    setSpread(Math.floor(Math.min(index + offset, pages.length) / 2));
  }
  return <form className="space-y-3" onSubmit={event => {
    event.preventDefault();
    if (busy) return;
    const title = draft.title.trim();
    if (!title || !draft.pages.length) {
      setError(!title ? "請輸入故事標題。" : "請至少上傳一張故事圖片，再按儲存。");
      return;
    }
    const id = `uploaded-story-${editions.size + 1}`;
    const spreadPrompts = draft.spreadPrompts.map(group => group.map(q => ({ ...q, text: q.text.trim() })).filter(q => q.text));
    while (spreadPrompts.length && !spreadPrompts[spreadPrompts.length - 1].length) spreadPrompts.pop();
    editions.set(id, { ...draft, title, spreadPrompts });
    onCreate({ id, title, paragraphs: [], prompts: spreadPrompts.flat().map(q => q.text) }, new FormData(event.currentTarget));
  }}>
    {person && <div className="flex items-center gap-2">
      <input name="person" aria-label="人物姓名" placeholder="人物姓名" required pattern=".*\S.*" className={titleFieldClass} />
      <input type="hidden" name="portrait" value={portrait?.preview ?? ""} />
      <button type="button" aria-haspopup="dialog" onClick={() => setPortraitOpen(true)} className="story-filter-toggle story-tags-toggle">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="3" /><circle cx="12" cy="9" r="3" /><path d="M6.5 19v-1a5.5 4.5 0 0 1 11 0v1z" />
          </svg>
        {portrait ? "更換頭像" : "上傳頭像"}
      </button>
      {portraitOpen && <PortraitDialog value={portrait} onClose={() => setPortraitOpen(false)}
        onApply={next => { setPortrait(next); setPortraitOpen(false); }} />}
    </div>}
    <div className="relative">
    <div className="flex items-stretch gap-2">
      <input className={titleFieldClass} aria-label="故事標題" placeholder="故事標題" required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} />
      <button type="button" className="story-filter-toggle story-tags-toggle" aria-expanded={tagsOpen} aria-controls={tagsId} onClick={() => setTagsOpen(open => !open)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h2m4 0h12M8 3v6m6 0v6M5 15v6" /></svg>
        標籤設定
      </button>
    </div>
    <input hidden ref={fileInput} type="file" multiple accept=".jpg,.jpeg,.png" onChange={e => { void append(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
    <div id={tagsId} hidden={!tagsOpen} className="absolute inset-x-0 top-full z-10 mt-2 max-h-[45dvh] space-y-3 overflow-y-auto rounded-lg border border-[#cdd9d1] bg-white p-3 shadow-md">
        {Object.entries(fields).map(([label, options]) => <fieldset key={label} className="w-full min-w-0">
          <legend className="mb-1 text-sm font-semibold text-[#253e38]">{label}</legend>
          <div className="flex flex-wrap gap-2">{options.map(option => <label key={option} className="cursor-pointer">
            <input type="checkbox" className="peer sr-only" name={label} value={option} checked={tags[label].includes(option)}
              onChange={event => {
                const checked = event.currentTarget.checked;
                setTags(current => ({ ...current, [label]: checked ? [...current[label], option] : current[label].filter(value => value !== option) }));
              }} />
            <span className="inline-block rounded-full border border-[#b7c8bd] px-3 py-1 text-sm text-[#50665a] peer-checked:border-[#315e4c] peer-checked:bg-[#315e4c] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">{option}</span>
          </label>)}</div>
        </fieldset>)}
      </div>
    </div>
    <div className="flex justify-start">
      <button type="button" disabled={busy} className="rounded-lg bg-[#315e4c] px-3 py-2 text-white" onClick={() => fileInput.current?.click()}>匯入檔案</button>
    </div>
    <div className="story-spread-pages story-editor-pages">{[0, 1].map(side => {
      const index = spread * 2 + side;
      const page = draft.pages[index];
      return <div key={side} className="min-w-0">
        <div className="story-spread-page relative" style={page && "image" in page ? { aspectRatio: page.aspectRatio } : undefined}
          onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); void append(Array.from(e.dataTransfer.files)); }}>
          {page ? "image" in page ? <img className="size-full object-contain" src={page.image} alt={page.name} /> : <p>{page.text}</p> :
            <button type="button" disabled={busy} onClick={() => fileInput.current?.click()} className="absolute inset-0 flex size-full cursor-pointer flex-col items-center justify-center gap-2" aria-label="上傳故事圖片"><span className="text-4xl">⊕</span>JPG、JPEG、PNG</button>}
        </div>
        {page && <div className="mt-1 flex flex-wrap justify-center gap-3 rounded-lg bg-[#f3f4f1] p-2 text-sm">
          <button type="button" className="story-page-move" disabled={busy || index === 0} onClick={() => changePage(index, -1)}>← 往前</button>
          <button type="button" className="story-page-move" disabled={busy || index === draft.pages.length - 1} onClick={() => changePage(index, 1)}>往後 →</button>
          <button type="button" disabled={busy} className="text-red-700" onClick={() => changePage(index, 0)}>刪除</button>
        </div>}
      </div>;
    })}</div>
    <nav className="story-spread-controls" aria-label="編輯跨頁"><button type="button" disabled={!spread} onClick={() => setSpread(spread - 1)}>‹</button>{spread + 1}/{count}<button type="button" disabled={spread + 1 >= count} onClick={() => setSpread(spread + 1)}>›</button></nav>
    <fieldset aria-label="本頁問題">
      {questions.map((q, i) => <div key={i} className="my-1 flex gap-2">
        <select aria-label={`問題 ${i + 1} 格式`} className="rounded border border-[#cdd9d1] bg-white px-2 py-1 text-sm" value={q.format}
          onChange={event => editQuestion(i, { format: event.target.value as StoryQuestion["format"] })}>
          <option value="none">無</option>
          <option value="bullets" aria-label="列點">．</option>
          <option value="numbers">{questions.slice(0, i).filter(previous => previous.format === "numbers").length + 1}.</option>
        </select>
        <input className="min-w-0 flex-1 rounded border px-2" aria-label={`問題 ${i + 1}`} value={q.text} placeholder="輸入問題" onChange={e => editQuestion(i, { text: e.target.value })} />
        <button type="button" aria-label={`刪除問題 ${i + 1}`} onClick={() => updateQuestions(questions.filter((_, j) => i !== j))}>移除</button>
      </div>)}
    </fieldset>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <div className="flex items-center justify-between gap-3">
      <button type="button" onClick={() => updateQuestions([...questions, { text: "", format: "none" }])}>＋ 新增問題</button>
      <button type="submit" disabled={busy} className="rounded-lg bg-[#315e4c] px-4 py-2 text-white disabled:opacity-50">{busy ? "圖片載入中…" : "儲存"}</button>
    </div>
  </form>;
}

export default function StoryEditor({ onClose, ...props }: CreateProps & { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = ref.current!; dialog.showModal(); return () => dialog.close(); }, []);
  return <dialog ref={ref} className="toolkit-dialog" aria-label="新增故事" onCancel={e => {
    e.stopPropagation();
    if (e.target === e.currentTarget) onClose();
  }} onClick={e => closeDialogOnBackdrop(e, onClose)}>
    <header className="toolkit-dialog-header story-library-header"><h2>新增故事</h2>
      <button type="button" aria-label="關閉新增故事" onClick={onClose}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button></header>
    <EditorForm {...props} />
  </dialog>;
}
