<!--
  Communication and self-care tips. Used in the phase sheet.
  Props: tips is the set to show. The reader picks how much to share, and the sentences follow.
  Source links are plain links. The app never fetches them.
-->
<script lang="ts">
  import { t } from "../i18n/index.svelte";
  import { DOCTOR_LINE, type TipSet } from "./tips";

  let { tips }: { tips: TipSet } = $props();
  let level = $state(0);
  const LEVELS = ["Private", "Feeling", "Cycle"];
</script>

{#if tips.comm.length}
  <h3>{t("What you can say")}</h3>
  <div class="seg" role="group" aria-label={t("How much do you want to share?")}>
    {#each LEVELS as name, i}
      <button type="button" class:on={level === i} aria-pressed={level === i} onclick={() => (level = i)}>{t(name)}</button>
    {/each}
  </div>
  <ul class="say">
    {#each tips.comm as c (c.id)}
      <li>
        <span class="k">{t(c.title)}</span>
        <q>{t(c.levels[level])}</q>
      </li>
    {/each}
  </ul>
{/if}

{#if tips.care.length}
  <h3>{t("For you")}</h3>
  <ul class="care">
    {#each tips.care as c (c.id)}
      <li>
        <span class="k">{t(c.title)}</span>
        <span>{t(c.body)}</span>
        <a class="src" href={c.source.url} target="_blank" rel="noopener noreferrer"><span class="src-l">{t("Source")}</span> {c.source.title}, {c.source.year}</a>
      </li>
    {/each}
  </ul>
  {#if tips.care.some((c) => c.topics.includes("pain"))}<p class="doc">{t(DOCTOR_LINE)}</p>{/if}
{/if}

<style>
  h3 { margin: 6px 0 0; font-size: 13px; font-weight: 600; color: var(--text-2); }
  .seg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 3px; border-radius: 999px; background: rgba(var(--wh), 0.08); }
  .seg button {
    min-height: 44px; border: 0; border-radius: 999px; background: none; color: var(--text-2);
    font-size: 14px; font-weight: 560; cursor: pointer;
  }
  .seg button.on { background: var(--glass-fill-strong); color: var(--text); box-shadow: 0 0 0 1px var(--glass-edge); }
  ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; font-size: 15px; line-height: 1.45; }
  li { display: grid; gap: 3px; }
  .k { font-size: 13px; font-weight: 600; color: var(--text-2); }
  q { font-style: normal; color: var(--text); }
  .src-l { font-weight: 600; }
  .src {
    display: inline-flex; align-items: center; min-height: 44px; margin: -6px 0; font-size: 12px; line-height: 1.35;
    color: var(--text-3); text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere;
  }
  .doc { margin: 0; font-size: 13px; line-height: 1.4; color: var(--text-2); }
</style>
