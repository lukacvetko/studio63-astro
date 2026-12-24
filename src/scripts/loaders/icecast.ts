import type { Mounted } from "./_types";
import { getJson, h } from "./_util";

export async function check(url: string): Promise<boolean> {
  const { origin, pathname } = new URL(url);
  try {
    const { icestats } = await getJson(`${origin}/status-json.xsl`);
    // Icecast vraća objekat za jedan izvor, niz za više
    const sources: { listenurl?: string }[] = [icestats.source ?? []].flat();
    // listenurl može imati drugi host/port, poredi se samo mount
    return sources.some(
      (s) => s.listenurl && new URL(s.listenurl).pathname === pathname
    );
  } catch {
    return false;
  }
}

const SPEAKER = "M3 9h4l5-4v14l-5-4H3z";
const ICONS = {
  play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
  mute: `<path d="${SPEAKER}"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2"/>`,
  low: `<path d="${SPEAKER}"/><path d="M15 9a4 4 0 0 1 0 6" fill="none" stroke="currentColor" stroke-width="2"/>`,
  high: `<path d="${SPEAKER}"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/>`,
};
const icon = (name: keyof typeof ICONS) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${ICONS[name]}</svg>`;

export async function mount(el: HTMLElement, url: string): Promise<Mounted> {
  const audio = h("audio", { src: url });

  // Safari ne dozvoljava stilizovanje nativnih kontrola, zato sopstvene
  const bar = h("div", { className: "lp-audio" });
  const playBtn = h("button", {
    type: "button",
    className: "lp-btn",
    onclick: () => (audio.paused ? audio.play() : audio.pause()),
  });
  const muteBtn = h("button", {
    type: "button",
    className: "lp-btn",
    onclick: () => (audio.muted = !audio.muted),
  });
  muteBtn.setAttribute("aria-label", "Isključi zvuk");
  const volume = h("input", {
    type: "range",
    min: "0",
    max: "100",
    step: "5",
    value: "100",
    oninput: () => {
      audio.volume = Number(volume.value) / 100;
      audio.muted = false;
    },
  });
  volume.setAttribute("aria-label", "Jačina zvuka");

  const sync = () => {
    playBtn.innerHTML = icon(audio.paused ? "play" : "pause");
    playBtn.setAttribute("aria-label", audio.paused ? "Pusti" : "Pauza");
    const silent = audio.muted || audio.volume === 0;
    muteBtn.innerHTML = icon(silent ? "mute" : audio.volume < 0.5 ? "low" : "high");
    muteBtn.setAttribute("aria-pressed", String(audio.muted));
  };
  for (const ev of ["play", "pause", "volumechange"]) audio.addEventListener(ev, sync);
  sync();

  bar.append(playBtn, muteBtn, volume);
  el.append(audio, bar);

  return {
    kind: "audio",
    media: audio,
    destroy() {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio.remove();
      bar.remove();
    },
  };
}

export const externalUrl = (url: string) => `${url}.m3u`;
