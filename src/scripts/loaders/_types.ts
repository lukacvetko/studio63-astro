export type Mounted = {
  kind: "audio" | "video";
  destroy(): void;
  // Samo za nativni <audio>/<video>: plejer prati greške i zastoje
  media?: HTMLMediaElement;
};

// Loader moduli se uvoze i pri buildu (externalUrl),
// zato ne smeju dirati DOM pri učitavanju, samo u mount().
export type Loader = {
  check(url: string): Promise<boolean>;
  mount(el: HTMLElement, url: string): Promise<Mounted>;
  externalUrl(url: string): string;
  reset?(): void;
};
