<!--
  The tour as a bottom sheet. Closes with the button, a tap on the backdrop or Escape.
  Props: onclose is called once on close.
-->
<script lang="ts">
  import { onMount } from "svelte";
  import { t } from "../i18n/index.svelte";
  import Glass from "../ui/Glass.svelte";
  import Tour from "./Tour.svelte";

  let { onclose }: { onclose: () => void } = $props();
  let sheet: HTMLDivElement | undefined = $state();
  let open = $state(false);

  function key(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onclose();
    } else if (e.key === "Tab" && sheet) {
      const els = [...sheet.querySelectorAll<HTMLElement>("button")];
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
<div class="sheet" class:open bind:this={sheet} role="dialog" aria-modal="true" aria-label={t("A quick look around")} tabindex="-1">
  <Glass strong radius="var(--r-l) var(--r-l) 0 0" pad="0">
    <div class="col">
      <div class="top">
        <h2 class="display">{t("A quick look around")}</h2>
        <button class="close" onclick={onclose} aria-label={t("Close")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div class="scroll"><Tour /></div>
    </div>
  </Glass>
</div>

<style>
  .backdrop { position: fixed; inset: 0; z-index: 100; background: var(--backdrop); opacity: 0; transition: opacity 0.25s ease; }
  .backdrop.open { opacity: 1; }
  .sheet {
    position: fixed; z-index: 101; left: 0; right: 0; bottom: 0; margin: 0 auto; width: min(100%, 560px);
    transform: translateY(105%); transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1); outline: none;
  }
  .sheet.open { transform: translateY(0); }
  .col { display: flex; flex-direction: column; max-height: min(80dvh, 560px); padding-bottom: env(safe-area-inset-bottom); }
  .top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 12px 8px 20px; }
  h2 { margin: 0; font-size: 22px; font-weight: 620; }
  .close {
    flex: none; width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: 50%;
    background: rgba(var(--wh), 0.08); color: var(--text); cursor: pointer;
  }
  .close:active { transform: scale(0.92); }
  .scroll { overflow-y: auto; padding: 4px 20px 24px; }
  @media (prefers-reduced-motion: reduce) {
    .backdrop, .sheet { transition: none; }
  }
</style>
