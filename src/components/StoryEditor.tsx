import { useEffect, useRef, useState } from "react";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";

type Source = { id: string; title: string; paragraphs: readonly string[]; prompts: readonly string[] };
type Page = { text: string } | { image: string; name: string; aspectRatio: number };
type Edition = { title: string; pages: Page[]; prompts: string[] };
const editions = new Map<string, Edition>();

export function storyEdition(story: Source): Edition {
  return editions.get(story.id) ?? { title: story.title, pages: story.paragraphs.map(text => ({ text })), prompts: [...story.prompts] };
}

async function readImage(file: File): Promise<Page> {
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
  const [draft, setDraft] = useState<Edition>({ title: "", pages: [], prompts: [] });
  const [spread, setSpread] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const count = Math.ceil((draft.pages.length + 1) / 2);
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
    if (busy || !draft.title.trim() || !draft.pages.length) return;
    const id = crypto.randomUUID();
    const title = draft.title.trim();
    const prompts = draft.prompts.map(q => q.trim()).filter(Boolean);
    editions.set(id, { ...draft, title, prompts });
    onCreate({ id, title, paragraphs: [], prompts }, new FormData(event.currentTarget));
  }}>
    <input className="w-full rounded border px-2 text-xl font-bold text-[#315e4c]" aria-label="故事標題" placeholder="故事標題" required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} />
    <input hidden ref={fileInput} type="file" multiple accept=".jpg,.jpeg,.png" onChange={e => { void append(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
    <div className="flex flex-wrap gap-3">{person && <label>人物姓名 <input name="person" required className="rounded border px-2" /></label>}
      {Object.entries(fields).map(([label, options]) => <label key={label}>{label} <select name={label}>{options.map((option, i) => <option key={option} value={i}>{option}</option>)}</select></label>)}
    </div>
    <button type="button" disabled={busy} className="rounded-lg bg-[#315e4c] px-3 py-2 text-white" onClick={() => fileInput.current?.click()}>匯入檔案</button>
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
          <button type="button" disabled={busy || index === 0} onClick={() => changePage(index, -1)}>← 往前</button>
          <button type="button" disabled={busy || index === draft.pages.length - 1} onClick={() => changePage(index, 1)}>往後 →</button>
          <button type="button" disabled={busy} className="text-red-700" onClick={() => changePage(index, 0)}>刪除</button>
        </div>}
      </div>;
    })}</div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <nav className="story-spread-controls" aria-label="編輯跨頁"><button type="button" disabled={!spread} onClick={() => setSpread(spread - 1)}>‹</button>{spread + 1}/{count}<button type="button" disabled={spread + 1 >= count} onClick={() => setSpread(spread + 1)}>›</button></nav>
    <fieldset><legend>親子討論問題</legend>{draft.prompts.map((q, i) => <div className="my-1 flex gap-2" key={i}>
      <input className="min-w-0 flex-1 rounded border px-2" aria-label={`問題 ${i + 1}`} value={q} placeholder="輸入問題" onChange={e => setDraft({ ...draft, prompts: draft.prompts.map((v, j) => i === j ? e.target.value : v) })} />
      <button type="button" aria-label={`刪除問題 ${i + 1}`} onClick={() => setDraft({ ...draft, prompts: draft.prompts.filter((_, j) => i !== j) })}>移除</button>
    </div>)}<button type="button" onClick={() => setDraft({ ...draft, prompts: [...draft.prompts, ""] })}>＋ 新增問題</button></fieldset>
    <button disabled={busy || !draft.pages.length || !draft.title.trim()} className="rounded-lg bg-[#315e4c] px-4 py-2 text-white disabled:opacity-50">儲存</button>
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
      <button type="button" aria-label="關閉新增故事" onClick={onClose}>×</button></header>
    <EditorForm {...props} />
  </dialog>;
}
