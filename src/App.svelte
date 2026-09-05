<script lang="ts">
	import Grid from "./Grid.svelte";
	import NumberPad from "./NumberPad.svelte";
	import { BOARDS } from "./lib/data";
</script>

<main>
	<Grid boards={BOARDS} />
	<NumberPad />
</main>

<style>
</style>

