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
</script>

{#if show}
    <div class="number-pad">
        {#each Array(9) as _, idx}
            <button
                class="num"
                class:eliminated={eliminatedRow?.[idx]}
                onclick={() => toggle(idx + 1)}
            >
                {idx + 1}
            </button>
        {/each}
    </div>
{/if}

<style>
    .number-pad {
        display: flex;
        gap: 0.5em;
        justify-content: center;
        margin-top: 1em;
    }

    .num {
        width: 2em;
        height: 2em;
        font-size: 1.2em;
        cursor: pointer;
        border: 1px solid var(--border);
        border-radius: 4px;
        background: var(--bg);
        color: var(--text-h);
    }

    .num:hover {
        background-color: var(--highlight);
    }

    .num.eliminated {
        opacity: 0.35;
        text-decoration: line-through;
    }
</style>
