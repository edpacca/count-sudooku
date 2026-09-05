<script lang="ts">
    import Board from "./Board.svelte";
    import type { Cell } from "./types";
    export let boards: Cell[][]
</script>

<div class="grid">
    {#each boards as board}
        <Board tiles={board}/>
    {/each}
</div>


<style>
</style>
