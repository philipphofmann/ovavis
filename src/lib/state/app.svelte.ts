// App state with Svelte 5 runes. The UI reads from here and calls the actions.
// Every write goes to the encrypted vault first and then updates memory.

import { Vault, type VaultState } from "../core/vault";
import { deriveKeyFromPrf } from "../core/crypto";
import { createPasskeySecret, passkeyAvailable, readPasskeySecret } from "../core/passkey";
import { cycleStats, dayInfo, deriveCycles, derivePeriods, predict, type DayInfo } from "../core/cycles";
import { DEFAULT_SETTINGS, type CustomTag, type DayEntry, type Settings } from "../core/model";
import { confirmedOvulations, personalLuteal } from "../core/fertility";
import { today, type ISODate } from "../core/dates";
import type { AppData } from "../core/backup";

class AppState {
  vault: Vault | null = null;
  status = $state<VaultState | "loading">("loading");
  days = $state<Record<ISODate, DayEntry>>({});
  settings = $state<Settings>({ ...DEFAULT_SETTINGS });
  customTags = $state<CustomTag[]>([]);
  /** Feature data that is not a day entry, keyed by feature, e.g. "pill" or "pregnancy". Stored as "x:<key>". */
  extras = $state<Record<string, unknown>>({});
  today = $state<ISODate>(today());
  /** Day the log sheet is open for, or null. */
  editing = $state<ISODate | null>(null);
  /** Current tab. Views may switch it, for example to send the user to the backup row. */
  tab = $state<"today" | "calendar" | "insights" | "settings">("today");
  /** Time of the last save from the log sheet. The ring pulses when it changes. */
  lastLogged = $state(0);
  /** Set when a new app version waits. Calling it installs the version and reloads. */
  updateReady = $state<(() => Promise<void>) | null>(null);

  markLogged(): void {
    this.lastLogged = Date.now();
    // The phone holds the only copy. Ask once per session that the browser never clears it.
    // Chrome decides silently. Firefox asks the user, so the request waits for a user action.
    if (!this.persistAsked) {
      this.persistAsked = true;
      navigator.storage?.persist?.().catch(() => {});
    }
  }
  private persistAsked = false;

