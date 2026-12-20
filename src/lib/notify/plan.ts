// The reminder plan. The page writes it. The service worker reads it and shows the notifications.
import { addDays, diffDays, today as localToday, type ISODate } from "../core/dates";
import { clearAll, readPlan, readShown, writePlan, type PlanItem } from "./db";
import { EXTRA_KEY, parseConfig, reminderDates } from "../contraception/contraception";
import { CUSTOM_KEY, customPlanItems, parseReminders } from "./custom";
import { itemKey } from "./db";
import { backupDueDate } from "./backup";

export type { PlanItem } from "./db";

export const DEFAULT_TITLE = "Heads-up";
export const DEFAULT_BODY = "Check your app";
/**
 * Neutral text in the app language. The service worker imports this file, so it cannot import the i18n module.
 * It reads the language the same way i18n does. The same German text is also in i18n/de/settings.ts for the test notification.
 */
function planLang(): "en" | "de" | "es" {
  let lang = "";
  try { lang = localStorage.getItem("lang") ?? ""; } catch { /* no storage */ }
  if (lang === "en" || lang === "de" || lang === "es") return lang;
  const nav = typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "en";
  return nav.startsWith("de") ? "de" : nav.startsWith("es") ? "es" : "en";
}
export function planText(): { title: string; body: string } {
  const l = planLang();
  if (l === "de") return { title: "Kurzer Hinweis", body: "Schau in deine App" };
  if (l === "es") return { title: "Aviso", body: "Revisa tu app" };
  return { title: DEFAULT_TITLE, body: DEFAULT_BODY };
}
/** The backup reminder may name the backup. It says nothing about health. */
export function backupText(): { title: string; body: string } {
  const l = planLang();
  if (l === "de") return { title: "Zeit für ein Backup", body: "Sichere eine Kopie deiner Daten im Tab Du." };
  if (l === "es") return { title: "Es hora de una copia de seguridad", body: "Guarda una copia de tus datos en Tú." };
  return { title: "Time for a backup", body: "Save a copy of your data in You." };
}
/** The page a backup notification opens. App.svelte reads view and anchor. */
export const BACKUP_URL = "?view=settings&anchor=backup";
/** A reminder that is more than this many days late is dropped. */
export const MAX_LATE_DAYS = 1;

interface Source {
  predictions: { start: ISODate }[];
  settings: { reminderLeadDays: number; lastExportAt?: number; backupNudgeDays?: number };
  /** Set when notifications are on. The plan then holds a backup reminder. hasDays is true when the user has logged days. */
  backup?: { on: boolean; hasDays: boolean };
  /** Feature data. The birth control setting adds dated reminders with the same neutral text. */
  extras?: Record<string, unknown>;
}

/** One reminder per predicted period, lead days before the start. Dates before from are skipped. */
export function buildPlan(
  predictions: { start: ISODate }[],
  leadDays: number,
  from: ISODate,
  text: { title?: string; body?: string } = {},
): PlanItem[] {
  const lead = Number.isFinite(leadDays) ? Math.max(0, Math.round(leadDays)) : 0;
  const seen = new Set<ISODate>();
  const out: PlanItem[] = [];
  for (const p of predictions) {
    const date = addDays(p.start, -lead);
    if (date < from || seen.has(date)) continue;
    seen.add(date);
    out.push({ date, title: text.title ?? DEFAULT_TITLE, body: text.body ?? DEFAULT_BODY });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Plan items that are due and not shown yet. A period or birth control item is due today or up to MAX_LATE_DAYS late.
 * A once item is due on its day or later. A custom reminder is due on its day once nowTime ("HH:MM") has passed its time. It is never late.
 */
export function dueItems(plan: PlanItem[], shown: Set<string>, now: ISODate, nowTime = "23:59"): PlanItem[] {
  return plan.filter((i) => {
    if (shown.has(itemKey(i))) return false;
    if (i.once) return i.date <= now;
    if (i.id) return i.date === now && (i.time ?? "00:00") <= nowTime;
    return i.date <= now && diffDays(i.date, now) <= MAX_LATE_DAYS;
  });
}

/** Rewrites the stored plan from app state. Call it after data or settings change. */
export async function syncPlan(source: Source, now: ISODate = localToday()): Promise<PlanItem[]> {
  const text = planText();
  const plan = buildPlan(source.predictions, source.settings.reminderLeadDays, now, text);
  // The plan has one item per date. A birth control reminder on a date that already has one adds nothing.
  const taken = new Set(plan.map((i) => i.date));
  for (const date of reminderDates(parseConfig(source.extras?.[EXTRA_KEY]), now)) {
    if (!taken.has(date)) { taken.add(date); plan.push({ date, title: text.title, body: text.body }); }
  }
  // Custom reminders keep the user's own title and may share a date.
  plan.push(...customPlanItems(parseReminders(source.extras?.[CUSTOM_KEY]), now));
  // The backup reminder. Its id holds the last backup time, so a new backup allows a new reminder.
  if (source.backup?.on) {
    const date = backupDueDate(source.settings.lastExportAt, source.settings.backupNudgeDays ?? 30, source.backup.hasDays, now);
    if (date) plan.push({ date, ...backupText(), id: "backup-" + (source.settings.lastExportAt ?? 0), once: true, url: BACKUP_URL });
  }
  plan.sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? ""));
  await writePlan(plan, addDays(now, -30));
  return plan;
}

/** The local time as "HH:MM". */
export function localTime(now: Date = new Date()): string {
  return String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
}

/** Removes the stored plan, for example when the user turns reminders off. */
export async function clearPlan(): Promise<void> { await clearAll(); }

export { readPlan, readShown };
