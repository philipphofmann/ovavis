// Draws the share card on a canvas. It shows the phase, the cycle day and the days until the next
// period. The partner card adds the chosen feelings and wishes. It holds no other data. Colors come from the CSS variables, with the same values as fallback.

import type { DayInfo, Phase } from "../core/cycles";
import { t } from "../i18n/index.svelte";
import { PHASE_COLOR, PHASE_LABEL } from "../ui/phase";

/** What the card shows. A null phase leaves the phase out. */
export interface CardInfo {
  phase: Phase | null;
  cycleDay: number | null;
  daysUntilPeriod: number | null;
}

/** Chip labels for the partner card. Both lists are already in the app language. */
export interface CardExtra {
  feelings: string[];
  wishes: string[];
}

export interface CardText {
  phase: string;
  day: string | null;
  until: string | null;
}

/** The words on the card. Pure, so tests can check them. */
export function cardText(info: Pick<DayInfo, "cycleDay" | "daysUntilPeriod"> & { phase: Phase | null }): CardText {
  const phase = info.phase === null ? "" : info.phase === "unknown" ? t("No cycle yet") : t(PHASE_LABEL[info.phase]);
  const day = info.cycleDay != null ? t("Day {n}", { n: info.cycleDay }) : null;
  const n = info.daysUntilPeriod;
  let until: string | null = null;
  if (n != null) {
    if (n === 0) until = t("Period expected today");
    else if (n === 1) until = t("Period in 1 day");
    else if (n > 1) until = t("Period in {n} days", { n });
    else until = n === -1 ? t("Period is 1 day late") : t("Period is {n} days late", { n: -n });
  }
  return { phase, day, until };
}

const FALLBACK: Record<string, string> = {
  "--ink": "#170d22", "--ink-2": "#24142f", "--text": "#f7eef8", "--bloom": "#ff3d6e", "--bloom-soft": "#ff8fab",
  "--iris": "#8f7bff", "--pearl": "#e3d8ff", "--apricot": "#ffb38a", "--mint": "#7ce0c3",
};

function cssVar(name: string): string {
  const v = typeof document !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue(name).trim() : "";
  return v || FALLBACK[name] || "#ffffff";
}

function phaseColor(phase: Phase): string {
  const m = /var\((--[a-z-]+)\)/.exec(PHASE_COLOR[phase]);
  return m ? cssVar(m[1]) : "#8f7bff";
}

const SIZE = 1080;
const CHIP_H = 64, CHIP_GAP = 14, CHIP_PAD = 28;

type Row = { text: string; x: number; w: number }[];

/** Wraps chips into rows. Measures with the font that is set on the context. */
function flow(g: CanvasRenderingContext2D, labels: string[], maxW: number): Row[] {
  const rows: Row[] = [[]];
  let x = 0;
  for (const text of labels) {
    const w = Math.min(maxW, Math.ceil(g.measureText(text).width) + CHIP_PAD * 2);
    if (x > 0 && x + w > maxW) { rows.push([]); x = 0; }
    rows[rows.length - 1].push({ text, x, w });
    x += w + CHIP_GAP;
  }
  return rows;
}

