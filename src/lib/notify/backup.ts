// Backup timing. The page and the service worker both import this file, so it has no imports from the app.
import { addDays, type ISODate } from "../core/dates";

const DAY = 86_400_000;

/** The local day of a timestamp as "YYYY-MM-DD". */
export function localDay(ts: number): ISODate { return new Date(ts).toLocaleDateString("sv-SE"); }

/** True when days exist and the last backup is older than nudgeDays, or there is none. */
export function backupOverdue(lastExportAt: number | undefined, nudgeDays: number, hasDays: boolean, now = Date.now()): boolean {
  return hasDays && (!lastExportAt || now - lastExportAt > nudgeDays * DAY);
}

/** Whole days since the last backup. Null when there is none. */
export function daysSinceBackup(lastExportAt: number | undefined, now = Date.now()): number | null {
  return lastExportAt ? Math.max(0, Math.floor((now - lastExportAt) / DAY)) : null;
}

/** The day the backup reminder is due. Null when there are no days to save. Today when there was never a backup. */
export function backupDueDate(lastExportAt: number | undefined, nudgeDays: number, hasDays: boolean, today: ISODate): ISODate | null {
  if (!hasDays) return null;
  if (!lastExportAt) return today;
  const due = addDays(localDay(lastExportAt), Math.max(1, Math.round(nudgeDays)));
  return due < today ? today : due;
}
