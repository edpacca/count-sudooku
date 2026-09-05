<script lang="ts">
    import Tile from "./Tile.svelte";
    import type { Tile as TileData } from "./types";
    export let tiles: TileData[];
</script>

<div class="board grid">
    {#each tiles as tile}
            <Tile value={tile.v} />
    {/each}
</div>

<style>
    .board {
        border: 2px solid black;
        aspect-ratio: 1;
    }

</style>
