/**
 * Translations. The English text is the key, so a missing translation falls back to English.
 * Use t("Save day") in markup and code. Placeholders look like {n}: t("Period in {n} days", { n }).
 * Each area keeps its German strings in its own file in ./de, so several people can work at once.
 */
import { de } from "./de/index";
import { es } from "./es/index";

export type Lang = "en" | "de" | "es";
export type LangSetting = "auto" | Lang;

function detect(): Lang {
  const l = typeof navigator !== "undefined" ? navigator.language : "en";
  const low = l.toLowerCase();
  return low.startsWith("de") ? "de" : low.startsWith("es") ? "es" : "en";
}

const KEY = "lang";

function stored(): LangSetting {
  try {
    const v = localStorage.getItem(KEY);
    return v === "en" || v === "de" || v === "es" ? v : "auto";
  } catch { return "auto"; }
}

const LOCALES: Record<Lang, string> = { en: "en-US", de: "de-DE", es: "es-ES" };

class I18n {
  /** Kept in localStorage, because the lock screen needs it before the vault opens. It holds no health data. */
  setting = $state<LangSetting>(typeof localStorage !== "undefined" ? stored() : "auto");
  set(v: LangSetting): void {
    this.setting = v;
    try { if (v === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch { /* private mode */ }
    document.documentElement.lang = this.lang;
  }
  lang = $derived<Lang>(this.setting === "auto" ? detect() : this.setting);
  /** BCP 47 tag for Intl and toLocaleDateString. */
  locale = $derived(LOCALES[this.lang]);
}

export const i18n = new I18n();

const DICTS: Record<Lang, Record<string, string>> = { en: {}, de, es };

export function t(text: string, vars?: Record<string, string | number>): string {
  let out = DICTS[i18n.lang][text] ?? text;
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? (typeof vars[k] === "number" ? fmtNum(vars[k] as number) : String(vars[k])) : m));
  return out;
}

/** A number in the current language, for example 28,8 in German and Spanish. No thousands separator, so years stay 2026. */
export function fmtNum(n: number): string {
  return n.toLocaleString(i18n.locale, { useGrouping: false, maximumFractionDigits: 2 });
}

/** Formats an ISO day like "2026-12-18" in the current language. */
export function fmtDay(iso: string, opts: Intl.DateTimeFormatOptions): string {
  return new Date(iso + "T12:00").toLocaleDateString(i18n.locale, opts);
}