/** Draws the card and returns it as a PNG. The card grows taller when many chips need room. */
export async function renderShareCard(info: CardInfo, extra?: CardExtra): Promise<Blob> {
  const txt = cardText(info);
  const color = phaseColor(info.phase ?? "unknown");
  const ui = getComputedStyle(document.documentElement).getPropertyValue("--font-ui").trim() || "system-ui, sans-serif";
  const display = getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim() || "ui-serif, Georgia, serif";
  const x = 90, y = 190, w = SIZE - 180, r = 72, inner = w - 140;
  const chipFont = `500 34px ${ui}`;
  const sections: { label: string; rows: Row[] }[] = [];

  // Layout. Baselines are relative to the top of the panel.
  let h = SIZE - 380;
  let phaseBase = 138, dayBase = 380, dayFont = 190, untilBase = h - 90;
  const m = document.createElement("canvas").getContext("2d");
  if (extra && (extra.feelings.length || extra.wishes.length) && m) {
    m.font = chipFont;
    if (extra.feelings.length) sections.push({ label: t("How I feel"), rows: flow(m, extra.feelings, inner) });
    if (extra.wishes.length) sections.push({ label: t("What helps me"), rows: flow(m, extra.wishes, inner) });
    let yy = txt.phase ? 150 : 60;
    dayFont = 130;
    if (txt.day) { dayBase = yy + 120; yy += 150; }
    if (txt.until) { untilBase = yy + 50; yy += 84; }
    for (const s of sections) yy += 30 + 52 + s.rows.length * (CHIP_H + CHIP_GAP);
    h = Math.max(h, yy + 50);
  } else {
    sections.length = 0;
  }
  const H = Math.max(SIZE, h + 380);

  const c = document.createElement("canvas");
  c.width = SIZE;
  c.height = H;
  const g = c.getContext("2d");
  if (!g) throw new Error("Canvas is not available.");

  // Night plum base.
  const bg = g.createLinearGradient(0, 0, SIZE, H);
  bg.addColorStop(0, cssVar("--ink-2"));
  bg.addColorStop(1, cssVar("--ink"));
  g.fillStyle = bg;
  g.fillRect(0, 0, SIZE, H);

  // Color field in the phase color.
  const glow = g.createRadialGradient(SIZE * 0.72, SIZE * 0.22, 0, SIZE * 0.72, SIZE * 0.22, SIZE * 0.7);
  glow.addColorStop(0, color + "88");
  glow.addColorStop(1, color + "00");
  g.fillStyle = glow;
  g.fillRect(0, 0, SIZE, H);

  // Glass panel.
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  const fill = g.createLinearGradient(x, y, x + w, y + h);
  fill.addColorStop(0, "rgba(255,255,255,0.16)");
  fill.addColorStop(0.6, "rgba(255,255,255,0.05)");
  g.fillStyle = fill;
  g.fill();
  const rim = g.createLinearGradient(x, y, x + w, y + h);
  rim.addColorStop(0, "rgba(255,255,255,0.55)");
  rim.addColorStop(0.4, "rgba(255,255,255,0.08)");
  rim.addColorStop(1, "rgba(255,255,255,0.25)");
  g.strokeStyle = rim;
  g.lineWidth = 3;
  g.stroke();

  // Phase dot and name.
  g.textBaseline = "alphabetic";
  if (txt.phase) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x + 80, y + phaseBase - 18, 18, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = cssVar("--text");
    g.font = `600 52px ${ui}`;
    g.fillText(txt.phase, x + 120, y + phaseBase, w - 180);
  }

  // Cycle day.
  g.fillStyle = cssVar("--text");
  if (txt.day) {
    g.font = `400 ${dayFont}px ${display}`;
    g.fillText(txt.day, x + 70, y + dayBase, w - 140);
  }
  if (txt.until) {
    g.fillStyle = "rgba(247,238,248,0.72)";
    g.font = `500 ${sections.length ? 48 : 56}px ${ui}`;
    g.fillText(txt.until, x + 74, y + untilBase, w - 140);
  }

  // Feelings and wishes.
  let yy = y + (txt.until ? untilBase + 34 : txt.day ? dayBase + 30 : txt.phase ? 150 : 60);
  for (const s of sections) {
    yy += 30;
    g.fillStyle = "rgba(247,238,248,0.6)";
    g.font = `600 32px ${ui}`;
    g.fillText(s.label, x + 74, yy + 32, inner);
    yy += 52;
    for (const row of s.rows) {
      for (const chip of row) {
        const cx = x + 70 + chip.x;
        g.beginPath();
        g.roundRect(cx, yy, chip.w, CHIP_H, CHIP_H / 2);
        g.fillStyle = "rgba(255,255,255,0.12)";
        g.fill();
        g.strokeStyle = "rgba(255,255,255,0.28)";
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = cssVar("--text");
        g.font = chipFont;
        g.fillText(chip.text, cx + CHIP_PAD, yy + 43, chip.w - CHIP_PAD * 2);
      }
      yy += CHIP_H + CHIP_GAP;
    }
  }
  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("The card could not be drawn."))), "image/png"));
}
