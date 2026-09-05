<script lang="ts">
    import Tile from "./Tile.svelte";
    import type { Cell } from "./types";
    const { tiles }: { tiles: Cell[] } = $props();
</script>

<div class="board grid">
    {#each tiles as tile}
            <Tile c={tile.c} i={tile.i} />
    {/each}
</div>

<style>
    .board {
        border: 2px solid black;
        aspect-ratio: 1;
    }

</style>
