import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./PortraitDialog.css";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";

const minimum = 200;
const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max));
type Crop = { x: number; y: number; size: number };
export type Portrait = { image: HTMLImageElement; crop: Crop; preview: string };

function fitCrop(image: HTMLImageElement, size: number, x: number, y: number): Crop {
  return { size, x: Math.round(clamp(x, image.naturalWidth - size)), y: Math.round(clamp(y, image.naturalHeight - size)) };
}

function resizeCrop(image: HTMLImageElement, crop: Crop, requested: number, anchorX = 0.5, anchorY = 0.5) {
  const size = Math.max(minimum, Math.min(Math.round(requested), image.naturalWidth, image.naturalHeight));
  const shift = crop.size - size;
  return fitCrop(image, size, crop.x + shift * anchorX, crop.y + shift * anchorY);
}

export default function PortraitDialog({ value, onApply, onClose }: {
  value: Portrait | null; onApply: (value: Portrait | null) => void; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(value?.image);
  const [crop, setCrop] = useState<Crop>(value?.crop ?? { x: 0, y: 0, size: minimum });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const drag = useRef<{ x: number; y: number; crop: Crop } | null>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  useEffect(() => {
    if (!image || !canvas.current) return;
    const element = canvas.current;
    const ctx = element.getContext("2d");
    ctx?.clearRect(0, 0, element.width, element.height);
    ctx?.drawImage(image, crop.x, crop.y, crop.size, crop.size, 0, 0, element.width, element.height);
  }, [image, crop]);
  useEffect(() => {
    const element = canvas.current;
    if (!element || !image) return;
    const source = image;
    function zoom(event: WheelEvent) {
      if (!event.deltaY) return;
      event.preventDefault();
      if (drag.current) return;
      const bounds = (event.currentTarget as HTMLCanvasElement).getBoundingClientRect();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1;
      const factor = Math.exp(event.deltaY * unit * 0.002);
      const x = clamp((event.clientX - bounds.left) / bounds.width, 1);
      const y = clamp((event.clientY - bounds.top) / bounds.height, 1);
      setCrop(current => resizeCrop(source, current, current.size * factor, x, y));
    }
    element.addEventListener("wheel", zoom, { passive: false });
    return () => element.removeEventListener("wheel", zoom);
  }, [image]);

  async function load(file: File) {
    setError("");
    setBusy(true);
    const url = URL.createObjectURL(file);
    try {
      if (!["image/jpeg", "image/png"].includes(file.type)) throw new Error();
      const next = new Image();
      next.src = url;
      await next.decode();
      const size = Math.min(next.naturalWidth, next.naturalHeight);
      if (size < minimum) { setError("圖片的寬與高都需至少 200 像素。"); return; }
      setCrop(fitCrop(next, size, (next.naturalWidth - size) / 2, (next.naturalHeight - size) / 2));
      setImage(next);
    } catch { setError("請選擇有效的 JPG、JPEG 或 PNG 圖片。"); }
    finally { URL.revokeObjectURL(url); setBusy(false); }
  }
  function apply() {
    if (!image) { onApply(null); return; }
    const output = document.createElement("canvas");
    output.width = output.height = Math.min(1024, crop.size);
    output.getContext("2d")!.drawImage(image, crop.x, crop.y, crop.size, crop.size, 0, 0, output.width, output.height);
    onApply({ image, crop, preview: output.toDataURL("image/png") });
  }
  const fullSize = image ? Math.min(image.naturalWidth, image.naturalHeight) : minimum;
  const zoomRange = fullSize - minimum;
  const zoom = fullSize - crop.size;
  return <dialog ref={dialog} aria-label="人物頭像" className="toolkit-dialog" style={{ width: "min(360px, calc(100vw - 32px))", padding: 20, scrollbarGutter: "stable both-edges" }}
    onCancel={e => { e.stopPropagation(); if (e.target === e.currentTarget) { e.preventDefault(); onClose(); } }}
    onClick={e => closeDialogOnBackdrop(e, onClose)}>
    <header className="toolkit-dialog-header story-library-header"><h2>人物頭像</h2>
      <button type="button" aria-label="關閉人物頭像" onClick={onClose}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
    </header>
    {image ? <canvas ref={canvas} width={480} height={480} tabIndex={0} aria-label="頭像裁切預覽，可拖曳或使用方向鍵移動圖片"
      className="aspect-square w-full touch-none cursor-grab rounded-lg bg-[#edf2ef] active:cursor-grabbing"
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, crop }; }}
      onLostPointerCapture={() => { drag.current = null; }}
      onPointerMove={e => {
        const start = drag.current;
        if (!start) return;
        const scale = start.crop.size / e.currentTarget.getBoundingClientRect().width;
        setCrop(fitCrop(image, start.crop.size, start.crop.x - (e.clientX - start.x) * scale, start.crop.y - (e.clientY - start.y) * scale));
      }}
      onKeyDown={e => {
        const delta: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        if (!delta[e.key]) return;
        e.preventDefault();
        const [x, y] = delta[e.key];
        setCrop(fitCrop(image, crop.size, crop.x + x * 10, crop.y + y * 10));
      }} /> : <img alt="預設人物頭像" className="aspect-square w-full rounded-lg object-cover" src={`${import.meta.env.BASE_URL}assets/default-person-portrait.svg`} />}
    {image && <label className="mt-2 flex items-center gap-3 text-sm font-medium text-[#315e4c]">縮放
      <input className="portrait-zoom" type="range" min={0} max={zoomRange} disabled={!zoomRange}
        style={{ "--zoom-fill": `${zoomRange ? zoom / zoomRange * 100 : 0}%` } as CSSProperties}
        value={zoom} onChange={e => {
          const size = fullSize - Number(e.target.value);
          setCrop(resizeCrop(image, crop, size));
        }} />
    </label>}
    {!image && <p className="my-2 text-sm text-[#526b60]">JPG、PNG，至少 200 × 200 像素</p>}
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    <input hidden ref={file} type="file" accept=".jpg,.jpeg,.png" onChange={e => { const next = e.target.files?.[0]; e.target.value = ""; if (next) void load(next); }} />
    <div className="mt-3 flex flex-wrap justify-center gap-2">
      <button type="button" className="rounded-lg border px-3 py-2" disabled={busy} onClick={() => file.current?.click()}>{image ? "更換圖片" : "上傳圖片"}</button>
      {image && <button type="button" className="rounded-lg border px-3 py-2" disabled={busy} onClick={() => { setImage(undefined); setError(""); }}>清除圖片</button>}
      <button type="button" className="rounded-lg bg-[#315e4c] px-3 py-2 text-white disabled:opacity-50" disabled={busy} onClick={apply}>套用</button>
    </div>
  </dialog>;
}
