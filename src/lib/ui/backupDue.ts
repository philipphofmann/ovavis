// True when the backup is overdue. The demo shows no backup hint, so screenshots stay clean. ?backupage=N turns it on there.
import { app } from "../state/app.svelte";
import { DEMO } from "../demo";
import { backupOverdue } from "../notify/backup";

const FORCED = DEMO && new URLSearchParams(location.search).has("backupage");

export function backupDue(): boolean {
  if (DEMO && !FORCED) return false;
  return backupOverdue(app.settings.lastExportAt, app.settings.backupNudgeDays, Object.keys(app.days).length > 0);
}
