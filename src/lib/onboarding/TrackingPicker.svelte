<!--
  Switches for the tracking categories. Used in Welcome.
  Props: hidden is the list of hidden category ids (bindable), onchange is called after each switch.
-->
<script lang="ts">
  import { CATEGORIES, tagLabel } from "../core/tags";
  import { CATEGORY_ICONS, DEFAULT_ICON } from "../ui/icons";
  import { t } from "../i18n/index.svelte";

  let { hidden = $bindable(), onchange }: { hidden: string[]; onchange?: () => void } = $props();

  /** Perimenopause follows the mode setting, so it has no switch here. */
  const pickable = CATEGORIES.filter((c) => !c.modes);
  const groups = [
    { name: "Basics", items: pickable.filter((c) => !c.optional) },
    { name: "More options", items: pickable.filter((c) => c.optional) },
  ];

  function flip(id: string) {
    hidden = hidden.includes(id) ? hidden.filter((h) => h !== id) : [...hidden, id];
    onchange?.();
  }
</script>

{#each groups as g (g.name)}
  <h2>{t(g.name)}</h2>
  <ul class="list">
    {#each g.items as c (c.id)}
      {@const on = !hidden.includes(c.id)}
      <li>
        <button class="row" role="switch" aria-checked={on} onclick={() => flip(c.id)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            {#each CATEGORY_ICONS[c.id] ?? DEFAULT_ICON as d}<path {d} />{/each}
          </svg>
          <span class="nm"><span>{t(c.label)}</span><small>{c.tags.slice(0, 3).map((x) => tagLabel(x.id)).join(", ")}</small></span>
          <span class="sw" class:on aria-hidden="true"></span>
        </button>
      </li>
    {/each}
  </ul>
{/each}

<style>
  h2 { margin: 6px 4px 0; font-size: 14px; font-weight: 650; color: var(--text-2); }
  h2:first-child { margin-top: 0; }
  .list { list-style: none; margin: 0 0 6px; padding: 0; display: grid; }
  .row {
    width: 100%; min-height: 56px; display: flex; align-items: center; gap: 12px; padding: 4px 2px;
    border: 0; background: none; color: var(--text); font: inherit; cursor: pointer; text-align: left;
  }
  .row svg { flex: none; color: var(--text-2); }
  .nm { flex: 1; min-width: 0; display: grid; }
  .nm small { font-size: 13px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sw { flex: none; position: relative; width: 46px; height: 28px; border-radius: 999px; background: rgba(var(--wh), 0.14); transition: background 0.2s; }
  .sw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: var(--text); transition: transform 0.2s; }
  .sw.on { background: var(--mint); }
  .sw.on::after { transform: translateX(18px); background: var(--on-fill); }
  .row:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; border-radius: var(--r-s); }
  @media (prefers-reduced-motion: reduce) { .sw, .sw::after { transition: none; } }
</style>
