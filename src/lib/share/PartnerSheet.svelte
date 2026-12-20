<!--
  Sheet to share with a partner. The sender chooses what goes in. One set of choices makes a text, an image and a link.
  Props: onclose is called once on close.
  Nothing leaves the device unless the sender shares. The app never fetches the link.
-->
<script lang="ts">
  import { onMount } from "svelte";
  import { app } from "../state/app.svelte";
  import { APP_NAME } from "../brand";
  import { t } from "../i18n/index.svelte";
  import Glass from "../ui/Glass.svelte";
  import { PHASE_COLOR, PHASE_LABEL } from "../ui/phase";
  import { cardText, renderShareCard } from "./ShareCard";
  import { sharePng } from "./sharePng";
  import { shareOrCopy } from "./shareText";
  import {
    FEELINGS, WISHES, FEELING_LABEL, WISH_LABEL, buildText, cardExtra, cardInfo, encodeLink, feelingsFromTags, isEmpty, sharedPhase,
    type PartnerChoices,
  } from "./partner";
  import "../settings/form.css";

  let { onclose }: { onclose: () => void } = $props();

  const slug = APP_NAME.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const info = app.todayInfo;
  const hasPhase = info.phase !== "unknown";
  const fertileNow = info.phase === "fertile" || info.phase === "ovulation";

  // Only the phase starts on. Feelings start from today's logged tags.
  let withPhase = $state(hasPhase);
  let withDay = $state(false);
  let withUntil = $state(false);
  let fertility = $state(false);
  let feelings = $state<string[]>(feelingsFromTags(app.days[app.today]?.tags ?? []));
  let wishes = $state<string[]>([]);
  let msg = $state<{ ok: boolean; text: string } | null>(null);
  let busy = $state(false);

  const choices = $derived<PartnerChoices>({
    date: app.today,
    phase: withPhase && hasPhase ? info.phase : null,
    cycleDay: withDay ? info.cycleDay : null,
    daysUntil: withUntil ? info.daysUntilPeriod : null,
    feelings,
    wishes,
    fertility,
  });
  const text = $derived(buildText(choices));
  const empty = $derived(isEmpty(choices));
  const shown = $derived(sharedPhase(withPhase && hasPhase ? info.phase : null, fertility));
  const line = $derived(cardText({ phase: null, cycleDay: info.cycleDay, daysUntilPeriod: info.daysUntilPeriod }));
  const color = $derived(PHASE_COLOR[shown ?? "unknown"]);

  function toggle(list: string[], id: string): string[] {
    return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  }

  async function run(job: () => Promise<string | null>) {
    msg = null;
    busy = true;
    try {
      const text = await job();
      if (text) msg = { ok: true, text };
    } catch { msg = { ok: false, text: t("The app could not share this.") }; }
    finally { busy = false; }
  }

  const shareMessage = () => run(async () => {
    const r = await shareOrCopy({ text });
    return r === "cancelled" ? null : r === "shared" ? t("Text shared.") : t("Text copied.");
  });
  const shareLink = () => run(async () => {
    const r = await shareOrCopy({ url: encodeLink(choices) });
    return r === "cancelled" ? null : r === "shared" ? t("Link shared.") : t("Link copied.");
  });
  const shareImage = () => run(async () => {
    const blob = await renderShareCard(cardInfo(choices), cardExtra(choices));
    const r = await sharePng(`${slug}-partner.png`, blob);
    return r === "cancelled" ? null : r === "shared" ? t("Image shared.") : t("Image saved.");
  });

  let sheet: HTMLDivElement | undefined = $state();
  let open = $state(false);

  function key(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onclose();
    } else if (e.key === "Tab" && sheet) {
      const els = [...sheet.querySelectorAll<HTMLElement>("button:not(:disabled), input")];
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1], a = document.activeElement;
      if (!sheet.contains(a)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    }
  }

  onMount(() => {
    const prev = document.activeElement as HTMLElement | null;
    document.addEventListener("keydown", key, true);
    open = true;
    sheet?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", key, true);
      prev?.focus?.({ preventScroll: true });
    };
  });
</script>

