<script lang="ts">
    import { selectStore } from "./lib/selectStore";
    import { gameStore } from "./lib/gameStore";

    const selected = $derived($selectStore.selected);
    const show = $derived(selected !== null && !$gameStore.given[selected]);
    const eliminatedRow = $derived(
        selected !== null ? $gameStore.eliminated[selected] : null,
    );

    function toggle(n: number) {
        if (selected === null) return;
        gameStore.dispatch({ type: "toggleEliminated", index: selected, value: n });
    }

    function reset() {
        gameStore.dispatch({ type: "resetEliminated", index: selected});
    }
</script>

{#if show}
    <div class="number-pad">
        {#each Array(9) as _, idx}
            <button
                class="pad-btn num"
                class:eliminated={eliminatedRow?.[idx]}
                onclick={() => toggle(idx + 1)}
            >
                {idx + 1}
            </button>
        {/each}
        <button class="pad-btn action" onclick={() => reset()}>X</button>
    </div>
{/if}

<style>
    .number-pad {
        display: flex;
        gap: 0.5em;
        justify-content: center;
        margin-top: 1em;
    }

    .pad-btn {
        width: 2em;
        height: 2em;
        font-size: 1.2em;
        cursor: pointer;
        border: 1px solid var(--border);
        border-radius: 4px;
    }
    
    .action {
        background: var(--bg);
        color: var(--text-h);
        font-weight: bold;
        margin-left: 2em;
    }

    .num {
        background: var(--theme);
        color: var(--text-h);
    }

    .pad-btn:hover {
        background-color: var(--highlight);
    }

    .num.eliminated {
        opacity: 0.35;
        color: black;
    }

    .num.eliminated:hover {
      opacity: 0.5;
    }
</style>
