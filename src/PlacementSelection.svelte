<script lang="ts">
    import { selectStore } from "./lib/selectStore";
    import { gameStore } from "./lib/gameStore";

    const numbers = Array.from({ length: 9 }, (_, idx) => idx + 1);

    const selected = $derived($selectStore.selected);
    const show = $derived(selected !== null && !$gameStore.given[selected]);
    const value = $derived(selected !== null ? $gameStore.values[selected] : 0);

    function select(n: number) {
        if (selected === null) return;
        const next = value === n ? 0 : n;
        gameStore.dispatch({ type: "setValue", index: selected, value: next });
    }
</script>

{#if show}
    <div class="placement-selection" role="group" aria-label="Place digit">
        {#each numbers as n}
            <button
                class="selection-btn"
                class:selected={value === n}
                aria-pressed={value === n}
                onclick={() => select(n)}
            >
                {n}
            </button>
        {/each}
    </div>
{/if}

<style>
    .placement-selection {
        display: flex;
        gap: 0.5em;
        justify-content: center;
    }

    .selection-btn {
        width: 2em;
        height: 2em;
        font-size: 1.2em;
        cursor: pointer;
        border: 1px solid var(--border);
        border-radius: 4px;
        background: var(--theme);
        color: black;
        opacity: 0.35;
    }

    .selection-btn:hover {
        background-color: var(--highlight);
        opacity: 0.5;
    }

    .selection-btn.selected {
        color: var(--text-h);
        opacity: 1;
    }
</style>
