<script lang="ts">
	import Grid from "./Grid.svelte";
	import CandidateSelection from "./CandidateSelection.svelte";
	import PlacementSelection from "./PlacementSelection.svelte";
  import Lives from "./Lives.svelte";
  import { gameStore } from "./lib/gameStore";

	import { BOARDS } from "./lib/data";

  function setChecked() {
      gameStore.dispatch({ type: "setChecked" });
  }
  function resetChecked() {
      gameStore.dispatch({ type: "resetChecked" });
  }
</script>

<main>
	<Grid boards={BOARDS} />
  <div class="controls__container">
    <PlacementSelection />
    <CandidateSelection />
    <Lives/>
    <div>
      <button class="check-button" onclick={() => setChecked()}>Check</button>
    </div>
  </div>
</main>

<style>
  .check-button {
    font-size: 1.5em;
    background: var(--theme);
    text-transform: uppercase;
    padding: 0.25em;
    border: none;
    border-radius: 5px;
  }

  .check-button:hover {
    background: var(--highlight);
  }

  .controls__container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 1em;
    gap: 2em;
    align-items: center;
  }
</style>

