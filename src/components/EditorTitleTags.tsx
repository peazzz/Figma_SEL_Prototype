import { useId, useState } from "react";

type Props = {
  label: string;
  title: string;
  onTitleChange: (title: string) => void;
  fields: Record<string, readonly string[]>;
  tags: Record<string, string[]>;
  onTagChange: (label: string, option: string, checked: boolean) => void;
};

export default function EditorTitleTags({ label, title, onTitleChange, fields, tags, onTagChange }: Props) {
  const [tagsOpen, setTagsOpen] = useState(false);
  const tagsId = useId();
  const groups = Object.entries(fields);
  return <div className="relative">
    <div className="flex items-stretch gap-2">
      <input className="h-10 min-w-0 flex-1 rounded border px-2 text-xl font-bold text-[#315e4c]" aria-label={label} placeholder={label} required value={title} onChange={e => onTitleChange(e.target.value)} />
      {groups.length > 0 && <button type="button" className="story-filter-toggle story-tags-toggle" aria-expanded={tagsOpen} aria-controls={tagsId} onClick={() => setTagsOpen(open => !open)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h2m4 0h12M8 3v6m6 0v6M5 15v6" /></svg>
        標籤設定
      </button>}
    </div>
    <div id={tagsId} hidden={!tagsOpen} className="absolute inset-x-0 top-full z-10 mt-2 max-h-[45dvh] space-y-3 overflow-y-auto rounded-lg border border-[#cdd9d1] bg-white p-3 shadow-md">
        {groups.map(([label, options]) => <fieldset key={label} className="w-full min-w-0">
          <legend className="mb-1 text-sm font-semibold text-[#253e38]">{label}</legend>
          <div className="flex flex-wrap gap-2">{options.map(option => <label key={option} className="cursor-pointer">
            <input type="checkbox" className="peer sr-only" name={label} value={option} checked={tags[label].includes(option)}
              onChange={event => {
                const checked = event.currentTarget.checked;
                onTagChange(label, option, checked);
              }} />
            <span className="inline-block rounded-full border border-[#b7c8bd] px-3 py-1 text-sm text-[#50665a] peer-checked:border-[#315e4c] peer-checked:bg-[#315e4c] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">{option}</span>
          </label>)}</div>
        </fieldset>)}
      </div>
    </div>;
}
