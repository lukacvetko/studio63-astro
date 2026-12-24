import { streams } from "@config/streams";
import { getLoader } from "@scripts/loaders/_index";

// "U plejeru" link računa se pri buildu, nepoznat loader ruši build
export const getEnabledStreams = () =>
  Promise.all(
    streams
      .filter((s) => s.enabled)
      .map(async (s) => ({ ...s, external: (await getLoader(s.loader)).externalUrl(s.url) }))
  );
