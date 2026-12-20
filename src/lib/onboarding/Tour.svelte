<!--
  The tour of the four tabs. It has no chrome, so Welcome and the You tab can both show it.
  No props.
-->
<script lang="ts">
  import { t } from "../i18n/index.svelte";
  import { TAB_ICONS } from "../ui/icons";

  const stops = [
    { id: "today", name: "Today", color: "var(--bloom-t)", text: "Drag around the ring to see other days. Tap the phase name to read about it." },
    { id: "calendar", name: "Calendar", color: "var(--mint-t)", text: "See past periods and predictions. Tap a day to log it." },
    { id: "insights", name: "Insights", color: "var(--iris-t)", text: "Find patterns in your cycles, symptoms and mood. They sharpen as you log more." },
    { id: "settings", name: "You", color: "var(--apricot-t)", text: "Save backups, set a passphrase and change what you track." },
  ];
</script>

<ul class="tour">
  {#each stops as s (s.id)}
    <li style:--c={s.color}>
      <span class="ic" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d={TAB_ICONS[s.id]} /></svg>
      </span>
      <span class="tx"><strong>{t(s.name)}</strong><span>{t(s.text)}</span></span>
    </li>
  {/each}
</ul>

<style>
  .tour { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
  li { display: flex; gap: 14px; align-items: flex-start; }
  .ic {
    flex: none; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%;
    color: var(--c); background: color-mix(in srgb, var(--c) 14%, transparent); border: 1px solid color-mix(in srgb, var(--c) 30%, transparent);
  }
  .tx { display: grid; gap: 2px; min-width: 0; padding-top: 1px; }
  strong { font-weight: 650; font-size: 16px; }
  .tx span { font-size: 15px; line-height: 1.4; color: var(--text-2); }
</style>
