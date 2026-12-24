// Redosled određuje prioritet: prvi dostupni stream se automatski pušta.
// `loader` je naziv fajla u src/scripts/loaders/ (bez .ts).
export type StreamConfig = {
  id: string;
  loader: string;
  enabled: boolean;
  label: string;
  description?: string;
  url: string;
  // Za stranice preko http-a (npr. astro dev): Mist odbacuje izvore drugog protokola
  insecureUrl?: string;
};

export const streams: StreamConfig[] = [
  {
    id: "video",
    loader: "mist",
    enabled: true,
    label: "Video",
    description: "Video (HLS, 1080p)",
    url: "https://frekvenca.eu:4433/studio63-origin.html",
    insecureUrl: "http://frekvenca.eu:8080/studio63-origin.html",
  },
  {
    id: "audio",
    loader: "icecast",
    enabled: true,
    label: "Audio",
    description: "Audio stream (MP3, 320 kbps)",
    url: "https://frekvenca.eu:8443/studio63_direct",
    insecureUrl: "http://frekvenca.eu:8000/studio63_direct",
  },
  // {
  //   id: "youtube",
  //   loader: "youtube",
  //   // YouTube nema proveru dostupnosti: uključen znači dostupan
  //   enabled: false,
  //   label: "YouTube",
  //   description: "Prenos na YouTube kanalu",
  //   url: "https://www.youtube.com/watch?v=VIDEO_ID",
  // },
];
