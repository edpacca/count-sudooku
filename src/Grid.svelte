<script lang="ts">
    import Board from "./Board.svelte";
    import type { Tile } from "./types";
    export let boards: Tile[][]
</script>

<div class="grid">
    {#each boards as board}
        <Board tiles={board}/>
    {/each}
</div>


<style>
</style>
