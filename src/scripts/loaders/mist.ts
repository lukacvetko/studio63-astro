import type { Mounted } from "./_types";
import { getJson, h } from "./_util";

declare global {
  interface Window {
    mistPlay?: (stream: string, options: object) => { unload?(): void } | undefined;
    mistplayers?: unknown;
  }
}

// https://host:port/<stream>.html -> base + naziv streama
function parse(url: string) {
  const u = new URL(url);
  const stream = (u.pathname.split("/").pop() ?? "").replace(/\.html$/, "");
  return { base: u.origin, stream };
}

function info(url: string) {
  const { base, stream } = parse(url);
  return getJson(`${base}/json_${encodeURIComponent(stream)}.js`);
}

export async function check(url: string): Promise<boolean> {
  try {
    return !(await info(url)).error;
  } catch {
    return false;
  }
}

let loading: Promise<void> | undefined;

function loadPlayer(base: string): Promise<void> {
  if (window.mistPlay) return Promise.resolve();
  return (loading ??= new Promise((resolve, reject) => {
    const script = h("script", { src: `${base}/player.js` });
    script.dataset.mist = "";
    script.onload = () => resolve();
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("Mist player.js failed to load"));
    };
    document.head.append(script);
  }));
}

export async function mount(el: HTMLElement, url: string): Promise<Mounted> {
  const { base, stream } = parse(url);
  const [data] = await Promise.all([info(url), loadPlayer(base)]);
  if (data.error) throw new Error(data.error);

  const tracks: { type?: string }[] = Object.values(data.meta?.tracks ?? {});
  const kind = tracks.some((t) => t.type === "video") ? "video" : "audio";

  const target = h("div", { className: "mistvideo" });
  el.append(target);
  const player = window.mistPlay!(stream, { target, host: base, autoplay: true });

  return {
    kind,
    destroy() {
      try {
        player?.unload?.();
      } catch {
        // plejer je već uništen
      }
      target.remove();
    },
  };
}

export function externalUrl(url: string) {
  const { base, stream } = parse(url);
  return `${base}/hls/${stream}/index.m3u8`;
}

// Uklanja player.js da bi se pri sledećem mount() učitao ponovo
export function reset() {
  document.querySelectorAll("script[data-mist]").forEach((s) => s.remove());
  delete window.mistPlay;
  delete window.mistplayers;
  loading = undefined;
}
