<script lang="ts">
    import Tile from "./Tile.svelte";
    import type { Tile as TileData } from "./types";
    const { tiles }: { tiles: TileData[] } = $props();
</script>

<div class="board grid">
    {#each tiles as tile}
            <Tile value={tile.v} c={tile.c} />
    {/each}
</div>

<style>
    .board {
        border: 2px solid black;
        aspect-ratio: 1;
    }

</style>
