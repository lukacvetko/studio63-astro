import type { Mounted } from "./_types";
import { h } from "./_util";

// watch?v=ID, youtu.be/ID, /live/ID, /embed/ID
function videoId(url: string) {
  const u = new URL(url);
  return u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop() ?? "";
}

// shortcut: browser ne može da proveri da li je YouTube prenos uživo; uključen = dostupan
export const check = async (_url: string) => true;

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
