/** Spanish strings. Each area has its own file. Keys are the exact English text. */
import { core } from "./core";
import { insights } from "./insights";
import { settings } from "./settings";
import { log } from "./log";
import { tips } from "./tips";
import { partner } from "./partner";

export const es: Record<string, string> = { ...core, ...insights, ...settings, ...log, ...tips, ...partner };
