<script lang="ts">
  import { hoverStore } from "./lib/hoverStore";
  import { selectStore } from "./lib/selectStore";
  import { gameStore } from "./lib/gameStore";
  import { SOLUTION } from "./lib/data";
  import { isCorrect } from "./lib/sudoku";

  const { c, i }: { c: [number, number]; i: number } = $props();

  const value = $derived($gameStore.values[i]);
  const given = $derived($gameStore.given[i]);
  const checked = $derived($gameStore.checked[i]);
  const candidates = $derived($gameStore.candidates[i]);
  const correct = $derived(isCorrect(i, value, SOLUTION));
  const showIncorrect = $derived(!correct && checked);

  const isHovered = $derived.by(() => {
    const hovered = $hoverStore.hovered;
    return hovered !== null && hovered[0] === c[0] && hovered[1] === c[1];
  });

  const inHoveredLine = $derived.by(() => {
    const hovered = $hoverStore.hovered;
    if (!hovered || isHovered) return false;
    return hovered[0] === c[0] || hovered[1] === c[1];
  });

  function handleEnter() {
    hoverStore.dispatch({ type: "hover", c });
  }

  function handleLeave() {
    hoverStore.dispatch({ type: "unhover" });
  }

  function handleClick() {
    selectStore.dispatch({ type: "select", i });
  }

  function handleInput(e: Event) {
    const raw = (e.target as HTMLInputElement).value;
    const digit = Number(raw.slice(-1));
    const next = digit >= 1 && digit <= 9 ? digit : 0;
    (e.target as HTMLInputElement).value = next ? String(next) : "";
    gameStore.dispatch({ type: "setValue", index: i, value: next });
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="tile center"
  class:hovered={isHovered}
  class:in-hovered-line={inHoveredLine}
  class:selected={$selectStore.selected === i}
  class:incorrect={showIncorrect}
  onmouseenter={handleEnter}
  onmouseleave={handleLeave}
  onclick={handleClick}
>
  {#if given}
    <span class="given">{value}</span>
  {:else if candidates.some((c) => c)}
    <div class="candidates__grid_container">
      {#each candidates as candidate, idx}
        <div class="candidates-tile">
          {#if candidate}
            {idx + 1}
          {:else}
            <span></span>
          {/if}
        </div>
      {/each}
    </div>
  {:else}
    <input
      class="user-input"
      value={value ? value : ""}
      maxlength="1"
      inputmode="numeric"
      oninput={handleInput}
    />
  {/if}
</div>

<style>
  .tile {
    aspect-ratio: 1;
    border: 2px solid var(--border);
    min-width: 1em;
    min-height: 1em;
    font-size: 2rem;
    font-family: mono;
  }

  .tile.hovered {
    background-color: var(--highlight);
  }

  .tile.in-hovered-line {
    background-color: color-mix(in srgb, var(--highlight) 35%, white);
  }

  .tile.selected {
    outline: 0.25rem solid var(--highlight);
    outline-offset: -0.25rem;
  }

  .candidates__grid_container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 1fr 1fr 1fr;
  }

  .candidates-tile {
    aspect-ratio: 1;
    border: none;
    font-family: mono;
  }

  .given {
    font-weight: bold;
  }

  .user-input {
    width: 100%;
    height: 100%;
    border: none;
    background: transparent;
    text-align: center;
    font-size: inherit;
    font-family: inherit;
    font-weight: bold;
    padding: 0;
  }

  .user-input:focus {
    outline: none;
  }

  .incorrect {
    background: pink;
  }
</style>
