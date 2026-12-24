import type { Mounted } from "./_types";
import { getJson, h } from "./_util";

// watch?v=ID, youtu.be/ID, /live/ID, /embed/ID
function videoId(url: string) {
  const u = new URL(url);
  return u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop() ?? "";
}

// Ključ iz .env završava u javnom JS-u; štiti ga ograničenje na studio63.rs u Google Cloud konzoli
const API_KEY = import.meta.env.PUBLIC_YOUTUBE_API_KEY;

export async function check(url: string): Promise<boolean> {
  // Bez ključa nema provere: uključen = dostupan
  if (!API_KEY) return true;
  try {
    const { items } = await getJson(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${encodeURIComponent(videoId(url))}&key=${API_KEY}`
    );
    return items?.[0]?.snippet?.liveBroadcastContent === "live";
  } catch {
    return false;
  }
}

export async function mount(el: HTMLElement, url: string): Promise<Mounted> {
  const iframe = h("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId(url))}?autoplay=1&rel=0`,
    title: "YouTube prenos",
    allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
    allowFullscreen: true,
  });
  el.append(iframe);

  return { kind: "video", destroy: () => iframe.remove() };
}

export const externalUrl = (url: string) =>
  `https://www.youtube.com/watch?v=${encodeURIComponent(videoId(url))}`;
