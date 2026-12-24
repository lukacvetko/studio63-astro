import { getCollection } from "astro:content";
import { TZ } from "@config/constants";

// "2026-12-24", "12:00" -> "2026-12-24T12:00:00+01:00" u zoni TZ
// shortcut: offset se uzima za UTC trenutak, pa noć promene DST-a (01–03h) može biti pomerena za sat; popraviti ako program ide preko te noći
export function zonedIso(date: string, time: string, tz = TZ): string {
  const instant = new Date(`${date}T${time}:00Z`);
  const name =
    new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" })
      .formatToParts(instant)
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  return `${date}T${time}:00${name === "GMT" ? "+00:00" : name.slice(3)}`;
}

const nextDay = (date: string) =>
  new Date(Date.parse(`${date}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);

// Zajednički izvor za /schedule.json i plejer
export async function getSchedule() {
  const days = (await getCollection("schedule"))
    .map((s) => s.data)
    .sort((a, b) => a.date.localeCompare(b.date));

  return days.map(({ date, episodes }) => ({
    date,
    episodes: [...episodes]
      .sort((a, b) => a.start.localeCompare(b.start))
      .map((ep) => ({
        ...ep,
        startIso: zonedIso(date, ep.start),
        // Emisija preko ponoći završava se sledećeg dana
        endIso: zonedIso(ep.end <= ep.start ? nextDay(date) : date, ep.end),
      })),
  }));
}