<div class="backdrop" class:open onpointerdown={onclose} role="presentation"></div>
<div class="sheet" class:open bind:this={sheet} role="dialog" aria-modal="true" aria-label={t("Share with partner")} tabindex="-1" style:--c={color}>
  <Glass strong radius="var(--r-l) var(--r-l) 0 0" pad="0">
    <div class="field" aria-hidden="true"></div>
    <div class="col">
      <div class="top">
        <h2 class="display"><i></i>{t("Share with partner")}</h2>
        <button class="close" onclick={onclose} aria-label={t("Close")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div class="scroll">
        <p class="priv">{t("Only what you choose goes into the message. The link keeps it after the # mark, which browsers do not send to any server.")}</p>

        {#if hasPhase}
          <h3>{t("What to include")}</h3>
          <div class="checks">
            <label class="check">
              <input type="checkbox" bind:checked={withPhase} />
              <span>{t("Phase")}<small>{t(PHASE_LABEL[sharedPhase(info.phase, fertility) ?? "unknown"])}</small></span>
            </label>
            {#if fertileNow && withPhase}
              <label class="check sub">
                <input type="checkbox" role="switch" bind:checked={fertility} />
                <span>{t("Show fertile window and ovulation")}<small>{t("Off by default. Without it, the message says follicular phase on these days.")}</small></span>
              </label>
            {/if}
            {#if line.until}
              <label class="check">
                <input type="checkbox" bind:checked={withUntil} />
                <span>{t("Days until your period")}<small>{line.until}</small></span>
              </label>
            {/if}
            {#if line.day}
              <label class="check">
                <input type="checkbox" bind:checked={withDay} />
                <span>{t("Cycle day")}<small>{line.day}</small></span>
              </label>
            {/if}
          </div>
        {/if}

        <h3 id="p-feel">{t("How you feel")}</h3>
        <div class="chips" role="group" aria-labelledby="p-feel">
          {#each FEELINGS as f}
            <button class="chip" aria-pressed={feelings.includes(f)} onclick={() => (feelings = toggle(feelings, f))}>{FEELING_LABEL[f]()}</button>
          {/each}
        </div>

        <h3 id="p-wish">{t("What helps you")}</h3>
        <div class="chips" role="group" aria-labelledby="p-wish">
          {#each WISHES as w}
            <button class="chip" aria-pressed={wishes.includes(w)} onclick={() => (wishes = toggle(wishes, w))}>{WISH_LABEL[w]()}</button>
          {/each}
        </div>

        <h3>{t("Preview")}</h3>
        <p class="preview">{empty ? t("Choose at least one item.") : text}</p>

        <div class="acts">
          <button class="s-btn primary block" disabled={busy || empty} onclick={shareMessage}>{t("Share text")}</button>
          <button class="s-btn block" disabled={busy || empty} onclick={shareImage}>{t("Share image")}</button>
          <button class="s-btn block" disabled={busy || empty} onclick={shareLink}>{t("Share link")}</button>
        </div>
        <p class={msg ? (msg.ok ? "s-ok" : "s-err") : "s-hint"} role="status">{msg?.text ?? ""}</p>
      </div>
    </div>
  </Glass>
</div>

<style>
  .backdrop { position: fixed; inset: 0; z-index: 110; background: var(--backdrop); opacity: 0; transition: opacity 0.25s ease; }
  .backdrop.open { opacity: 1; }
  .sheet {
    position: fixed; z-index: 111; left: 0; right: 0; bottom: 0; margin: 0 auto; width: min(100%, 560px);
    transform: translateY(105%); transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1); outline: none;
  }
  .sheet.open { transform: translateY(0); }
  .field {
    position: absolute; inset: 0; z-index: -1; border-radius: inherit; overflow: hidden; pointer-events: none;
    background:
      linear-gradient(rgba(var(--sheet-rgb), 0.96), rgba(var(--sheet-rgb), 0.96)),
      radial-gradient(120% 60% at 15% 0%, color-mix(in srgb, var(--c) 34%, transparent), transparent 70%);
  }
  .col { display: flex; flex-direction: column; max-height: min(88dvh, 700px); padding-bottom: env(safe-area-inset-bottom); }
  .top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 12px 4px 20px; }
  h2 { margin: 0; display: inline-flex; align-items: center; gap: 10px; font-size: 22px; font-weight: 620; }
  h2 i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: var(--c); box-shadow: 0 0 10px var(--c); }
  .close {
    flex: none; width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: 50%;
    background: rgba(var(--wh), 0.08); color: var(--text); cursor: pointer;
  }
  .close:active { transform: scale(0.92); }
  .scroll { overflow-y: auto; padding: 4px 20px 22px; display: grid; gap: 10px; }
  .priv { margin: 0; font-size: 14px; line-height: 1.45; color: var(--text-2); }
  h3 { margin: 8px 0 0; font-size: 13px; font-weight: 600; color: var(--text-2); }
  .checks { display: grid; }
  .check { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 4px 0; cursor: pointer; }
  .check.sub { padding-left: 12px; }
  .check input { flex: none; width: 24px; height: 24px; accent-color: var(--bloom); }
  .check span { display: grid; gap: 1px; font-size: 16px; font-weight: 560; }
  .check small { font-size: 13px; font-weight: 400; color: var(--text-2); line-height: 1.35; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip {
    min-height: 44px; padding: 0 16px; border-radius: 999px; cursor: pointer; font: inherit; font-size: 15px; font-weight: 560;
    border: 1px solid var(--glass-edge); background: var(--glass-fill); color: var(--text); transition: transform 0.15s, background 0.2s;
  }
  .chip:active { transform: scale(0.96); }
  .chip[aria-pressed="true"] { background: color-mix(in srgb, var(--bloom) 26%, transparent); border-color: var(--bloom-t); }
  .preview { margin: 0; padding: 12px 14px; border-radius: var(--r-s); background: var(--field-1); font-size: 15px; line-height: 1.5; }
  .acts { display: grid; gap: 10px; margin-top: 6px; }
  [role="status"] { min-height: 20px; }
  @media (prefers-reduced-motion: reduce) {
    .backdrop, .sheet, .chip { transition: none; }
  }
</style>
