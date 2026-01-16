import { TZ } from "@config/constants";

export function toDateTime(
  scheduleDate: string,
  time: string
): Date {
  return new Date(`${scheduleDate}T${time}:00`);
}

export function normalizeEpisode(
  scheduleDate: string,
  ep: {
    start: string;
    end: string;
  }
) {
  const start = toDateTime(scheduleDate, ep.start);
  let end = toDateTime(scheduleDate, ep.end);

  if (end <= start) {
    end = new Date(end.getTime() + 24 * 60 * 60 * 1000);
  }

  return { start, end };
}

export function formatTime(d: Date) {
  return d.toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: TZ,
  });
}