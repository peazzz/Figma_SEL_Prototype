export interface YouTubePlayer {
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  pauseVideo(): void;
  destroy(): void;
}

type Api = { Player: new (element: HTMLElement, options: {
  videoId: string;
  width: string;
  height: string;
  playerVars: { origin: string; playsinline: number };
  events: { onReady(): void; onError(): void };
}) => YouTubePlayer };

const host = window as Window & { YT?: Api; onYouTubeIframeAPIReady?: () => void };
let loading: Promise<Api> | undefined;

export function loadYouTube() {
  if (host.YT?.Player) return Promise.resolve(host.YT);
  return loading ??= new Promise<Api>((resolve, reject) => {
    const script = document.createElement("script");
    const previous = host.onYouTubeIframeAPIReady;
    const fail = () => {
      clearTimeout(timeout);
      host.onYouTubeIframeAPIReady = previous;
      script.remove();
      loading = undefined;
      reject(new Error("YouTube unavailable"));
    };
    const timeout = window.setTimeout(fail, 15000);
    host.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeout);
      host.onYouTubeIframeAPIReady = previous;
      resolve(host.YT!);
      previous?.();
    };
    script.onerror = fail;
    script.src = "https://www.youtube.com/iframe_api";
    document.head.append(script);
  });
}

export function youtubeId(input: string) {
  try {
    const url = new URL(input.trim());
    const host = url.hostname.replace(/^(www\.|m\.)/, "");
    const parts = url.pathname.split("/");
    let id: string | null = null;
    if (host === "youtu.be") id = parts[1];
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = parts[1] === "watch" ? url.searchParams.get("v")
        : ["embed", "shorts", "live"].includes(parts[1]) ? parts[2] : null;
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