  /** Opens the You tab and scrolls to an element id there. */
  async openYou(anchor?: string): Promise<void> {
    this.tab = "settings";
    if (!anchor) return;
    await new Promise((r) => setTimeout(r, 60));
    const el = document.getElementById(anchor);
    if (el instanceof HTMLDetailsElement) el.open = true;
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  periods = $derived(derivePeriods(Object.values(this.days)));
  cycles = $derived(deriveCycles(this.periods));
  excludedCycles = $derived((this.extras["excludedCycles"] as string[] | undefined) ?? []);
  confirmed = $derived(confirmedOvulations(Object.values(this.days), this.periods, this.today));
  stats = $derived(cycleStats(this.cycles, this.periods, this.settings, { excluded: this.excludedCycles, today: this.today, luteal: personalLuteal(this.confirmed, this.periods, this.excludedCycles) }));
  predictions = $derived(predict(this.periods, this.stats, 20, this.today));
  todayInfo = $derived(this.info(this.today));

  info(d: ISODate): DayInfo {
    return dayInfo(d, this.periods, this.stats, this.predictions, this.today);
  }

  async init(dbName?: string, seed?: () => DayEntry[]): Promise<void> {
    this.vault = await Vault.open(dbName);
    if (seed && this.vault.state === "new") {
      await this.vault.create();
      await this.vault.putMany(seed().map((e) => ["day:" + e.date, e]));
    }
    this.status = this.vault.state;
    if (this.status === "unlocked") await this.load();
  }

  async create(passphrase?: string): Promise<void> {
    await this.vault!.create(passphrase);
    await this.vault!.put("settings", $state.snapshot(this.settings));
    this.status = "unlocked";
  }

  /** Test version only. Adds the demo days to this database. Existing days with the same date stay. */
  async addTestData(entries: DayEntry[]): Promise<void> {
    if (this.status !== "unlocked") await this.create();
    const fresh = entries.filter((e) => !this.days[e.date]);
    await this.vault!.putMany(fresh.map((e) => ["day:" + e.date, e]));
    await this.load();
  }

  async unlock(passphrase: string): Promise<void> {
    await this.vault!.unlock(passphrase);
    await this.load();
    this.status = "unlocked";
  }

  lock(): void {
    if (!this.vault?.hasPassphrase) return;
    this.vault.lock();
    this.days = {};
    this.customTags = [];
    this.extras = {};
    this.settings = { ...DEFAULT_SETTINGS };
    this.editing = null;
    this.status = "locked";
  }

  get hasPassphrase(): boolean { return !!this.vault?.hasPassphrase; }

  async setPassphrase(p: string | null): Promise<void> {
    await this.vault!.setPassphrase(p);
  }

  get hasPasskey(): boolean { return !!this.vault?.passkey; }

  /** True when the browser has WebAuthn. It does not prove PRF support. */
  get passkeyAvailable(): boolean { return passkeyAvailable(); }

  /** Adds a passkey as a second way to unlock. Throws PasskeyUnsupported when PRF is missing. */
  async enablePasskey(): Promise<void> {
    const { credId, salt, prf } = await createPasskeySecret();
    await this.vault!.setPasskey(await deriveKeyFromPrf(prf, salt), credId, salt);
  }

  async disablePasskey(): Promise<void> {
    await this.vault!.removePasskey();
  }

  /** Throws PasskeyFailed or WrongPasskey. The caller falls back to the passphrase. */
  async unlockWithPasskey(): Promise<void> {
    const p = this.vault!.passkey;
    if (!p) throw new Error("No passkey");
    const prf = await readPasskeySecret(p.credId, p.salt);
    await this.vault!.unlockWithKey(await deriveKeyFromPrf(prf, p.salt));
    await this.load();
    this.status = "unlocked";
  }

  private async load(): Promise<void> {
    const all = await this.vault!.getAll<unknown>();
    const days: Record<ISODate, DayEntry> = {};
    const tags: CustomTag[] = [];
    const extras: Record<string, unknown> = {};
    for (const [k, v] of all) {
      if (k.startsWith("day:")) days[k.slice(4)] = v as DayEntry;
      else if (k.startsWith("tag:")) tags.push(v as CustomTag);
      else if (k.startsWith("x:")) extras[k.slice(2)] = v;
      else if (k === "settings") this.settings = { ...DEFAULT_SETTINGS, ...(v as Settings) };
    }
    this.days = days;
    this.customTags = tags;
    this.extras = extras;
  }

  /** Saves a day. An entry without flow, tags, bbt and note is deleted. */
  async saveDay(e: DayEntry): Promise<void> {
    const empty = !e.flow && e.tags.length === 0 && e.bbt == null && !e.note;
    if (empty) {
      await this.vault!.delete("day:" + e.date);
      const { [e.date]: _, ...rest } = this.days;
      this.days = rest;
    } else {
      const entry = { ...e, updatedAt: Date.now() };
      await this.vault!.put("day:" + e.date, entry);
      this.days = { ...this.days, [e.date]: entry };
    }
  }

  /** Runs writes that read state first one after the other, so two quick calls do not overwrite each other. */
  private queue: Promise<unknown> = Promise.resolve();
  private serial<T>(fn: () => Promise<T>): Promise<T> {
    const run = this.queue.then(fn);
    this.queue = run.catch(() => {});
    return run;
  }

  updateSettings(patch: Partial<Settings>): Promise<void> {
    return this.serial(async () => {
      const next = { ...$state.snapshot(this.settings), ...patch };
      await this.vault!.put("settings", next);
      this.settings = next;
    });
  }

  addCustomTag(label: string, category: string): Promise<CustomTag> {
    return this.serial(() => this.createTag(label, category));
  }

  /** A label that already exists in the category returns that tag, so a double tap adds one tag. */
  private async createTag(label: string, category: string): Promise<CustomTag> {
    const same = this.customTags.find((t) => t.category === category && t.label === label.trim());
    if (same) return same;
    const slug = label.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "tag";
    let id = "custom." + slug;
    for (let i = 2; this.customTags.some((t) => t.id === id); i++) id = `custom.${slug}_${i}`;
    const tag: CustomTag = { id, label: label.trim(), category, createdAt: Date.now() };
    await this.vault!.put("tag:" + id, tag);
    this.customTags = [...this.customTags, tag];
    return tag;
  }

  async removeCustomTag(id: string): Promise<void> {
    await this.vault!.delete("tag:" + id);
    this.customTags = this.customTags.filter((t) => t.id !== id);
  }

  extra<T>(key: string): T | undefined {
    return this.extras[key] as T | undefined;
  }

  /** Saves feature data. null deletes it. */
  async setExtra(key: string, value: unknown): Promise<void> {
    if (value == null) {
      await this.vault!.delete("x:" + key);
      const { [key]: _, ...rest } = this.extras;
      this.extras = rest;
    } else {
      await this.vault!.put("x:" + key, value);
      this.extras = { ...this.extras, [key]: value };
    }
  }

  snapshot(): AppData {
    return { days: Object.values($state.snapshot(this.days)), settings: $state.snapshot(this.settings), customTags: $state.snapshot(this.customTags), extras: $state.snapshot(this.extras) };
  }

  /** Replaces all data or merges by date. Merge keeps the newer entry. */
  async importData(d: AppData, mode: "merge" | "replace"): Promise<number> {
    const items: [string, unknown][] = [];
    const days = mode === "replace" ? {} : { ...$state.snapshot(this.days) };
    const old = mode !== "replace" ? [] : [
      ...Object.keys(this.days).map((k) => "day:" + k),
      ...this.customTags.map((t) => "tag:" + t.id),
      ...Object.keys(this.extras).map((k) => "x:" + k),
    ];
    for (const e of d.days) {
      const cur = days[e.date];
      if (!cur || (e.updatedAt ?? 0) >= (cur.updatedAt ?? 0)) { days[e.date] = e; items.push(["day:" + e.date, e]); }
    }
    const tags = mode === "replace" ? [] : [...this.customTags];
    for (const t of d.customTags) if (!tags.some((x) => x.id === t.id)) { tags.push(t); items.push(["tag:" + t.id, t]); }
    if (mode === "replace" && d.settings) items.push(["settings", { ...DEFAULT_SETTINGS, ...d.settings }]);
    const extras = mode === "replace" ? {} : { ...this.extras };
    for (const [k, v] of Object.entries(d.extras ?? {})) if (mode === "replace" || !(k in extras)) { extras[k] = v; items.push(["x:" + k, v]); }
    // Deletes and writes share one transaction. A failed import changes nothing.
    await this.vault!.putMany(items, old);
    this.days = days;
    this.customTags = tags;
    this.extras = extras;
    if (mode === "replace" && d.settings) this.settings = { ...DEFAULT_SETTINGS, ...d.settings };
    return items.length;
  }

  async markExported(): Promise<void> { await this.updateSettings({ lastExportAt: Date.now() }); }

  async wipe(): Promise<void> {
    await this.vault!.wipe();
    this.days = {};
    this.customTags = [];
    this.extras = {};
    this.settings = { ...DEFAULT_SETTINGS };
    this.status = "new";
  }
}

export const app = new AppState();
