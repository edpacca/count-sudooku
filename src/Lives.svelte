<script>
    import { gameStore } from "./lib/gameStore";
    const lives = $derived($gameStore.lives);
    const lifeIcon = "<3"
</script>


<div class="lives__container">
{#each Array(lives) as _}
  <span>{lifeIcon}</span> 
{/each}
</div>

<style>
  .lives__container { 
    display: flex;
    flex-direction: row;
    gap: 0.5em;
    color: red;
    font-weight: bold;
    font-family: mono;
  }
</style>
