import type { Loader } from "./_types";

// Lazy: pri buildu i u browseru učitava se samo loader koji stream koristi
const loaders = import.meta.glob<Loader>(["./*.ts", "!./_*.ts"]);

export async function getLoader(name: string): Promise<Loader> {
  const load = loaders[`./${name}.ts`];
  if (!load) throw new Error(`Unknown stream loader "${name}"`);
  return load();
}
